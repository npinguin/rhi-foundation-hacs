"""Robotix Home Intelligence - Foundation Module."""
from __future__ import annotations

import asyncio
from time import perf_counter
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import EVENT_HOMEASSISTANT_STOP
from homeassistant.core import Event, HomeAssistant, ServiceCall, SupportsResponse, callback
from homeassistant.helpers.dispatcher import async_dispatcher_send

from .const import (
    CONF_CONFIGURATION_REVISION,
    CONF_CONFIGURATION_SURFACE_SELECTIONS,
    CONF_CONCEPT_MAPPINGS,
    CONF_DEVELOPER_MODE,
    CONF_DEVICE_SELECTIONS,
    CONF_SELECTED_INTEGRATIONS,
    CONF_TECHNICAL_SELECTIONS,
    DOMAIN,
    DOMAIN_BUILD_SPECIFICATIONS_CHANGED_EVENT,
    FRAMEWORK_RESOURCE_PROVIDERS_CHANGED_EVENT,
    DOMAIN_SUPERVISORY_STATUS_CHANGED_EVENT,
    FOUNDATION_DISPATCH_SIGNAL,
    FOUNDATION_REFRESH_SERVICE,
    FOUNDATION_PUBLICATION_INVENTORY_SERVICE,
    FOUNDATION_SITE_EXPORT_SERVICE,
    SITE_INVENTORY_EXPORT_CACHE,
    RELEASE,
    PLATFORMS,
)
from .runtime import async_refresh_snapshot, async_refresh_supervision_snapshot, remove_published_inputs
from .discovery.site_inventory_export import (
    async_capture_site_inventory, site_inventory_page,
)
from .wizard_state import canonicalize_multi_mapping_shape
from .engineering_ws import async_register_engineering_ws
from .frontend import async_register_frontend, async_setup_frontend_lifecycle
from .publication_inventory import (
    FoundationPublicationInventoryProvider,
    register_domain_publication_inventory_provider,
    get_domain_publication_inventory,
)

CONFIG_ENTRY_VERSION = 6
_MAX_COALESCED_REASONS = 8


async def async_migrate_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Migrate F1.1.x configuration without silently inventing mappings."""
    if entry.version >= CONFIG_ENTRY_VERSION:
        return True

    def _migrate_payload(payload: dict[str, Any]) -> dict[str, Any]:
        payload = dict(payload)
        payload.setdefault(CONF_DEVELOPER_MODE, False)
        payload.setdefault(CONF_SELECTED_INTEGRATIONS, [])
        payload.setdefault(CONF_CONCEPT_MAPPINGS, {})
        payload.setdefault(CONF_TECHNICAL_SELECTIONS, [])
        payload.setdefault(CONF_DEVICE_SELECTIONS, {})
        payload.setdefault(CONF_CONFIGURATION_SURFACE_SELECTIONS, {})
        payload.setdefault(CONF_CONFIGURATION_REVISION, 1)
        mappings = dict(payload.get(CONF_CONCEPT_MAPPINGS, {}) or {})
        for mapping in mappings.values():
            if not isinstance(mapping, dict):
                continue
            if not mapping.get("builder_id"):
                builder_ids = list(mapping.get("builder_ids", []) or [])
                if len(builder_ids) == 1:
                    mapping["builder_id"] = builder_ids[0]
            mapping.pop("builder_ids", None)
            mapping.pop("contract_kinds", None)
        device_selections = dict(payload.get(CONF_DEVICE_SELECTIONS, {}) or {})
        mappings, device_selections = canonicalize_multi_mapping_shape(mappings, device_selections)
        payload[CONF_CONCEPT_MAPPINGS] = mappings
        payload[CONF_DEVICE_SELECTIONS] = device_selections
        mapped = {
            str(mapping.get("integration_domain"))
            for mapping in mappings.values()
            if isinstance(mapping, dict) and mapping.get("integration_domain")
        }
        technical = set(payload.get(CONF_TECHNICAL_SELECTIONS, []) or [])
        technical.update(set(payload.get(CONF_SELECTED_INTEGRATIONS, []) or []) - mapped)
        payload[CONF_TECHNICAL_SELECTIONS] = sorted(technical)
        return payload

    data = _migrate_payload(dict(entry.data))
    options = _migrate_payload(dict(entry.options)) if entry.options else {}
    hass.config_entries.async_update_entry(
        entry, data=data, options=options, version=CONFIG_ENTRY_VERSION
    )
    return True


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Set up a single configuration-time-active Foundation instance."""
    started = perf_counter()
    hass.data.setdefault(DOMAIN, {})[entry.entry_id] = {
        "snapshot": {},
        "pending_structural_refresh_reasons": set(),
        "structural_refresh_task": None,
        "structural_refresh_shutdown": False,
        "runtime_health": {
            "state": "UNKNOWN",
            "reason": "starting",
            "revision": 0,
            "last_success": None,
            "affected_scope": ["foundation"],
            "successful_refreshes": 0,
            "failed_refreshes": 0,
            "successful_supervision_refreshes": 0,
            "failed_supervision_refreshes": 0,
            "structural_refresh_requests": 0,
            "coalesced_structural_refresh_requests": 0,
            "structural_refresh_runs": 0,
            "last_error": None,
            "last_supervision_error": None,
        },
    }
    data = hass.data[DOMAIN][entry.entry_id]

    def _entry_is_current() -> bool:
        return (not hass.is_stopping and not data.get("structural_refresh_shutdown")
                and hass.data.get(DOMAIN, {}).get(entry.entry_id) is data)

    async def _refresh(reason: str) -> None:
        if not _entry_is_current():
            return
        await async_refresh_snapshot(hass, entry, reason=reason)
        if _entry_is_current():
            async_dispatcher_send(hass, FOUNDATION_DISPATCH_SIGNAL, entry.entry_id)

    async def _refresh_supervision(reason: str) -> None:
        if not _entry_is_current():
            return
        # Supervision observations are exposed through native diagnostics and
        # live provider reads; none of the structural sensors change.
        await async_refresh_supervision_snapshot(hass, entry, reason=reason)

    def _combined_reason(reasons: set[str]) -> str:
        ordered = sorted(reasons)
        visible = ordered[:_MAX_COALESCED_REASONS]
        suffix = f":+{len(ordered) - len(visible)}" if len(ordered) > len(visible) else ""
        return "coalesced:" + "|".join(visible) + suffix

    def _ensure_structural_refresh_task() -> None:
        if data.get("structural_refresh_shutdown") or hass.is_stopping:
            return
        task = data.get("structural_refresh_task")
        if task is not None and not task.done():
            return

        async def _run_once() -> None:
            try:
                await asyncio.sleep(0)
                pending = data["pending_structural_refresh_reasons"]
                if not pending or data["structural_refresh_shutdown"] or hass.is_stopping:
                    return
                reasons = set(pending)
                pending.clear()
                data["runtime_health"]["structural_refresh_runs"] += 1
                await _refresh(_combined_reason(reasons))
            finally:
                data["structural_refresh_task"] = None
                # Only actual pending structural events can request a next batch.
                if data["pending_structural_refresh_reasons"]:
                    _ensure_structural_refresh_task()

        data["structural_refresh_task"] = entry.async_create_task(
            hass, _run_once(), "Foundation structural refresh", eager_start=False
        )

    @callback
    def _request_structural_refresh(reason: str) -> None:
        if data.get("structural_refresh_shutdown") or hass.is_stopping:
            return
        health = data.setdefault("runtime_health", {})
        health["structural_refresh_requests"] = int(health.get("structural_refresh_requests", 0)) + 1
        pending = data.setdefault("pending_structural_refresh_reasons", set())
        task = data.get("structural_refresh_task")
        already_pending = reason in pending
        if already_pending or (task is not None and not task.done()):
            health["coalesced_structural_refresh_requests"] = int(
                health.get("coalesced_structural_refresh_requests", 0)
            ) + 1
        pending.add(reason)
        _ensure_structural_refresh_task()

    @callback
    def _cancel_pending_structural_refresh() -> None:
        data["structural_refresh_shutdown"] = True
        data.setdefault("pending_structural_refresh_reasons", set()).clear()
        task = data.get("structural_refresh_task")
        if task is not None and not task.done():
            task.cancel()
        data["structural_refresh_task"] = None

    data["cancel_pending_structural_refresh"] = _cancel_pending_structural_refresh
    data["request_structural_refresh"] = _request_structural_refresh

    entry.async_on_unload(_cancel_pending_structural_refresh)

    @callback
    def _on_stop(event: Event) -> None:
        _cancel_pending_structural_refresh()

    entry.async_on_unload(hass.bus.async_listen_once(EVENT_HOMEASSISTANT_STOP, _on_stop))

    @callback
    def _on_publication_changed(event: Event) -> None:
        _request_structural_refresh(
            f"domain_publication:{event.data.get('reason', 'changed')}:"
            f"{event.data.get('publisher_domain', 'unknown')}"
        )

    async def _on_supervision_changed(event: Event) -> None:
        await _refresh_supervision(
            f"domain_supervision:{event.data.get('reason', 'changed')}:"
            f"{event.data.get('domain_id', 'unknown')}"
        )

    async def _handle_refresh_service(call: ServiceCall) -> None:
        await _refresh("explicit_service_refresh")


    unsub_publication = hass.bus.async_listen(
        DOMAIN_BUILD_SPECIFICATIONS_CHANGED_EVENT,
        _on_publication_changed,
    )
    entry.async_on_unload(unsub_publication)
    # HA dispatches an unmarked synchronous listener in its executor.
    # Structural requests and task creation must stay on the HA event loop.
    @callback
    def _on_framework_changed(event: Event) -> None:
        _request_structural_refresh(
            f"framework_provider:{event.data.get('reason', 'changed')}:"
            f"{event.data.get('integration_domain', 'unknown')}"
        )

    unsub_framework = hass.bus.async_listen(
        FRAMEWORK_RESOURCE_PROVIDERS_CHANGED_EVENT, _on_framework_changed,
    )
    entry.async_on_unload(unsub_framework)
    unsub_supervision = hass.bus.async_listen(
        DOMAIN_SUPERVISORY_STATUS_CHANGED_EVENT,
        _on_supervision_changed,
    )
    entry.async_on_unload(unsub_supervision)

    # Structural inventory is registered once per config-entry generation. It
    # does not rescan HA states or make any domain a source of semantic truth.
    inventory_unsub = register_domain_publication_inventory_provider(
        hass, publisher_domain=DOMAIN,
        provider=FoundationPublicationInventoryProvider(RELEASE),
    )
    entry.async_on_unload(inventory_unsub)

    async def _inventory_service(call: ServiceCall) -> dict[str, Any]:
        return get_domain_publication_inventory(
            hass, domain_id=call.data["domain_id"],
            offset=call.data.get("offset", 0), limit=call.data.get("limit", 50),
        )

    if not hass.services.has_service(DOMAIN, FOUNDATION_PUBLICATION_INVENTORY_SERVICE):
        import voluptuous as vol
        hass.services.async_register(
            DOMAIN, FOUNDATION_PUBLICATION_INVENTORY_SERVICE, _inventory_service,
            schema=vol.Schema({
                vol.Required("domain_id"): vol.All(str, vol.Length(min=1, max=128), vol.Match(r"^[a-z][a-z0-9_]*$")),
                vol.Optional("offset", default=0): vol.All(vol.Coerce(int), vol.Range(min=0)),
                vol.Optional("limit", default=50): vol.All(vol.Coerce(int), vol.Range(min=1, max=100)),
            }), supports_response=SupportsResponse.ONLY,
        )

    # Site-wide discovery is an explicit, admin-only engineering operation.
    # It never participates in normal Foundation refresh/handoff or telemetry.
    async def _site_inventory_service(call: ServiceCall) -> dict[str, Any]:
        actor_id = call.context.user_id
        actor = await hass.auth.async_get_user(actor_id) if actor_id else None
        if actor is None or not actor.is_admin:
            raise PermissionError("Foundation site export requires an authenticated HA administrator")
        if not _entry_is_current():
            raise ValueError("site_inventory_entry_unavailable")
        refresh = bool(call.data.get("refresh", False))
        cache = hass.data.get(SITE_INVENTORY_EXPORT_CACHE)
        if refresh:
            export = await async_capture_site_inventory(hass, entry.entry_id)
        elif not isinstance(cache, dict):
            raise ValueError("site_inventory_not_captured_call_refresh_true_first")
        else:
            export = cache
        expected = (export["snapshot_id"] if refresh else call.data.get("snapshot_id"))
        if not expected:
            raise ValueError("site_inventory_snapshot_id_required")
        return site_inventory_page(
            export,
            offset=call.data.get("offset", 0),
            limit=call.data.get("limit", 100),
            snapshot_id=expected,
        )

    if not hass.services.has_service(DOMAIN, FOUNDATION_SITE_EXPORT_SERVICE):
        import voluptuous as vol
        hass.services.async_register(
            DOMAIN, FOUNDATION_SITE_EXPORT_SERVICE, _site_inventory_service,
            schema=vol.Schema({
                vol.Optional("refresh", default=False): bool,
                vol.Optional("snapshot_id"): str,
                vol.Optional("offset", default=0): vol.All(vol.Coerce(int), vol.Range(min=0)),
                vol.Optional("limit", default=100): vol.All(vol.Coerce(int), vol.Range(min=1, max=200)),
            }),
            supports_response=SupportsResponse.ONLY,
        )

    if not hass.services.has_service(DOMAIN, FOUNDATION_REFRESH_SERVICE):
        hass.services.async_register(
            DOMAIN,
            FOUNDATION_REFRESH_SERVICE,
            _handle_refresh_service,
        )

    # Listen before the first asynchronous build so a concurrent Save can
    # supersede it and enqueue reconciliation through the existing lifecycle.
    entry.async_on_unload(entry.add_update_listener(_async_update_listener))

    timings = {"registration": perf_counter() - started}
    phase = perf_counter()
    await _refresh("setup")
    timings["initial_structural_refresh"] = perf_counter() - phase
    phase = perf_counter()
    async_register_engineering_ws(hass)
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    timings["platform_forward"] = perf_counter() - phase
    if getattr(hass, "http", None) is not None:
        phase = perf_counter()
        await async_register_frontend(hass)
        async_setup_frontend_lifecycle(hass, entry)
        timings["optional_frontend"] = perf_counter() - phase
    timings["entry_setup"] = perf_counter() - started
    data["setup_seconds"] = timings
    return True


async def _async_update_listener(
    hass: HomeAssistant, entry: ConfigEntry
) -> None:
    """Apply config/options changes in place; Foundation has no dynamic platform set."""
    data = hass.data.get(DOMAIN, {}).get(entry.entry_id)
    if data is None or hass.is_stopping or data.get("structural_refresh_shutdown"):
        return
    request_refresh = data.get("request_structural_refresh")
    if callable(request_refresh):
        request_refresh("config_entry_updated")
        return
    # Defensive fallback for an unexpected partial setup state.
    await async_refresh_snapshot(hass, entry, reason="config_entry_updated_fallback")
    async_dispatcher_send(hass, FOUNDATION_DISPATCH_SIGNAL, entry.entry_id)


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Unload runtime resources without pretending persisted technical intent was deleted."""
    data = hass.data.get(DOMAIN, {}).get(entry.entry_id, {})
    cancel_pending = data.get("cancel_pending_structural_refresh")
    task = data.get("structural_refresh_task")
    if callable(cancel_pending):
        cancel_pending()
    if task is not None:
        # Drain cancellation before releasing entry data/services.
        await asyncio.gather(task, return_exceptions=True)
    unloaded = await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
    if unloaded:
        # Keep the authoritative SelectedDomainBuildInput slice across ordinary
        # reload/restart. The next setup refresh replaces it atomically. Clearing it
        # here used to emit a false `removed` lifecycle event and forced every domain
        # to tear down/rebuild during a Foundation config save.
        hass.data.get(DOMAIN, {}).pop(entry.entry_id, None)
        if hass.services.has_service(DOMAIN, FOUNDATION_REFRESH_SERVICE):
            hass.services.async_remove(DOMAIN, FOUNDATION_REFRESH_SERVICE)
        if hass.services.has_service(DOMAIN, FOUNDATION_PUBLICATION_INVENTORY_SERVICE):
            hass.services.async_remove(DOMAIN, FOUNDATION_PUBLICATION_INVENTORY_SERVICE)
        if hass.services.has_service(DOMAIN, FOUNDATION_SITE_EXPORT_SERVICE):
            hass.services.async_remove(DOMAIN, FOUNDATION_SITE_EXPORT_SERVICE)
        hass.data.pop(SITE_INVENTORY_EXPORT_CACHE, None)
    else:
        # Reconcile current truth after a failed unload: cancellation may have
        # discarded pending structural events while the entry remained loaded.
        data["structural_refresh_shutdown"] = hass.is_stopping
        request_refresh = data.get("request_structural_refresh")
        if not hass.is_stopping and callable(request_refresh):
            request_refresh("platform_unload_failed")
    return unloaded


async def async_remove_entry(hass: HomeAssistant, entry: ConfigEntry) -> None:
    """Remove published technical intent only when the Foundation entry is genuinely deleted."""
    remove_published_inputs(hass, entry.entry_id)
