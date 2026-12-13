"""Home Assistant diagnostics for bounded, structured Foundation evidence."""
from __future__ import annotations

from copy import deepcopy
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant

from .const import DOMAIN, RELEASE, SHARED_BASELINE_VERSION, SITE_INVENTORY_EXPORT_CACHE
from .supervision import aggregate_system_supervision, read_domain_supervisory_statuses


async def async_get_config_entry_diagnostics(
    hass: HomeAssistant, entry: ConfigEntry
) -> dict[str, Any]:
    """Return the authoritative troubleshooting payload; sensors remain summaries."""
    # After an explicit Configure > Site Discovery capture, Home Assistant's
    # native "Download diagnostics" provides the full allowlisted JSON export.
    # This temporary export-only view deliberately excludes the normal
    # diagnostics configuration/data/options, which may contain credentials.
    export = hass.data.get(SITE_INVENTORY_EXPORT_CACHE)
    if isinstance(export, dict):
        return {
            "identity": {"integration_domain": DOMAIN, "release": RELEASE,
                         "shared_baseline_version": SHARED_BASELINE_VERSION},
            "site_inventory_export": deepcopy(export),
            "notice": "PRIVATE_SITE_ENGINEERING_DATA_DO_NOT_SHARE_PUBLICLY",
        }
    runtime = hass.data.get(DOMAIN, {}).get(entry.entry_id, {})
    snapshot = deepcopy(runtime.get("snapshot", {}))

    # Supervision providers are live pull contracts. The structural Foundation
    # snapshot may legitimately predate a later domain recovery, so diagnostics
    # must not present that cache as current health. Read registered providers
    # directly without triggering discovery, handoff, polling or a domain event.
    live_domain_statuses = read_domain_supervisory_statuses(hass)
    live_system_supervision = aggregate_system_supervision(
        live_domain_statuses,
        foundation_health=runtime.get("runtime_health", {}),
    )
    published_surfaces: list[dict[str, Any]] = []
    for specification in snapshot.get("domain_build_specifications", []) or []:
        if not isinstance(specification, dict):
            continue
        domain_id = str(specification.get("domain_id") or "")
        concept_id = str((specification.get("concept") or {}).get("concept_id") or "")
        for surface in specification.get("configuration_surfaces", []) or []:
            if not isinstance(surface, dict):
                continue
            published_surfaces.append({
                "domain_id": domain_id,
                "concept_id": concept_id,
                "surface_id": surface.get("surface_id"),
                "object_type": surface.get("object_type"),
                "cardinality": surface.get("cardinality"),
                "minimum": deepcopy(surface.get("minimum")),
                "fields": [
                    {
                        "field_id": field.get("field_id"),
                        "display_name": field.get("display_name"),
                        "technical_capabilities": deepcopy(field.get("technical_capabilities") or []),
                        "units": deepcopy(field.get("units") or []),
                    }
                    for field in (surface.get("fields") or [])
                    if isinstance(field, dict)
                ],
            })
    return {
        "identity": {
            "integration_domain": DOMAIN,
            "release": RELEASE,
            "shared_baseline_version": SHARED_BASELINE_VERSION,
            "config_entry_id": entry.entry_id,
            "config_entry_version": entry.version,
        },
        "health": deepcopy(runtime.get("runtime_health", {})),
        "performance": {
            "setup_seconds": deepcopy(runtime.get("setup_seconds", {})),
            "last_structural_refresh": deepcopy(runtime.get("last_structural_refresh_timing")),
            "basis": "elapsed wall time; nested phases overlap; no exclusive CPU or end-to-end UI claim",
        },
        "supervision": {
            "system": live_system_supervision,
            "domains": live_domain_statuses,
            "authority": "live_registered_domain_providers",
            "cache_mode": "none",
            "observation_semantics": "live_pull_only_no_structural_health_cache",
        },
        "configuration": {
            "data": deepcopy(dict(entry.data)),
            "options": deepcopy(dict(entry.options)),
            "configuration_revision": snapshot.get("configuration_revision"),
            "developer_mode": snapshot.get("developer_mode", False),
            "selected_integrations": snapshot.get("selected_integrations", []),
            "concept_mappings": snapshot.get("concept_mappings", {}),
            "device_selections": snapshot.get("device_selections", {}),
            "configuration_surface_selections": snapshot.get("configuration_surface_selections", {}),
        },
        "build_handoff": {
            "configuration_surfaces": published_surfaces,
            "publication_index": snapshot.get("publication_index", []),
            "domain_build_specifications": snapshot.get("domain_build_specifications", []),
            "concept_trace": snapshot.get("concept_trace", []),
            "configured_candidate_groups": snapshot.get("configured_candidate_groups", []),
            "selected_domain_build_inputs": snapshot.get("selected_domain_build_inputs", []),
        },
        "technical_discovery": {
            "integration_inventory": snapshot.get("integration_inventory", []),
            "capability_catalog": snapshot.get("capability_catalog", {}),
            "framework_provider_errors": snapshot.get("framework_provider_errors", {}),
        },
        "execution": {
            "generated_at": snapshot.get("generated_at"),
            "refresh_reason": snapshot.get("refresh_reason"),
            "safety": snapshot.get("safety", {}),
        },
    }
