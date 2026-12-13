/* Robotix Foundation Engineering UX / RHI UX Core 1.6.7 */
(()=>{
'use strict';
const RHI_FX_CORE_CSS=":host,.rhi-ux-root{\n  --rhi-color-primary:#1467F5;\n  --rhi-color-primary-soft:#EAF3FF;\n  --rhi-color-text:#0F172A;\n  --rhi-color-muted:#64748B;\n  --rhi-color-muted-soft:#758399;\n  --rhi-color-line:#DCE5EF;\n  --rhi-color-line-soft:#EAF0F6;\n  --rhi-color-surface:#FFFFFF;\n  --rhi-color-surface-soft:#F8FAFC;\n  --rhi-color-ok:#22C55E;\n  --rhi-color-attention:#F59E0B;\n  --rhi-color-error:#B42318;\n  --rhi-color-unknown:#94A3B8;\n\n  --rhi-font-family:var(--ha-font-family-body,Roboto,Noto,sans-serif);\n  --rhi-font-family-mono:var(--ha-font-family-code,ui-monospace,SFMono-Regular,Menlo,Consolas,monospace);\n  --rhi-font-display:clamp(29px,2.55vw,42px);\n  --rhi-font-section:clamp(18px,1.4vw,22px);\n  --rhi-font-card:15px;\n  --rhi-font-body:12.5px;\n  --rhi-font-small:11px;\n  --rhi-font-label:10.5px;\n  --rhi-font-value:13px;\n  --rhi-font-diagnostic:10px;\n  --rhi-weight-regular:400;\n  --rhi-weight-medium:500;\n  --rhi-weight-strong:600;\n  --rhi-line-height-tight:1.15;\n  --rhi-line-height-body:1.42;\n\n  --rhi-space-1:4px;\n  --rhi-space-2:7px;\n  --rhi-space-3:10px;\n  --rhi-space-4:14px;\n  --rhi-space-5:18px;\n  --rhi-space-6:24px;\n  --rhi-radius-sm:9px;\n  --rhi-radius-md:12px;\n  --rhi-radius-lg:16px;\n  --rhi-radius-xl:20px;\n  --rhi-shadow-sm:0 4px 14px rgba(21,61,115,.025);\n  --rhi-shadow-md:0 7px 20px rgba(15,35,80,.035);\n  --rhi-page-max:1640px;\n  --rhi-page-pad-x:24px;\n  --rhi-page-pad-y:14px;\n  --rhi-control-h:38px;\n  --rhi-icon-action:18px;\n  --rhi-icon-status:24px;\n  --rhi-break-phone:430px;\n  --rhi-break-tablet:760px;\n  --rhi-break-desktop:1024px;\n  --rhi-domain-accent:var(--rhi-color-primary);\n\n  color:var(--rhi-color-text);\n  font-family:var(--rhi-font-family);\n  font-size:var(--rhi-font-body);\n  font-weight:var(--rhi-weight-regular);\n  line-height:var(--rhi-line-height-body);\n}\n\n.rhiUxDomainShell{\n  --rhi-nav-active-bg:var(--rhi-color-primary-soft);\n  --rhi-nav-active-border:#CFDEF1;\n  --rhi-nav-active-text:#0F4CA4;\n  position:relative;display:grid;grid-template-columns:minmax(0,1fr) clamp(190px,23%,280px);\n  width:100%;margin:0 0 12px;border:1px solid var(--rhi-color-line);border-radius:var(--rhi-radius-xl);\n  background:linear-gradient(180deg,rgba(255,255,255,.96),rgba(249,251,254,.91));box-shadow:var(--rhi-shadow-md);overflow:hidden;\n}\n.rhiUxProductArea{min-width:0;overflow:hidden}\n.rhiUxDomainShellTop{min-height:68px;display:grid;grid-template-columns:minmax(168px,.52fr) minmax(0,1.48fr);align-items:center;gap:14px;padding:10px 22px 9px}\n.rhiUxDomainIdentity{display:grid;align-content:center;gap:2px;min-width:0;min-height:48px;padding:2px 0 0 4px}\n.rhiUxDomainIdentity span{font-size:13px;line-height:1.15;font-weight:var(--rhi-weight-regular);color:#58708F;white-space:nowrap}\n.rhiUxDomainIdentity strong{font-size:21px;line-height:1.03;letter-spacing:.045em;font-weight:var(--rhi-weight-strong);color:#0B467F;white-space:nowrap}\n.rhiUxModuleTabs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;min-width:0}\n/* A one-module product has only perspective tabs; the extra module nav would duplicate it. */\n.rhiUxModuleTabs:has(>.rhiUxModuleTab:only-child){display:none}\n.rhiUxDomainShellTop:has(>.rhiUxModuleTabs>.rhiUxModuleTab:only-child){grid-template-columns:minmax(0,1fr)}\n.rhiUxModuleTab,.rhiUxDomainTab{appearance:none;border:0;background:transparent;font:inherit;color:#53647D;cursor:pointer;white-space:nowrap}\n.rhiUxModuleTab{min-height:40px;border-radius:12px;padding:8px;font-size:12px;font-weight:var(--rhi-weight-medium)}\n.rhiUxModuleTab.active{background:var(--rhi-nav-active-bg);color:var(--rhi-nav-active-text);box-shadow:inset 0 0 0 1px var(--rhi-nav-active-border),0 6px 16px rgba(15,23,42,.035)}\n.rhiUxDomainShellBottom{padding:5px 22px 7px;border-top:1px solid var(--rhi-color-line-soft);background:rgba(255,255,255,.52);min-height:46px;box-sizing:border-box}\n.rhiUxDomainTabs{display:flex;align-items:center;gap:10px;min-height:34px;overflow-x:auto;scrollbar-width:none}\n.rhiUxDomainTabs::-webkit-scrollbar{display:none}\n.rhiUxDomainTab{flex:0 0 auto;min-height:34px;border-radius:11px;padding:7px 12px;font-size:11.5px;font-weight:var(--rhi-weight-medium);color:#5F6D80}\n.rhiUxDomainTab.active{background:var(--rhi-nav-active-bg);color:var(--rhi-nav-active-text);box-shadow:inset 0 0 0 1px var(--rhi-nav-active-border)}\n.rhiUxCompanyBrand{min-width:0;border-left:1px solid var(--rhi-color-line-soft);display:grid;place-items:center;padding:10px 16px;background:linear-gradient(180deg,rgba(252,254,255,.78),rgba(247,250,253,.58))}\n.rhiUxCompanyLogo{display:block;width:min(100%,250px);max-height:116px;line-height:0;overflow:hidden}\n.rhiUxCompanyLogo svg{display:block;width:100%;height:auto;max-height:116px;object-fit:contain;object-position:center}\n\n/* Canonical page stack: visual order is invariant across domains. */\n.rhiUxPageStack{display:flex;flex-direction:column}\n.rhiUxPageStack>.rhiUxPageHero{order:1}\n.rhiUxPageStack>.rhiUxStatusGrid{order:2}\n.rhiUxPageStack>.rhiUxQuickActionBar{order:3}\n\n/* Canonical page hero: image is one background layer, never a split side panel. */\n.rhiUxPageHero{\n  position:relative;display:block;height:146px;min-height:146px;overflow:hidden;\n  border:0;border-radius:var(--rhi-radius-lg);background:#fff;box-shadow:none;margin:0;\n}\n.rhiUxPageHeroCopy{\n  position:relative;z-index:4;width:min(48%,650px);max-width:none;padding:20px 18px 18px 22px;box-sizing:border-box;\n}\n.rhiUxPageHeroCopy>small{display:none}\n.rhiUxPageHeroCopy h1,.rhiUxPageHeroCopy h2{\n  margin:4px 0 8px;font-size:var(--rhi-font-display);line-height:1.02;letter-spacing:-.038em;\n  color:#0B1739;font-weight:var(--rhi-weight-strong);\n}\n.rhiUxPageHeroCopy p{\n  margin:0;max-width:520px;font-size:clamp(12.5px,1.05vw,15px);line-height:var(--rhi-line-height-body);\n  color:#536781;font-weight:var(--rhi-weight-regular);\n}\n.rhiUxPageHeroArt{position:absolute;z-index:1;inset:0 0 0 28%;display:block;overflow:hidden;pointer-events:none}\n.rhiUxPageHeroArt:before{\n  content:\"\";display:block;position:absolute;z-index:2;inset:0;\n  background:linear-gradient(90deg,#fff 0%,rgba(255,255,255,.95) 8%,rgba(255,255,255,.62) 19%,rgba(255,255,255,.10) 38%,rgba(255,255,255,0) 57%);\n}\n.rhiUxPageHeroArt img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 52%;transform:none}\n\n/* One canonical page status layer. */\n.rhiUxStatusGrid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;margin:7px 0 0;padding:0;border:0;background:transparent;box-shadow:none}\n.rhiUxStatusItem{\n  min-width:0;min-height:68px;display:grid;grid-template-columns:44px minmax(0,1fr);gap:10px;align-items:center;\n  padding:10px 12px;border:1px solid var(--rhi-color-line);border-radius:var(--rhi-radius-md);background:#fff;box-shadow:var(--rhi-shadow-md);\n}\n.rhiUxStatusIcon{width:36px;height:36px;border-radius:11px;display:flex;align-items:center;justify-content:center;background:#F0F5FC;color:#355D96;font-size:18px}\n.rhiUxStatusIcon ha-icon{--mdc-icon-size:var(--rhi-icon-status)}\n.rhiUxStatusCopy{min-width:0;display:block}\n.rhiUxStatusCopy small{display:block;margin:0 0 2px;color:#476487;font-size:var(--rhi-font-label);font-weight:var(--rhi-weight-medium);line-height:1.2}\n.rhiUxStatusCopy b{display:block;margin:0 0 2px;color:var(--rhi-color-text);font-size:clamp(14px,1.12vw,17px);font-weight:var(--rhi-weight-strong);line-height:1.12;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.rhiUxStatusCopy em{display:block;margin-top:2px;color:var(--rhi-color-muted);font-size:var(--rhi-font-small);font-style:normal;font-weight:var(--rhi-weight-regular);line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n\n/* Canonical page-level quick actions. */\n.rhiUxQuickActionBar,.rhiEnergyQuickActions,.rhi-top-actions{\n  min-height:48px;padding:5px 8px;margin:7px 0 0;border:1px solid var(--rhi-color-line);border-radius:var(--rhi-radius-md);\n  background:#fff;box-shadow:var(--rhi-shadow-sm);display:flex;align-items:center;gap:7px;flex-wrap:wrap;\n}\n.rhiUxQuickActionBar>small,.rhiEnergyQuickActions>small,.rhi-top-actions-title{\n  font-size:var(--rhi-font-label);letter-spacing:.10em;text-transform:uppercase;color:#476487;\n  font-weight:var(--rhi-weight-medium);margin-right:2px;white-space:nowrap;\n}\n.rhiUxQuickActions{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin:0}\n.rhiUxQuickAction,.rhiUxQuickActionBar button,.rhiEnergyQuickActions .hiAction,.rhi-top-action{\n  height:36px;min-height:36px;border:1px solid #D6E0EB;border-radius:9px;background:#fff;color:#125DB7;\n  box-shadow:none;font:inherit;font-size:11.5px;font-weight:var(--rhi-weight-medium);padding:0 12px;\n  display:inline-flex;align-items:center;justify-content:center;gap:7px;cursor:pointer;white-space:nowrap;\n}\n.rhiUxQuickAction.primary,.rhiUxQuickActionBar button:first-of-type,.rhiEnergyQuickActions .hiAction:first-of-type,.rhi-top-action.primary{\n  background:var(--rhi-color-primary);border-color:var(--rhi-color-primary);color:#fff;\n}\n.rhiUxQuickAction:disabled,.rhiEnergyQuickActions .hiAction:disabled,.rhi-top-action:disabled{opacity:.46}\n\n/* Canonical body grammar. */\n.rhiUxDomainBody{font-family:var(--rhi-font-family);color:var(--rhi-color-text);font-size:var(--rhi-font-body);line-height:var(--rhi-line-height-body)}\n.rhiUxDomainBody button,.rhiUxDomainBody select,.rhiUxDomainBody input,.rhiUxDomainBody textarea{font-family:inherit}\n.rhiUxPanel,.rhiUxDomainBody .panel,.rhiUxDomainBody .info,.rhiUxDomainBody .summary,.rhiUxDomainBody .ov-panel{\n  border:1px solid var(--rhi-color-line);border-radius:var(--rhi-radius-lg);background:var(--rhi-color-surface);box-shadow:var(--rhi-shadow-sm);\n}\n.rhiUxPanel{padding:14px 16px}\n.rhiUxDomainBody .panel h2,.rhiUxDomainBody .info h2,.rhiUxDomainBody .summary h2,.rhiUxDomainBody .ov-panel h2{\n  font-size:var(--rhi-font-section);font-weight:var(--rhi-weight-strong);line-height:var(--rhi-line-height-tight);letter-spacing:-.02em;color:var(--rhi-color-text);\n}\n.rhiUxDomainBody .panel h3,.rhiUxDomainBody .info h3,.rhiUxDomainBody .summary h3,.rhiUxDomainBody .ov-panel h3{\n  font-size:var(--rhi-font-card);font-weight:var(--rhi-weight-strong);line-height:1.2;color:var(--rhi-color-text);\n}\n.rhiUxDomainBody .panel p,.rhiUxDomainBody .info p,.rhiUxDomainBody .summary p,.rhiUxDomainBody .ov-panel p{\n  font-size:var(--rhi-font-body);font-weight:var(--rhi-weight-regular);line-height:var(--rhi-line-height-body);color:var(--rhi-color-muted);\n}\n.rhiUxDataList{display:grid;gap:6px}\n.rhiUxDataRow{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:12px;align-items:center;padding:9px 10px;border:1px solid var(--rhi-color-line-soft);border-radius:var(--rhi-radius-sm);background:var(--rhi-color-surface-soft)}\n.rhiUxState{display:grid;gap:4px;padding:14px 16px;border:1px dashed var(--rhi-color-line);border-radius:var(--rhi-radius-md);background:var(--rhi-color-surface-soft);color:var(--rhi-color-muted)}\n.rhiUxState b{color:var(--rhi-color-text);font-size:13px}\n.rhiUxState[data-state=\"attention\"]{border-color:#F6D48C;background:#FFFBEB}\n.rhiUxState[data-state=\"error\"]{border-color:#F1B8B4;background:#FFF7F7}\n.rhiUxConclusion{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:12px;margin:8px 0 0;padding:10px 12px;border:1px solid var(--rhi-color-line);border-radius:var(--rhi-radius-md);background:linear-gradient(135deg,rgba(255,255,255,.98),rgba(247,250,252,.96))}\n.rhiUxConclusion small{font-size:var(--rhi-font-label);letter-spacing:.1em;text-transform:uppercase;color:var(--rhi-color-muted)}\n.rhiUxConclusion h2{font-size:var(--rhi-font-card);line-height:1.2;margin:1px 0 2px}\n.rhiUxConclusion p{font-size:var(--rhi-font-small);line-height:1.3;margin:0;color:var(--rhi-color-muted)}\n.rhiUxTechnicalFooter{display:flex;justify-content:center;flex-wrap:wrap;gap:4px 9px;margin:6px 0 0;padding:3px 2px 0;border-top:1px solid rgba(148,163,184,.20);color:#94A3B8;font-size:9px;line-height:1.2}\n.rhiUxTechnicalFooter span+span:before{content:\"·\";margin-right:9px;color:#CBD5E1}\n.rhiUxTechnicalFooter [data-severity=\"warning\"]{color:#B7791F;font-weight:var(--rhi-weight-strong)}\n.rhiUxTechnicalFooter [data-severity=\"error\"]{color:var(--rhi-color-error);font-weight:var(--rhi-weight-strong)}\n\n@media(max-width:1180px){\n  :host,.rhi-ux-root{--rhi-page-pad-x:18px}\n  .rhiUxPageHero{height:140px;min-height:140px}\n  .rhiUxPageHeroCopy{width:51%;padding:18px 14px 16px 18px}\n  .rhiUxPageHeroArt{inset:0 0 0 30%}\n  .rhiUxStatusItem{grid-template-columns:40px minmax(0,1fr);padding:9px 10px;min-height:66px}\n  .rhiUxStatusIcon{width:37px;height:37px}\n}\n@media(max-width:760px){\n  :host,.rhi-ux-root{--rhi-page-pad-x:10px;--rhi-page-pad-y:9px;--rhi-font-body:12px;--rhi-font-small:10.75px}\n  .rhiUxDomainShell{grid-template-columns:1fr}.rhiUxCompanyBrand{display:none}.rhiUxDomainShellTop{grid-template-columns:1fr;padding:10px 12px}.rhiUxDomainIdentity{min-height:auto}.rhiUxDomainShellBottom{padding:7px 12px 9px}\n  .rhiUxPageHero{height:128px;min-height:128px;border-radius:14px}\n  .rhiUxPageHeroCopy{width:59%;padding:18px 9px 16px 13px}\n  .rhiUxPageHeroCopy h1,.rhiUxPageHeroCopy h2{font-size:27px;letter-spacing:-.032em}\n  .rhiUxPageHeroCopy p{font-size:11px;line-height:1.32;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}\n  .rhiUxPageHeroArt{inset:0 0 0 34%}\n  .rhiUxStatusGrid{grid-template-columns:repeat(2,minmax(0,1fr))}\n  .rhiUxStatusItem{min-height:74px;grid-template-columns:34px minmax(0,1fr);gap:7px;padding:8px}\n  .rhiUxStatusIcon{width:32px;height:32px;border-radius:9px}.rhiUxStatusIcon ha-icon{--mdc-icon-size:20px}\n  .rhiUxQuickActionBar,.rhiEnergyQuickActions,.rhi-top-actions{overflow-x:auto;flex-wrap:nowrap}\n  .rhiUxQuickActionBar>small,.rhiEnergyQuickActions>small,.rhi-top-actions-title,.rhiUxQuickAction,.rhiUxQuickActionBar button,.rhiEnergyQuickActions .hiAction,.rhi-top-action{flex:0 0 auto}\n  .rhiUxConclusion{grid-template-columns:1fr}\n}\n@media(max-width:430px){\n  :host,.rhi-ux-root{--rhi-page-pad-x:8px;--rhi-page-pad-y:8px}\n  .rhiUxPageHero{height:118px;min-height:118px}\n  .rhiUxPageHeroCopy{width:64%;padding:16px 8px 14px 11px}\n  .rhiUxPageHeroCopy h1,.rhiUxPageHeroCopy h2{font-size:24px}\n  .rhiUxPageHeroCopy p{font-size:10.5px;-webkit-line-clamp:2}\n  .rhiUxPageHeroArt{inset:0 0 0 38%}\n  .rhiUxStatusGrid{grid-template-columns:1fr 1fr}\n}\n\n/* Optional body/section-scoped view and filter controls. */\n.rhiUxContextBar{\n  min-height:42px;padding:4px 7px;margin:0 0 8px;border:1px solid var(--rhi-color-line);border-radius:var(--rhi-radius-md);\n  background:#fff;box-shadow:var(--rhi-shadow-sm);display:flex;align-items:center;gap:7px;flex-wrap:wrap;\n}\n.rhiUxContextBar>small{\n  font-size:var(--rhi-font-label);letter-spacing:.10em;text-transform:uppercase;color:#476487;font-weight:var(--rhi-weight-medium);white-space:nowrap;\n}\n.rhiUxContextControls{display:flex;align-items:center;gap:6px;flex-wrap:wrap}\n.rhiUxContextControl{\n  min-height:32px;border:1px solid #D6E0EB;border-radius:9px;background:#fff;color:#355D96;font:inherit;font-size:11.5px;font-weight:var(--rhi-weight-medium);padding:0 11px;cursor:pointer;white-space:nowrap;\n}\n.rhiUxContextControl.active,.rhiUxContextControl[aria-pressed=\"true\"]{background:var(--rhi-color-primary-soft);border-color:#CFDEF1;color:#0F4CA4}\n.rhiUxContextControl:disabled{opacity:.46}\n@media(max-width:760px){.rhiUxContextBar{overflow-x:auto;flex-wrap:nowrap}.rhiUxContextBar>small,.rhiUxContextControls,.rhiUxContextControl{flex:0 0 auto}}\n\n/* Canonical cross-domain appearance picker. Domains own catalogs and persistence. */\n.rhiUxVisualPickerBackdrop{position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,.44);display:grid;place-items:center;padding:20px}\n.rhiUxVisualPickerPanel{width:min(920px,94vw);max-height:min(82vh,760px);overflow:hidden;background:#fff;border:1px solid var(--rhi-color-line);border-radius:20px;box-shadow:0 30px 80px rgba(15,23,42,.24);padding:16px;box-sizing:border-box;display:grid;grid-template-rows:auto auto minmax(0,1fr) auto auto;gap:10px}\n.rhiUxVisualPickerHead{display:flex;align-items:flex-start;justify-content:space-between;gap:18px;min-height:0}\n.rhiUxVisualPickerHead small{font-size:var(--rhi-font-label);font-weight:800;letter-spacing:.12em;color:#64748b}.rhiUxVisualPickerHead h3{margin:2px 0 0;font-size:20px}.rhiUxVisualPickerHead p{margin:3px 0 0;font-size:11px;color:#64748b}\n.rhiUxVisualPickerFilters{display:flex;gap:6px;flex-wrap:wrap;margin:0;min-height:0}\n.rhiUxVisualPickerFilters button{border:1px solid #dbe3ee;background:#fff;border-radius:999px;padding:5px 10px;font-size:11px;font-weight:700;cursor:pointer}.rhiUxVisualPickerFilters button.selected{border-color:#93c5fd;background:#eff6ff;color:#1d4ed8}\n.rhiUxVisualChoiceGrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-auto-rows:142px;gap:8px;margin:0;overflow-y:auto;overscroll-behavior:contain;padding:2px 3px 4px 1px;align-content:start}\n.rhiUxVisualChoice{height:142px;min-height:142px;max-height:142px;display:grid;grid-template-rows:86px minmax(0,1fr);gap:6px;align-items:stretch;text-align:left;border:1px solid #e2e8f0;background:#fff;border-radius:12px;padding:8px;cursor:pointer;overflow:hidden}.rhiUxVisualChoice:hover{border-color:#93c5fd;background:#f8fbff}.rhiUxVisualChoice.selected{border-color:#2563eb;box-shadow:0 0 0 2px rgba(37,99,235,.12);background:#f8fbff}\n.rhiUxVisualChoiceImage{width:100%;height:86px;min-width:0;min-height:86px;max-width:none;max-height:86px;display:grid;place-items:center;overflow:hidden}.rhiUxVisualChoiceImage img{display:block;width:100%;height:100%;min-width:0;min-height:0;max-width:100%;max-height:100%;object-fit:contain;object-position:center}\n.rhiUxVisualChoiceCopy{min-width:0;align-self:end}.rhiUxVisualChoiceCopy small,.rhiUxVisualChoiceCopy b,.rhiUxVisualChoiceCopy em{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.rhiUxVisualChoiceCopy small{font-size:var(--rhi-font-label);color:#64748b;text-transform:uppercase}.rhiUxVisualChoiceCopy b{font-size:12px;margin-top:1px}.rhiUxVisualChoiceCopy em{font-size:var(--rhi-font-small);color:#64748b;font-style:normal;margin-top:1px}\n.rhiUxVisualPickerRefine{display:grid;grid-template-columns:repeat(4,minmax(120px,1fr));gap:8px;margin:0}.rhiUxVisualPickerRefine label span{display:block;font-size:var(--rhi-font-label);color:#64748b;margin-bottom:3px}.rhiUxVisualPickerRefine select{width:100%;height:34px;border:1px solid #dbe3ee;border-radius:8px;background:#fff;padding:0 8px}\n.rhiUxVisualPickerFooter{display:flex;align-items:center;gap:8px;margin:0;padding-top:9px;border-top:1px solid #edf1f6}.rhiUxVisualPickerSpacer{flex:1}.rhiUxVisualPickerFooter button{height:34px;border:1px solid #dbe3ee;border-radius:9px;background:#fff;padding:0 12px;font-size:var(--rhi-font-small);font-weight:700}.rhiUxVisualPickerFooter button.primary{background:#0b65ea;color:#fff;border-color:#0b65ea}.rhiUxVisualPickerFooter button:disabled{opacity:.45}\n@media(max-width:900px){.rhiUxVisualChoiceGrid{grid-template-columns:repeat(2,minmax(0,1fr))}}\n@media(max-width:560px){.rhiUxVisualPickerBackdrop{padding:8px}.rhiUxVisualPickerPanel{width:96vw;max-height:88vh;padding:12px}.rhiUxVisualChoiceGrid{grid-template-columns:1fr;grid-auto-rows:116px}.rhiUxVisualChoice{height:116px;min-height:116px;max-height:116px;grid-template-columns:94px minmax(0,1fr);grid-template-rows:1fr}.rhiUxVisualChoiceImage{width:94px;height:86px;min-width:94px;max-width:94px}.rhiUxVisualChoiceCopy{align-self:center}.rhiUxVisualPickerRefine{grid-template-columns:1fr 1fr}.rhiUxVisualPickerFooter{flex-wrap:wrap}}\n\n\n/* Canonical page and asset composition primitives. */\n.rhiUxPage{display:block;width:100%;max-width:var(--rhi-page-max);margin:0 auto;padding:var(--rhi-page-pad-y) var(--rhi-page-pad-x);box-sizing:border-box}\n.rhiUxPageContent{display:grid;gap:var(--rhi-space-3);margin-top:var(--rhi-space-3)}\n.rhiUxAssetCardShell{display:grid;gap:var(--rhi-space-3);min-width:0;padding:12px;border:1px solid var(--rhi-color-line);border-radius:var(--rhi-radius-lg);background:var(--rhi-color-surface);box-shadow:var(--rhi-shadow-sm)}\n.rhiUxAssetCardIdentity,.rhiUxAssetCardFacts,.rhiUxAssetCardRelationships,.rhiUxAssetCardActions,.rhiUxAssetCardDetails,.rhiUxAssetCardFeedback{min-width:0}\n.rhiUxAssetCardRelationships{display:grid;gap:var(--rhi-space-2)}\n.rhiUxAssetCardActions{display:flex;align-items:center;gap:var(--rhi-space-2);flex-wrap:wrap}\n.rhiUxAssetCardDetails:empty,.rhiUxAssetCardFeedback:empty{display:none}\n.rhiUxAssetIdentity{display:grid;grid-template-columns:auto minmax(0,1fr);gap:12px;align-items:center;min-width:0}\n.rhiUxAssetVisual{width:72px;height:58px;display:grid;place-items:center;overflow:hidden}\n.rhiUxAssetVisual img{display:block;width:100%;height:100%;object-fit:contain}\n.rhiUxAssetIdentityCopy{min-width:0}.rhiUxAssetIdentityCopy small{display:block;color:var(--rhi-color-muted);font-size:var(--rhi-font-label);text-transform:uppercase;letter-spacing:.08em}\n.rhiUxAssetIdentityCopy h2{margin:2px 0;font-size:var(--rhi-font-section);line-height:1.12}.rhiUxAssetIdentityCopy p{margin:0;color:var(--rhi-color-muted);font-size:var(--rhi-font-body)}\n.rhiUxAssetFactGrid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:var(--rhi-space-2)}\n.rhiUxAssetFact{min-width:0;padding:9px 10px;border:1px solid var(--rhi-color-line);border-radius:var(--rhi-radius-md);background:var(--rhi-color-surface)}\n.rhiUxAssetFact small,.rhiUxAssetFact b,.rhiUxAssetFact span{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.rhiUxAssetFact small{font-size:var(--rhi-font-label);color:var(--rhi-color-muted)}.rhiUxAssetFact b{margin-top:2px;font-size:13px}.rhiUxAssetFact span{margin-top:2px;font-size:var(--rhi-font-small);color:var(--rhi-color-muted)}\n.rhiUxAssetRelationship{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:9px 10px;border:1px solid var(--rhi-color-line-soft);border-radius:var(--rhi-radius-md);background:var(--rhi-color-surface-soft)}\n.rhiUxAssetRelationship small,.rhiUxAssetRelationship b,.rhiUxAssetRelationship span{display:block}.rhiUxAssetRelationship small,.rhiUxAssetRelationship span{color:var(--rhi-color-muted);font-size:var(--rhi-font-small)}\n.rhiUxAssetDisclosure{border-top:1px solid var(--rhi-color-line-soft);padding-top:8px}.rhiUxAssetDisclosure summary{cursor:pointer;font-weight:var(--rhi-weight-medium)}\n.rhiUxAssetDisclosure>div{padding-top:8px}\n.rhiUxWriteFeedback{margin-top:6px;font-size:var(--rhi-font-small);color:var(--rhi-color-muted)}.rhiUxWriteFeedback[data-state=\"success\"]{color:#15803D}.rhiUxWriteFeedback[data-state=\"error\"]{color:var(--rhi-color-error)}\n@media(max-width:760px){.rhiUxAssetCardShell{padding:10px}.rhiUxAssetFactGrid{grid-template-columns:repeat(2,minmax(0,1fr))}}\n@media(max-width:430px){.rhiUxAssetCardShell{gap:var(--rhi-space-2);padding:9px}.rhiUxAssetFactGrid{grid-template-columns:1fr 1fr}}\n\n\n/* Compact asset grammar. Opt-in: existing page heroes, navigation and panels are unchanged.\n   Domains own asset facts and relationships; Core only lays out their presentation. */\n.rhiUxAssetRow{\n  display:grid;grid-template-columns:52px minmax(0,1fr) minmax(76px,max-content) auto;\n  align-items:center;gap:10px;min-width:0;padding:8px 10px;\n  border-bottom:1px solid var(--rhi-color-line-soft);\n}\n.rhiUxAssetRow:last-child{border-bottom:0}\n.rhiUxAssetImage{\n  display:flex;align-items:center;justify-content:center;width:52px;height:52px;\n  border-radius:var(--rhi-radius-sm);background:var(--rhi-color-surface-soft);overflow:hidden;\n}\n.rhiUxAssetImage img{display:block;width:100%;height:100%;object-fit:contain}\n.rhiUxAssetRowIdentity{display:grid;gap:3px;min-width:0}\n.rhiUxAssetName{font-weight:var(--rhi-weight-strong);overflow-wrap:anywhere}\n.rhiUxAssetContext,.rhiUxAssetRowRelationship{font-size:var(--rhi-font-small);color:var(--rhi-color-muted);line-height:1.25}\n.rhiUxAssetRowRelationship .rhiUxAssetRelationshipLink{color:var(--rhi-color-primary);text-decoration:underline;text-underline-offset:2px}\n.rhiUxAssetRowRelationship .rhiUxAssetRelationshipLink:focus-visible{outline:2px solid var(--rhi-color-primary);outline-offset:3px}\n.rhiUxAssetLive{display:grid;justify-items:end;gap:3px;text-align:right;min-width:76px}\n.rhiUxAssetPower{font-size:var(--rhi-font-card);font-weight:var(--rhi-weight-strong);font-variant-numeric:tabular-nums;white-space:nowrap}\n.rhiUxAssetState{font-size:var(--rhi-font-small);color:var(--rhi-color-muted)}\n.rhiUxAssetExpand{display:flex;align-items:center;justify-content:center;min-width:32px;min-height:36px}\n@media(max-width:430px){\n  .rhiUxAssetRow{grid-template-columns:42px minmax(0,1fr) minmax(64px,max-content) auto;gap:7px;padding:7px 5px}\n  .rhiUxAssetImage{width:42px;height:42px}\n  .rhiUxAssetLive{min-width:64px}\n}\n\n/* Opt-in time-series presentation: preserve domain-owned data, periods and charts. */\n.rhiUxChartPanel{min-width:0;padding:12px;border:1px solid var(--rhi-color-line);border-radius:var(--rhi-radius-lg);background:var(--rhi-color-surface)}\n.rhiUxChartHeader{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:8px}\n.rhiUxChartLegend{display:flex;align-items:center;gap:8px 14px;flex-wrap:wrap;font-size:var(--rhi-font-small);color:var(--rhi-color-muted)}\n.rhiUxChartViewport{width:100%;min-width:0;overflow-x:auto}\n.rhiUxChartViewport svg,.rhiUxChartViewport canvas{display:block;max-width:100%}\n.rhiUxChartEmpty{padding:20px 12px;text-align:center;color:var(--rhi-color-muted);font-size:var(--rhi-font-small)}\n@media(max-width:760px){.rhiUxChartPanel{padding:9px}.rhiUxChartHeader{align-items:flex-start}}\n\n/* Compact household perspective: opt-in, preserves existing Premium shell and asset disclosures. */\n.rhiUxCompactDomainShell{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:10px 12px;border-bottom:1px solid var(--rhi-color-line);background:var(--rhi-color-surface)}\n.rhiUxCompactIdentity{flex:1;min-width:0;font-size:20px;font-weight:var(--rhi-weight-strong)}\n.rhiUxCompactDomainTabs{display:flex;flex-wrap:wrap;gap:4px;background:var(--rhi-color-surface-soft);border-radius:8px;padding:3px}\n.rhiUxCompactDomainTabs .rhiUxDomainTab{min-height:36px;padding:6px 11px;white-space:normal}\n.rhiUxCompactDomainShell .rhiUxCompanyBrand{width:76px;min-width:0;padding:0;border:0}\n.rhiUxDomainDisclosure{padding:0;border:1px solid var(--rhi-color-line);border-radius:8px;background:var(--rhi-color-surface);overflow:hidden}\n.rhiUxDomainDisclosure>summary{display:flex;align-items:center;gap:10px;list-style:none;min-height:60px;padding:10px 12px;box-sizing:border-box;color:var(--rhi-color-text)}\n.rhiUxDomainDisclosure>summary::-webkit-details-marker{display:none}\n.rhiUxDomainDisclosure>summary>ha-icon{color:var(--rhi-color-muted);flex:0 0 24px;--mdc-icon-size:24px}\n.rhiUxDomainDisclosureIdentity{display:flex;flex:1;min-width:0;flex-direction:column;gap:3px;overflow-wrap:anywhere}\n.rhiUxDomainDisclosureIdentity>strong{font-size:14px;font-weight:var(--rhi-weight-strong)}\n.rhiUxDomainDisclosureIdentity>small{font-size:12px;color:var(--rhi-color-muted);font-weight:normal}\n.rhiUxDomainDisclosureValue{text-align:right;max-width:34%;font-size:12px;font-weight:var(--rhi-weight-strong);overflow-wrap:anywhere}\n.rhiUxDomainDisclosureValue[data-severity=\"warning\"]{color:#986100}.rhiUxDomainDisclosureValue[data-severity=\"error\"]{color:var(--rhi-color-error)}\n.rhiUxDomainDisclosure[open]>summary{background:var(--rhi-color-primary-soft)}.rhiUxDomainDisclosure[open]>summary>.rhiUxDomainDisclosureChevron{transform:rotate(90deg)}\n.rhiUxDomainDisclosure>div{padding:12px;border-top:1px solid var(--rhi-color-line);background:var(--rhi-color-surface-soft)}\n@media(max-width:520px){.rhiUxCompactDomainShell{gap:6px;padding:8px}.rhiUxCompactDomainShell .rhiUxCompanyBrand{display:none}.rhiUxDomainDisclosure>summary{gap:7px;padding:9px}.rhiUxDomainDisclosure>div{padding:8px}}\n";
// RHI UX Core 1.6.7 — build-time presentation primitives only.
// No domain semantics or Home Assistant contract/entity knowledge belongs here.
const RHI_UX_CORE_VERSION = "1.6.7";
const RHI_UX_COMPANY_LOGO_SVG = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"75 116 1624 688\" role=\"img\" aria-labelledby=\"title desc\">\n<title id=\"title\">Robotix.be</title>\n<desc id=\"desc\">DomotiX · Network · Security</desc>\n<path fill=\"#0B4C86\" fill-rule=\"evenodd\" d=\"M536,549 L516,554 L512,556 L501,558 L497,560 L497,609 L512,608 L513,607 L525,606 L537,603 L537,551ZM1698,698 L1696,696 L1692,695 L1678,695 L1677,694 L1658,694 L1657,693 L1638,693 L1637,692 L1618,692 L1617,691 L1573,690 L1572,689 L1552,689 L1551,688 L1524,688 L1523,687 L1494,687 L1493,686 L1447,685 L1446,684 L1441,684 L1440,683 L1441,682 L1440,679 L1440,636 L1419,633 L1418,632 L1397,630 L1396,629 L1381,628 L1380,627 L1364,625 L1362,623 L1362,542 L1360,539 L1334,531 L1327,530 L1313,525 L1310,525 L1293,519 L1262,511 L1255,508 L1245,506 L1211,495 L1201,493 L1175,484 L1172,484 L1148,476 L1145,476 L1122,468 L1115,467 L1092,459 L1085,458 L1076,454 L1059,450 L1049,446 L1036,443 L1033,441 L1030,441 L1013,435 L1006,434 L997,430 L987,428 L964,420 L957,419 L944,414 L941,414 L928,409 L925,409 L909,403 L906,403 L890,397 L887,397 L867,404 L857,406 L848,410 L832,414 L819,419 L809,421 L784,430 L781,430 L771,434 L761,436 L752,440 L749,440 L721,450 L714,451 L683,462 L680,462 L639,476 L623,480 L620,482 L614,483 L601,488 L598,488 L595,490 L583,493 L573,497 L563,496 L562,495 L554,495 L547,499 L538,508 L343,571 L342,572 L342,638 L338,640 L332,640 L321,643 L315,643 L314,644 L309,644 L301,646 L300,648 L300,683 L296,685 L252,686 L251,687 L231,687 L230,688 L210,688 L209,689 L191,689 L190,690 L170,690 L169,691 L152,691 L151,692 L135,692 L134,693 L82,695 L81,696 L77,696 L76,700 L78,701 L121,701 L122,702 L299,704 L300,705 L300,729 L302,732 L306,733 L315,733 L316,734 L334,735 L335,736 L360,738 L361,739 L371,739 L372,740 L380,740 L381,741 L400,742 L401,743 L408,743 L409,744 L417,744 L418,745 L427,745 L428,746 L436,746 L437,747 L453,748 L454,749 L472,750 L473,751 L489,752 L490,753 L514,755 L515,756 L522,756 L523,757 L558,760 L559,761 L591,764 L599,766 L607,766 L608,767 L625,768 L632,770 L657,772 L665,774 L691,776 L692,777 L698,777 L706,779 L713,779 L714,780 L721,780 L729,782 L752,784 L753,785 L765,786 L766,787 L781,788 L789,790 L812,792 L813,793 L819,793 L820,794 L826,794 L827,795 L833,795 L841,797 L848,797 L849,798 L855,798 L856,799 L862,799 L870,801 L884,802 L885,801 L906,799 L907,798 L913,798 L914,797 L920,797 L921,796 L927,796 L928,795 L934,795 L935,794 L941,794 L942,793 L948,793 L949,792 L955,792 L956,791 L962,791 L970,789 L985,788 L986,787 L992,787 L999,785 L1006,785 L1007,784 L1035,781 L1036,780 L1042,780 L1050,778 L1057,778 L1058,777 L1065,777 L1066,776 L1072,776 L1080,774 L1103,772 L1104,771 L1112,771 L1113,770 L1127,769 L1128,768 L1149,766 L1150,765 L1157,765 L1165,763 L1173,763 L1174,762 L1190,761 L1191,760 L1205,759 L1213,757 L1223,757 L1224,756 L1256,753 L1257,752 L1264,752 L1265,751 L1272,751 L1273,750 L1316,746 L1324,744 L1332,744 L1333,743 L1341,743 L1342,742 L1350,742 L1351,741 L1359,741 L1360,740 L1369,740 L1370,739 L1378,739 L1379,738 L1387,738 L1388,737 L1398,737 L1399,736 L1416,735 L1417,734 L1424,734 L1425,733 L1434,733 L1440,731 L1440,708 L1441,707 L1440,706 L1442,704 L1513,704 L1514,703 L1524,703 L1527,704 L1528,703 L1657,702 L1658,701 L1695,701ZM1408,720 L1404,722 L1400,721 L1400,652 L1399,651 L1384,649 L1383,648 L1377,648 L1376,647 L1369,647 L1368,646 L1349,644 L1349,726 L1348,727 L1341,727 L1340,728 L1333,728 L1332,729 L1314,730 L1313,729 L1313,640 L1307,638 L1278,635 L1277,634 L1271,634 L1263,632 L1224,628 L1224,738 L1222,740 L1189,743 L1188,744 L1180,744 L1179,745 L1171,745 L1170,746 L1163,746 L1162,747 L1139,749 L1138,750 L1131,750 L1130,751 L1122,751 L1121,752 L1114,752 L1113,753 L1096,754 L1095,753 L1095,611 L1071,608 L1070,607 L1048,605 L1047,604 L1040,604 L1039,603 L1033,603 L1032,602 L1026,602 L1025,601 L1019,601 L1011,599 L1003,599 L995,597 L972,595 L971,594 L959,593 L958,592 L954,592 L953,593 L953,772 L951,774 L937,775 L936,776 L908,779 L900,781 L893,781 L885,783 L877,783 L876,782 L862,781 L861,780 L855,780 L847,778 L840,778 L839,777 L817,775 L816,774 L807,774 L806,773 L800,773 L799,772 L793,772 L785,770 L778,770 L777,769 L770,769 L769,768 L762,768 L761,767 L739,765 L738,764 L730,764 L729,763 L729,606 L714,607 L706,609 L676,612 L675,613 L661,614 L660,615 L646,616 L645,617 L631,618 L630,619 L623,619 L622,620 L622,750 L621,751 L588,748 L587,747 L571,746 L570,745 L562,745 L561,744 L552,744 L551,743 L544,743 L537,741 L537,631 L536,630 L507,633 L506,634 L500,634 L499,635 L485,636 L484,637 L476,638 L476,735 L475,736 L466,736 L465,735 L465,644 L464,643 L464,639 L402,648 L402,729 L401,730 L364,727 L361,725 L361,661 L364,659 L370,659 L371,658 L377,658 L378,657 L394,655 L395,654 L395,650 L394,649 L362,653 L361,654 L355,654 L354,655 L340,656 L339,657 L327,658 L326,659 L318,659 L317,660 L313,660 L312,659 L312,655 L322,652 L342,650 L355,647 L393,643 L406,640 L413,640 L414,639 L420,639 L421,638 L434,637 L435,636 L441,636 L449,634 L456,634 L457,633 L463,633 L471,631 L479,631 L480,630 L492,629 L493,628 L509,627 L510,626 L530,624 L536,622 L552,621 L553,620 L576,618 L583,616 L607,614 L608,613 L615,613 L616,612 L624,612 L632,610 L640,610 L648,608 L671,606 L672,605 L701,602 L702,601 L709,601 L710,600 L716,600 L717,599 L723,599 L731,597 L739,597 L747,595 L755,595 L762,593 L770,593 L771,592 L792,590 L800,588 L832,585 L833,584 L861,581 L862,580 L879,579 L880,578 L887,578 L888,577 L898,577 L906,579 L915,579 L916,580 L923,580 L924,581 L956,584 L963,586 L979,587 L986,589 L1002,590 L1003,591 L1031,594 L1039,596 L1046,596 L1054,598 L1062,598 L1063,599 L1069,599 L1076,601 L1083,601 L1084,602 L1090,602 L1098,604 L1106,604 L1107,605 L1113,605 L1114,606 L1120,606 L1121,607 L1127,607 L1135,609 L1143,609 L1144,610 L1166,612 L1167,613 L1181,614 L1189,616 L1197,616 L1198,617 L1210,618 L1211,619 L1218,619 L1219,620 L1233,621 L1234,622 L1242,622 L1243,623 L1272,626 L1273,627 L1279,627 L1287,629 L1312,631 L1313,632 L1319,632 L1320,633 L1339,635 L1340,636 L1347,636 L1354,638 L1362,638 L1363,639 L1369,639 L1376,641 L1404,644 L1408,646ZM885,440 L886,441 L886,560 L883,562 L875,562 L869,564 L861,564 L853,566 L846,566 L845,567 L817,570 L816,569 L816,460 L819,458 L822,458 L826,456 L829,456 L833,454 L836,454 L840,452 L843,452 L847,450 L858,448 L875,442ZM1339,551 L1339,612 L1338,613 L1338,620 L1337,621 L1332,620 L1330,617 L1330,589 L1331,588 L1331,578 L1330,577 L1331,559 L1330,558 L1330,554 L1316,549 L1283,541 L1276,538 L1269,537 L1251,531 L1248,531 L1248,606 L1246,608 L1238,608 L1237,607 L1230,607 L1222,605 L1215,605 L1214,604 L1208,604 L1207,603 L1201,603 L1200,602 L1194,602 L1193,601 L1187,601 L1186,600 L1180,600 L1172,598 L1149,596 L1142,594 L1135,594 L1128,592 L1086,587 L1085,586 L1066,584 L1065,583 L1058,583 L1057,582 L1035,580 L1034,579 L1021,578 L1020,577 L1014,577 L1013,576 L1007,576 L999,574 L992,574 L991,573 L985,573 L977,571 L963,570 L959,568 L959,524 L958,523 L958,509 L959,508 L959,455 L958,454 L958,448 L955,448 L941,443 L920,438 L891,429 L885,429 L860,437 L843,441 L823,448 L820,448 L813,451 L799,454 L786,459 L779,460 L766,465 L749,469 L743,472 L743,579 L741,581 L709,585 L708,586 L702,586 L701,587 L695,587 L694,588 L688,588 L687,589 L666,591 L665,592 L657,592 L656,593 L650,593 L649,594 L643,594 L635,596 L620,597 L612,599 L604,599 L603,598 L603,583 L602,582 L602,578 L603,577 L603,546 L602,545 L603,543 L603,523 L602,522 L602,513 L600,513 L556,527 L553,527 L543,531 L526,535 L488,548 L485,548 L482,550 L482,564 L480,566 L444,575 L440,577 L429,579 L425,581 L421,581 L414,584 L411,584 L395,589 L395,625 L396,626 L404,624 L416,623 L417,622 L423,622 L424,621 L451,618 L458,616 L464,616 L470,614 L478,614 L479,613 L489,612 L490,611 L490,556 L493,554 L522,547 L543,540 L545,547 L545,599 L544,600 L545,607 L543,609 L525,611 L518,613 L504,614 L503,615 L497,615 L496,616 L477,618 L476,619 L464,620 L463,621 L456,621 L455,622 L429,625 L428,626 L422,626 L421,627 L389,631 L388,632 L376,633 L375,634 L369,634 L362,636 L358,635 L358,583 L360,581 L372,578 L391,571 L394,571 L429,559 L432,559 L435,557 L444,555 L466,547 L469,547 L491,539 L494,539 L506,534 L509,534 L542,523 L545,523 L551,520 L564,517 L577,512 L580,512 L587,509 L590,509 L597,506 L610,503 L616,500 L636,495 L665,485 L679,482 L689,478 L692,478 L728,466 L735,465 L778,451 L785,450 L798,445 L818,440 L828,436 L848,431 L861,426 L870,424 L873,422 L884,420 L887,418 L913,426 L916,426 L926,430 L933,431 L936,433 L957,438 L999,451 L1006,452 L1023,458 L1030,459 L1033,461 L1065,469 L1085,476 L1092,477 L1099,480 L1120,485 L1130,489 L1141,491 L1147,494 L1182,503 L1212,513 L1231,517 L1265,528 L1268,528 L1272,530 L1303,538 L1309,541 L1316,542 L1326,546 L1336,548ZM1248,241 L1248,281 L1249,282 L1295,282 L1296,281 L1296,241 L1295,240 L1249,240ZM1493,178 L1490,184 L1487,195 L1487,246 L1488,247 L1489,255 L1493,263 L1498,270 L1503,274 L1515,280 L1523,282 L1533,282 L1534,283 L1640,282 L1641,280 L1641,250 L1640,246 L1549,246 L1546,245 L1541,240 L1540,237 L1541,234 L1639,234 L1641,226 L1641,198 L1640,197 L1640,191 L1635,178 L1625,167 L1618,163 L1602,159 L1526,159 L1525,160 L1517,161 L1505,166ZM1540,201 L1548,193 L1581,193 L1584,194 L1589,199 L1590,206 L1589,207 L1582,207 L1581,208 L1545,208 L1540,206ZM998,159 L995,161 L995,281 L996,282 L1049,282 L1049,160 L1048,159ZM1059,159 L1059,162 L1114,221 L1105,232 L1062,276 L1059,280 L1059,282 L1126,282 L1150,257 L1160,266 L1174,282 L1241,282 L1241,280 L1190,226 L1187,221 L1243,163 L1244,161 L1243,159 L1178,159 L1151,187 L1125,159 L1119,159 L1118,158 L1117,159ZM865,177 L852,165 L842,161 L834,160 L833,159 L819,159 L818,158 L815,159 L749,159 L748,160 L740,161 L728,166 L715,179 L712,185 L709,196 L709,245 L713,258 L718,266 L725,273 L737,279 L749,282 L831,282 L832,281 L841,280 L853,275 L866,262 L870,254 L872,246 L873,203 L872,202 L871,190ZM765,202 L770,198 L775,196 L805,196 L806,197 L810,197 L816,202 L819,211 L819,231 L816,239 L813,242 L804,245 L777,245 L768,242 L763,236 L763,230 L762,229 L762,211ZM514,177 L508,170 L499,164 L482,159 L456,159 L455,158 L446,158 L445,159 L392,159 L375,164 L365,171 L359,178 L353,193 L353,199 L352,200 L352,240 L353,241 L354,252 L358,261 L372,275 L385,280 L395,281 L396,282 L476,282 L477,281 L483,281 L491,279 L505,272 L513,264 L517,257 L520,248 L520,242 L521,241 L521,197 L520,196 L519,188ZM408,204 L414,198 L420,196 L450,196 L457,198 L463,204 L465,209 L465,232 L463,237 L457,243 L449,245 L422,245 L414,243 L409,239 L406,231 L406,210ZM894,134 L894,158 L893,159 L877,159 L876,160 L876,196 L893,196 L894,197 L894,247 L895,248 L896,257 L901,268 L911,277 L924,282 L929,282 L930,283 L965,283 L966,282 L980,281 L982,279 L982,245 L981,244 L959,245 L954,243 L951,240 L949,234 L949,197 L950,196 L979,196 L979,160 L978,159 L950,159 L949,158 L949,122 L948,121 L924,127 L920,127 L912,130 L899,132ZM134,122 L134,281 L135,282 L191,282 L192,281 L192,230 L193,229 L223,229 L272,282 L345,282 L343,277 L338,273 L295,227 L312,223 L323,217 L333,206 L336,199 L338,191 L338,155 L336,147 L332,139 L324,130 L315,125 L306,122 L289,121 L288,120 L137,120ZM192,163 L193,162 L266,162 L271,164 L275,168 L277,173 L277,178 L275,183 L271,187 L266,189 L193,189 L192,188ZM1311,117 L1310,118 L1310,260 L1311,261 L1310,263 L1310,280 L1311,282 L1358,282 L1362,272 L1372,279 L1383,282 L1435,282 L1448,279 L1458,274 L1467,265 L1471,258 L1474,247 L1474,240 L1475,239 L1474,193 L1471,183 L1465,173 L1458,167 L1451,163 L1435,159 L1390,159 L1375,163 L1366,169 L1365,168 L1365,118 L1364,117ZM1366,200 L1373,196 L1407,196 L1413,198 L1418,203 L1420,209 L1420,232 L1419,233 L1419,237 L1415,242 L1407,245 L1373,245 L1368,243 L1365,239 L1365,202ZM995,118 L995,151 L1049,151 L1049,117 L996,117ZM533,118 L533,281 L534,282 L582,282 L583,276 L585,272 L591,277 L597,280 L605,281 L606,282 L658,282 L674,278 L684,272 L690,266 L697,251 L698,239 L699,238 L699,229 L698,228 L698,193 L697,192 L697,188 L692,177 L684,168 L673,162 L661,159 L613,159 L600,162 L589,169 L588,168 L588,118 L587,117 L534,117ZM593,197 L596,196 L630,196 L638,199 L643,206 L643,234 L641,239 L638,242 L629,245 L598,245 L591,243 L588,239 L588,203Z\"/>\n<path fill=\"#5B95C8\" fill-rule=\"evenodd\" d=\"M1143,328 L1137,334 L1136,337 L1137,342 L1140,346 L1144,348 L1150,348 L1156,343 L1157,340 L1156,333 L1150,328ZM594,328 L588,334 L588,341 L593,347 L601,348 L607,344 L609,338 L608,334 L602,328ZM1591,313 L1590,314 L1609,341 L1609,360 L1617,360 L1618,359 L1618,341 L1635,317 L1636,313 L1635,312 L1628,312 L1614,331 L1612,330 L1605,319 L1599,312 L1598,313ZM1539,312 L1537,314 L1538,321 L1551,321 L1552,322 L1552,358 L1553,360 L1561,360 L1562,359 L1562,322 L1563,321 L1576,321 L1577,320 L1577,313 L1576,312ZM1519,312 L1512,313 L1512,360 L1520,360 L1521,358 L1521,314ZM1453,312 L1452,313 L1452,360 L1460,360 L1461,359 L1461,343 L1462,342 L1469,342 L1483,360 L1492,360 L1493,359 L1481,343 L1482,341 L1487,339 L1490,336 L1492,331 L1492,324 L1489,318 L1484,314 L1477,312ZM1461,322 L1462,321 L1478,321 L1482,324 L1483,329 L1478,334 L1462,334 L1461,333ZM1391,313 L1391,347 L1394,354 L1398,358 L1405,361 L1418,361 L1424,359 L1428,356 L1432,348 L1432,313 L1431,312 L1425,312 L1423,314 L1423,346 L1419,351 L1414,353 L1408,353 L1402,349 L1400,344 L1400,313 L1399,312ZM1273,313 L1273,359 L1274,360 L1308,360 L1308,352 L1283,352 L1282,351 L1282,341 L1283,340 L1305,340 L1306,339 L1306,332 L1283,332 L1282,331 L1282,322 L1283,321 L1306,321 L1308,319 L1308,314 L1306,312 L1275,312ZM1040,313 L1040,359 L1041,360 L1048,360 L1049,359 L1049,345 L1054,341 L1071,360 L1082,360 L1081,357 L1061,335 L1081,313 L1079,312 L1071,312 L1051,331 L1049,330 L1049,313 L1048,312ZM982,312 L981,313 L981,325 L980,326 L980,345 L981,346 L981,356 L980,358 L981,360 L989,360 L990,343 L991,342 L992,343 L993,342 L998,343 L1012,360 L1021,360 L1020,356 L1010,343 L1011,341 L1017,338 L1020,333 L1021,326 L1019,320 L1013,314 L1006,312ZM989,325 L991,321 L1007,321 L1011,324 L1012,328 L1006,334 L991,334 L990,333ZM832,313 L834,322 L838,332 L838,335 L847,360 L854,360 L856,358 L865,330 L867,332 L876,359 L877,360 L884,360 L885,359 L899,315 L898,312 L891,312 L890,313 L885,327 L883,337 L880,343 L870,313 L863,312 L861,314 L854,337 L851,342 L848,336 L841,313 L839,312ZM781,312 L780,313 L780,320 L781,321 L794,321 L795,322 L795,358 L796,360 L804,360 L804,329 L805,328 L805,322 L806,321 L818,321 L820,319 L820,314 L818,312ZM731,312 L729,314 L729,355 L730,356 L730,360 L765,360 L765,353 L764,352 L740,352 L739,351 L739,341 L740,340 L762,340 L763,339 L763,333 L762,332 L740,332 L739,331 L739,322 L740,321 L763,321 L765,319 L764,313 L763,312ZM664,313 L664,359 L665,360 L672,360 L673,359 L673,330 L674,329 L698,360 L707,360 L707,313 L706,312 L698,313 L698,342 L697,343 L673,312 L666,312ZM493,312 L492,314 L508,336 L491,359 L492,360 L501,360 L510,348 L515,344 L527,360 L536,360 L537,358 L521,337 L521,334 L536,315 L536,313 L535,312 L527,312 L514,328 L501,312ZM466,312 L465,313 L465,359 L466,360 L474,360 L474,312ZM410,312 L409,313 L409,319 L413,321 L423,321 L424,322 L424,359 L425,360 L432,360 L433,359 L433,322 L435,320 L436,321 L448,320 L449,319 L449,314 L448,312ZM274,313 L274,323 L273,324 L273,358 L275,360 L282,360 L283,359 L283,336 L284,335 L288,341 L296,358 L302,358 L307,350 L311,340 L313,338 L313,336 L315,334 L316,335 L316,359 L317,360 L324,360 L325,359 L325,313 L324,312 L315,312 L303,338 L299,343 L283,312 L275,312ZM139,312 L138,313 L138,359 L139,360 L161,360 L162,359 L166,359 L172,356 L179,349 L182,343 L182,330 L179,322 L172,315 L164,312ZM148,320 L163,321 L170,326 L173,333 L173,338 L171,344 L165,350 L162,351 L148,351 L147,350 L147,321ZM1344,312 L1339,314 L1330,322 L1326,332 L1327,345 L1330,351 L1338,358 L1346,361 L1357,361 L1368,356 L1371,353 L1371,351 L1366,346 L1361,350 L1354,353 L1349,353 L1343,351 L1338,346 L1336,342 L1336,331 L1338,327 L1343,322 L1348,320 L1358,321 L1365,326 L1368,325 L1371,320 L1366,315 L1359,312 L1354,312 L1353,311ZM1237,311 L1224,313 L1220,315 L1215,322 L1215,330 L1221,337 L1230,340 L1239,341 L1244,345 L1244,348 L1240,352 L1237,353 L1230,353 L1223,350 L1220,347 L1218,347 L1214,352 L1214,354 L1227,361 L1243,360 L1247,358 L1251,354 L1253,350 L1253,341 L1247,335 L1243,333 L1227,330 L1224,327 L1224,324 L1229,320 L1237,320 L1244,323 L1246,325 L1249,323 L1251,318 L1249,316ZM929,312 L922,315 L913,325 L911,331 L911,342 L915,351 L920,356 L927,360 L931,361 L946,360 L952,357 L959,350 L962,344 L962,329 L961,326 L954,317 L947,313 L939,311ZM930,321 L933,320 L944,321 L950,326 L953,333 L952,343 L943,352 L939,353 L930,352 L923,346 L920,339 L921,330 L924,325ZM355,315 L350,320 L345,330 L346,345 L352,354 L360,359 L367,361 L379,360 L387,356 L393,350 L397,340 L397,332 L394,323 L385,314 L377,311 L364,311ZM361,322 L365,320 L376,320 L381,322 L385,326 L387,330 L387,341 L385,345 L380,350 L375,352 L366,352 L358,347 L355,342 L354,333 L357,326ZM215,313 L205,322 L202,329 L201,338 L204,348 L211,356 L219,360 L230,361 L242,357 L249,351 L253,342 L253,336 L254,335 L253,334 L253,328 L250,322 L243,315 L234,311 L221,311ZM218,322 L222,320 L233,320 L237,322 L242,327 L244,332 L244,339 L241,346 L237,350 L232,352 L223,352 L217,349 L213,345 L211,340 L211,332 L213,327Z\"/>\n</svg>\n";

function rhiUxEscape(value) {
  return String(value ?? "").replace(/[&<>"']/g, ch => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  }[ch]));
}

function rhiUxDisplay(value, fallback = "—") {
  return value === undefined || value === null || value === "" ? fallback : String(value);
}

function rhiUxLocaleCandidates(locale = "en") {
  const normalized = String(locale || "en").trim().replace(/_/g, "-").toLowerCase();
  const base = normalized.split("-")[0] || "en";
  return [...new Set([normalized, base, "en"])];
}

function rhiUxTranslate(resources = {}, key = "", { locale = "en", params = {}, fallback = "" } = {}) {
  const wanted = String(key || "");
  let template = "";
  for (const candidate of rhiUxLocaleCandidates(locale)) {
    const row = resources?.[candidate];
    if (row && Object.prototype.hasOwnProperty.call(row, wanted)) {
      template = String(row[wanted] ?? "");
      break;
    }
  }
  if (!template) template = fallback || wanted;
  return template.replace(/\{([a-zA-Z0-9_]+)\}/g, (_, name) => rhiUxEscape(rhiUxDisplay(params?.[name], "")));
}

function rhiUxFormatNumber(value, { locale = "en", maximumFractionDigits = 2, minimumFractionDigits = 0 } = {}) {
  if (value === undefined || value === null || value === "" || !Number.isFinite(Number(value))) return "—";
  return new Intl.NumberFormat(locale, { maximumFractionDigits, minimumFractionDigits }).format(Number(value));
}

function rhiUxFormatCurrency(value, currency = "EUR", { locale = "en", maximumFractionDigits = 2 } = {}) {
  if (value === undefined || value === null || value === "" || !Number.isFinite(Number(value))) return "—";
  return new Intl.NumberFormat(locale, { style:"currency", currency, maximumFractionDigits }).format(Number(value));
}

function rhiUxFormatPercent(value, { locale = "en", scale = 100, maximumFractionDigits = 1 } = {}) {
  if (value === undefined || value === null || value === "" || !Number.isFinite(Number(value))) return "—";
  return new Intl.NumberFormat(locale, { style:"percent", maximumFractionDigits }).format(Number(value) / Number(scale || 100));
}

function rhiUxFormatDateTime(value, { locale = "en", dateStyle = "medium", timeStyle = "short" } = {}) {
  if (value === undefined || value === null || value === "") return "—";
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat(locale, { dateStyle, timeStyle }).format(date);
}

function rhiUxStatusItem({ icon = "•", label = "", value = "—", detail = "" } = {}) {
  const iconMarkup = /^mdi:/.test(String(icon || "")) ? `<ha-icon icon="${rhiUxEscape(icon)}"></ha-icon>` : rhiUxEscape(icon);
  return `<div class="rhiUxStatusItem"><span class="rhiUxStatusIcon">${iconMarkup}</span><div class="rhiUxStatusCopy"><small>${rhiUxEscape(label)}</small><b>${rhiUxEscape(rhiUxDisplay(value))}</b>${detail ? `<em>${rhiUxEscape(detail)}</em>` : ""}</div></div>`;
}

function rhiUxStatusGrid(items = []) {
  return `<section class="rhiUxStatusGrid">${items.map(rhiUxStatusItem).join("")}</section>`;
}

function rhiUxPageHero({ eyebrow = "", title = "", description = "", image = "", imageAlt = "", imageFocal = null } = {}) {
  // The owning domain may provide the photographed scene's factual focal point;
  // Core alone owns the rendered crop, overlay and responsive Hero geometry.
  const point = imageFocal && Number.isFinite(imageFocal.x) && Number.isFinite(imageFocal.y)
    ? ` style="object-position:${Math.max(0, Math.min(100, imageFocal.x))}% ${Math.max(0, Math.min(100, imageFocal.y))}%"`
    : "";
  return `<section class="rhiUxPageHero"><div class="rhiUxPageHeroCopy">${eyebrow ? `<small>${rhiUxEscape(eyebrow)}</small>` : ""}<h2>${rhiUxEscape(title)}</h2>${description ? `<p>${rhiUxEscape(description)}</p>` : ""}</div>${image ? `<div class="rhiUxPageHeroArt"><img src="${rhiUxEscape(image)}" alt="${rhiUxEscape(imageAlt)}"${point}></div>` : ""}</section>`;
}

function rhiUxState({ state = "unavailable", title = "Unavailable", detail = "" } = {}) {
  return `<div class="rhiUxState" data-state="${rhiUxEscape(state)}"><b>${rhiUxEscape(title)}</b>${detail ? `<span>${rhiUxEscape(detail)}</span>` : ""}</div>`;
}

function rhiUxConclusion({ title = "", detail = "", label = "Conclusion" } = {}) {
  return `<section class="rhiUxConclusion"><div><small>${rhiUxEscape(label)}</small><h2>${rhiUxEscape(title)}</h2>${detail ? `<p>${rhiUxEscape(detail)}</p>` : ""}</div></section>`;
}

function rhiUxTechnicalFooter({ product = "", uxVersion = "", backendVersion = "", issue = "", severity = "" } = {}) {
  return `<footer class="rhiUxTechnicalFooter"><span>${rhiUxEscape(product)} UX ${rhiUxEscape(uxVersion)}</span><span>Backend ${rhiUxEscape(rhiUxDisplay(backendVersion,"Unknown"))}</span>${issue ? `<span data-severity="${rhiUxEscape(severity)}">${rhiUxEscape(issue)}</span>` : ""}</footer>`;
}

function rhiUxCompanyBrand({ ariaLabel = "Robotix.be — DomotiX · Network · Security" } = {}) {
  return `<span class="rhiUxCompanyLogo" role="img" aria-label="${rhiUxEscape(ariaLabel)}">${RHI_UX_COMPANY_LOGO_SVG}</span>`;
}

function rhiUxDomainShell({ product = "Home Intelligence", domain = "", modules = [], activeModule = "", activeItem = "", compact = false, brandHtml = rhiUxCompanyBrand() } = {}) {
  const selected = modules.find(row => String(row.id || "") === String(activeModule || "")) || modules[0] || { items:[] };
  const moduleButtons = modules.map(row => {
    const active = String(row.id || "") === String(selected.id || "");
    return `<button type="button" class="rhiUxModuleTab${active ? " active" : ""}" data-rhi-module="${rhiUxEscape(row.id || "")}"${row.target ? ` data-nav="${rhiUxEscape(row.target)}"` : ""}><span>${rhiUxEscape(row.label || row.id || "")}</span></button>`;
  }).join("");
  const itemButtons = (selected.items || []).map(row => {
    const active = String(row.id || "") === String(activeItem || "");
    return `<button type="button" class="rhiUxDomainTab${active ? " active" : ""}" data-rhi-item="${rhiUxEscape(row.id || "")}"${row.target ? ` data-nav="${rhiUxEscape(row.target)}"` : ""}><span>${rhiUxEscape(row.label || row.id || "")}</span></button>`;
  }).join("");
  if (compact) return `<header class="rhiUxCompactDomainShell"><div class="rhiUxCompactIdentity"><strong>${rhiUxEscape(domain)}</strong></div><nav class="rhiUxCompactDomainTabs" aria-label="${rhiUxEscape(domain)}">${itemButtons}</nav>${brandHtml ? `<div class="rhiUxCompanyBrand">${brandHtml}</div>` : ""}</header>`;
  return `<header class="rhiUxDomainShell"><div class="rhiUxProductArea"><div class="rhiUxDomainShellTop"><div class="rhiUxDomainIdentity"><span>${rhiUxEscape(product)}</span><strong>${rhiUxEscape(domain)}</strong></div><nav class="rhiUxModuleTabs" aria-label="Modules">${moduleButtons}</nav></div><div class="rhiUxDomainShellBottom"><nav class="rhiUxDomainTabs" aria-label="${rhiUxEscape(selected.label || domain || "Domain")} navigation">${itemButtons}</nav></div></div>${brandHtml ? `<div class="rhiUxCompanyBrand">${brandHtml}</div>` : ""}</header>`;
}


function rhiUxQuickActionBar({ label = "Quick actions", actions = [] } = {}) {
  const visibleActions = actions.filter(action => action?.visible !== false);
  if (!visibleActions.length) return "";
  return `<section class="rhiUxQuickActionBar" aria-label="${rhiUxEscape(label)}"><small>${rhiUxEscape(label)}</small><div class="rhiUxQuickActions">${visibleActions.map((action,index) => {
    const disabled = action.enabled === false || action.disabled === true;
    const reason = String(action.reason || "");
    return `<button type="button" class="rhiUxQuickAction${action.primary || index === 0 ? " primary" : ""}"${action.target ? ` data-nav="${rhiUxEscape(action.target)}"` : ""}${disabled ? " disabled" : ""}${reason ? ` title="${rhiUxEscape(reason)}"` : ""}>${action.icon ? `<ha-icon icon="${rhiUxEscape(action.icon)}"></ha-icon>` : ""}<span>${rhiUxEscape(action.label || "Open")}</span></button>`;
  }).join("")}</div></section>`;
}

function rhiUxContextBar({ label = "View", controls = [], controlsId = "" } = {}) {
  if (!Array.isArray(controls) || controls.length === 0) return "";
  const labelled = label ? `<small>${rhiUxEscape(label)}</small>` : "";
  const body = controls.filter(control => control?.visible !== false).map((control,index) => {
    const attrs = [];
    if (control.value !== undefined) attrs.push(`data-value="${rhiUxEscape(control.value)}"`);
    if (control.target) attrs.push(`data-nav="${rhiUxEscape(control.target)}"`);
    if (control.pressed !== undefined) attrs.push(`aria-pressed="${control.pressed ? "true" : "false"}"`);
    if (control.enabled === false || control.disabled) attrs.push("disabled");
    if (control.reason) attrs.push(`title="${rhiUxEscape(control.reason)}"`);
    const cls = `rhiUxContextControl${control.active || control.pressed ? " active" : ""}`;
    return `<button type="button" class="${cls}" ${attrs.join(" ")}>${rhiUxEscape(control.label || control.value || `Option ${index+1}`)}</button>`;
  }).join("");
  const idAttr = controlsId ? ` aria-controls="${rhiUxEscape(controlsId)}"` : "";
  return `<section class="rhiUxContextBar" aria-label="${rhiUxEscape(label || "View controls")}"${idAttr}>${labelled}<div class="rhiUxContextControls">${body}</div></section>`;
}


function rhiUxPageTemplate({ hero = "", status = "", actions = "", context = "", content = "", className = "" } = {}) {
  return `<main class="rhiUxPage rhiUxPageStack ${rhiUxEscape(className)}">${hero}${status}${actions}${context}<section class="rhiUxPageContent">${content}</section></main>`;
}


/* Shared presentation only. Domain adapters supply the factual values and safe actions. */
function rhiUxCompactAssetRow({
  name = "", visualHtml = "", context = "", power = "—", state = "",
  relationshipLabel = "", relationshipTarget = "", disclosureHtml = ""
} = {}) {
  const link = relationshipLabel && relationshipTarget
    ? `<button type="button" class="rhiUxAssetRelationshipLink" data-nav="${rhiUxEscape(relationshipTarget)}">${rhiUxEscape(relationshipLabel)}</button>`
    : (relationshipLabel ? `<span>${rhiUxEscape(relationshipLabel)}</span>` : "");
  return `<div class="rhiUxAssetRow">
    <div class="rhiUxAssetImage">${visualHtml}</div>
    <div class="rhiUxAssetRowIdentity"><strong class="rhiUxAssetName">${rhiUxEscape(name)}</strong>${context ? `<span class="rhiUxAssetContext">${rhiUxEscape(context)}</span>` : ""}${link ? `<div class="rhiUxAssetRowRelationship">${link}</div>` : ""}</div>
    <div class="rhiUxAssetLive"><strong class="rhiUxAssetPower">${rhiUxEscape(rhiUxDisplay(power))}</strong>${state ? `<span class="rhiUxAssetState">${rhiUxEscape(state)}</span>` : ""}</div>
    ${disclosureHtml ? `<div class="rhiUxAssetExpand">${disclosureHtml}</div>` : ""}
  </div>`;
}

function rhiUxAssetCardShell({ identity = "", facts = "", relationships = "", actions = "", details = "", feedback = "", className = "" } = {}) {
  const cls = ["rhiUxAssetCardShell", String(className || "").trim()].filter(Boolean).join(" ");
  const body = [
    identity ? `<div class="rhiUxAssetCardIdentity">${identity}</div>` : "",
    facts ? `<div class="rhiUxAssetCardFacts">${facts}</div>` : "",
    relationships ? `<div class="rhiUxAssetCardRelationships">${relationships}</div>` : "",
    actions ? `<div class="rhiUxAssetCardActions">${actions}</div>` : "",
    details ? `<div class="rhiUxAssetCardDetails">${details}</div>` : "",
    feedback ? `<div class="rhiUxAssetCardFeedback">${feedback}</div>` : ""
  ].join("");
  return `<article class="${rhiUxEscape(cls)}">${body}</article>`;
}

function rhiUxAssetIdentity({ eyebrow = "", title = "", subtitle = "", visual = "" } = {}) {
  return `<header class="rhiUxAssetIdentity">${visual ? `<div class="rhiUxAssetVisual">${visual}</div>` : ""}<div class="rhiUxAssetIdentityCopy">${eyebrow ? `<small>${rhiUxEscape(eyebrow)}</small>` : ""}<h2>${rhiUxEscape(title)}</h2>${subtitle ? `<p>${rhiUxEscape(subtitle)}</p>` : ""}</div></header>`;
}

function rhiUxAssetFactGrid(items = []) {
  return `<div class="rhiUxAssetFactGrid">${items.map(item => `<div class="rhiUxAssetFact"><small>${rhiUxEscape(item?.label || "")}</small><b>${rhiUxEscape(rhiUxDisplay(item?.value))}</b>${item?.detail ? `<span>${rhiUxEscape(item.detail)}</span>` : ""}</div>`).join("")}</div>`;
}

function rhiUxAssetRelationship({ label = "", value = "", detail = "", target = "" } = {}) {
  return `<div class="rhiUxAssetRelationship"><div><small>${rhiUxEscape(label)}</small><b>${rhiUxEscape(rhiUxDisplay(value))}</b>${detail ? `<span>${rhiUxEscape(detail)}</span>` : ""}</div>${target ? `<button type="button" data-nav="${rhiUxEscape(target)}">Open</button>` : ""}</div>`;
}

function rhiUxDomainIcon(domain = "") {
  return ({security:"mdi:shield-home-outline",comfort:"mdi:sofa-outline",climate:"mdi:thermometer",energy:"mdi:lightning-bolt-outline",mobility:"mdi:car-outline",wellness:"mdi:waves",multimedia:"mdi:television",appliances:"mdi:washing-machine",infrastructure:"mdi:lan",home:"mdi:home-outline"})[String(domain)] || "mdi:shape-outline";
}

function rhiUxAssetDisclosure({ title = "Details", summary = "", content = "", open = false, icon = "", subtitle = "", value = "", severity = "" } = {}) {
  if (icon) return `<details class="rhiUxAssetDisclosure rhiUxDomainDisclosure"${open ? " open" : ""}><summary><ha-icon icon="${rhiUxEscape(icon)}"></ha-icon><span class="rhiUxDomainDisclosureIdentity"><strong>${rhiUxEscape(title)}</strong>${subtitle ? `<small>${rhiUxEscape(subtitle)}</small>` : ""}</span>${value !== "" ? `<span class="rhiUxDomainDisclosureValue" data-severity="${rhiUxEscape(severity)}">${rhiUxEscape(value)}</span>` : ""}<ha-icon class="rhiUxDomainDisclosureChevron" icon="mdi:chevron-right"></ha-icon></summary><div>${content}</div></details>`;
  const detail = summary === undefined || summary === null || summary === "" ? "" : ` · ${rhiUxEscape(summary)}`;
  return `<details class="rhiUxAssetDisclosure"${open ? " open" : ""}><summary>${rhiUxEscape(title)}${detail}</summary><div>${content}</div></details>`;
}

function rhiUxWriteFeedback({ state = "idle", message = "" } = {}) {
  if (!message) return "";
  return `<div class="rhiUxWriteFeedback" data-state="${rhiUxEscape(state)}" role="status">${rhiUxEscape(message)}</div>`;
}




const RHI_UX_NAVIGATION_STORAGE_KEY = "rhi.navigation.registry.v1";

function rhiUxReadNavigationRegistry(storage = globalThis?.localStorage) {
  try {
    const raw = storage?.getItem?.(RHI_UX_NAVIGATION_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch (_) {
    return {};
  }
}

function rhiUxRegisterDomainNavigation({ domain = "", assetDetailTemplate = "" } = {}, storage = globalThis?.localStorage) {
  const key = String(domain || "").trim();
  const template = String(assetDetailTemplate || "").trim();
  if (!/^[a-z0-9][a-z0-9_-]*$/.test(key)) return false;
  if (!template || !template.includes("{asset_id}")) return false;
  if (/^https?:\/\//i.test(template)) return false;
  try {
    const registry = rhiUxReadNavigationRegistry(storage);
    registry[key] = { asset_detail_template:template };
    storage?.setItem?.(RHI_UX_NAVIGATION_STORAGE_KEY, JSON.stringify(registry));
    return true;
  } catch (_) {
    return false;
  }
}

function rhiUxResolveDomainAssetNavigation(domain = "", assetId = "", storage = globalThis?.localStorage) {
  const key = String(domain || "").trim();
  const id = String(assetId || "").trim();
  if (!key || !id) return "";
  const row = rhiUxReadNavigationRegistry(storage)[key];
  const template = String(row?.asset_detail_template || "");
  if (!template.includes("{asset_id}")) return "";
  return template.replaceAll("{asset_id}", encodeURIComponent(id));
}


function rhiUxVisualPickerStyles() {
  return `
.rhiUxVisualPickerBackdrop{position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,.44);display:grid;place-items:center;padding:20px}
.rhiUxVisualPickerPanel{width:min(920px,94vw);max-height:min(82vh,760px);overflow:hidden;background:#fff;border:1px solid var(--rhi-color-line,#e5ebf3);border-radius:20px;box-shadow:0 30px 80px rgba(15,23,42,.24);padding:16px;box-sizing:border-box;display:grid;grid-template-rows:auto auto minmax(0,1fr) auto auto;gap:10px}
.rhiUxVisualPickerHead{display:flex;align-items:flex-start;justify-content:space-between;gap:18px;min-height:0}
.rhiUxVisualPickerHead small{font-size:var(--rhi-font-label);font-weight:800;letter-spacing:.12em;color:#64748b}.rhiUxVisualPickerHead h3{margin:2px 0 0;font-size:20px}.rhiUxVisualPickerHead p{margin:3px 0 0;font-size:11px;color:#64748b}
.rhiUxVisualPickerFilters{display:flex;gap:6px;flex-wrap:wrap;margin:0;min-height:0}
.rhiUxVisualPickerFilters button{border:1px solid #dbe3ee;background:#fff;border-radius:999px;padding:5px 10px;font-size:11px;font-weight:700;cursor:pointer}.rhiUxVisualPickerFilters button.selected{border-color:#93c5fd;background:#eff6ff;color:#1d4ed8}
.rhiUxVisualChoiceGrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-auto-rows:142px;gap:8px;margin:0;overflow-y:auto;overscroll-behavior:contain;padding:2px 3px 4px 1px;align-content:start}
.rhiUxVisualChoice{height:142px;min-height:142px;max-height:142px;display:grid;grid-template-rows:86px minmax(0,1fr);gap:6px;align-items:stretch;text-align:left;border:1px solid #e2e8f0;background:#fff;border-radius:12px;padding:8px;cursor:pointer;overflow:hidden}.rhiUxVisualChoice:hover{border-color:#93c5fd;background:#f8fbff}.rhiUxVisualChoice.selected{border-color:#2563eb;box-shadow:0 0 0 2px rgba(37,99,235,.12);background:#f8fbff}
.rhiUxVisualChoiceImage{width:100%;height:86px;min-width:0;min-height:86px;max-width:none;max-height:86px;display:grid;place-items:center;overflow:hidden}.rhiUxVisualChoiceImage img{display:block;width:100%;height:100%;min-width:0;min-height:0;max-width:100%;max-height:100%;object-fit:contain;object-position:center}
.rhiUxVisualChoiceCopy{min-width:0;align-self:end}.rhiUxVisualChoiceCopy small,.rhiUxVisualChoiceCopy b,.rhiUxVisualChoiceCopy em{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.rhiUxVisualChoiceCopy small{font-size:var(--rhi-font-label);color:#64748b;text-transform:uppercase}.rhiUxVisualChoiceCopy b{font-size:12px;margin-top:1px}.rhiUxVisualChoiceCopy em{font-size:var(--rhi-font-small);color:#64748b;font-style:normal;margin-top:1px}
.rhiUxVisualPickerRefine{display:grid;grid-template-columns:repeat(4,minmax(120px,1fr));gap:8px;margin:0}.rhiUxVisualPickerRefine label span{display:block;font-size:var(--rhi-font-label);color:#64748b;margin-bottom:3px}.rhiUxVisualPickerRefine select{width:100%;height:34px;border:1px solid #dbe3ee;border-radius:8px;background:#fff;padding:0 8px}
.rhiUxVisualPickerFooter{display:flex;align-items:center;gap:8px;margin:0;padding-top:9px;border-top:1px solid #edf1f6}.rhiUxVisualPickerSpacer{flex:1}.rhiUxVisualPickerFooter button{height:34px;border:1px solid #dbe3ee;border-radius:9px;background:#fff;padding:0 12px;font-size:var(--rhi-font-small);font-weight:700}.rhiUxVisualPickerFooter button.primary{background:#0b65ea;color:#fff;border-color:#0b65ea}.rhiUxVisualPickerFooter button:disabled{opacity:.45}
@media(max-width:900px){.rhiUxVisualChoiceGrid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:560px){.rhiUxVisualPickerBackdrop{padding:8px}.rhiUxVisualPickerPanel{width:96vw;max-height:88vh;padding:12px}.rhiUxVisualChoiceGrid{grid-template-columns:1fr;grid-auto-rows:116px}.rhiUxVisualChoice{height:116px;min-height:116px;max-height:116px;grid-template-columns:94px minmax(0,1fr);grid-template-rows:1fr}.rhiUxVisualChoiceImage{width:94px;height:86px;min-width:94px;max-width:94px}.rhiUxVisualChoiceCopy{align-self:center}.rhiUxVisualPickerRefine{grid-template-columns:1fr 1fr}.rhiUxVisualPickerFooter{flex-wrap:wrap}}
`;
}

function rhiUxVisualPickerShell({
  eyebrow = "Appearance",
  title = "Choose appearance",
  description = "",
  filtersHtml = "",
  choicesHtml = "",
  refineHtml = "",
  selectedHtml = "",
  resetHtml = "",
  cancelHtml = "",
  saveHtml = "",
  modal = false,
  closeHtml = ""
} = {}) {
  const panel = `<section class="rhiUxVisualPickerPanel" role="${modal ? "dialog" : "region"}"${modal ? ' aria-modal="true"' : ""}>
    <header class="rhiUxVisualPickerHead"><div><small>${rhiUxEscape(eyebrow)}</small><h3>${rhiUxEscape(title)}</h3>${description ? `<p>${rhiUxEscape(description)}</p>` : ""}</div>${closeHtml}</header>
    ${filtersHtml ? `<div class="rhiUxVisualPickerFilters">${filtersHtml}</div>` : ""}
    <div class="rhiUxVisualChoiceGrid">${choicesHtml}</div>
    ${refineHtml ? `<div class="rhiUxVisualPickerRefine">${refineHtml}</div>` : ""}
    <footer class="rhiUxVisualPickerFooter">${resetHtml}<span class="rhiUxVisualPickerSpacer"></span>${selectedHtml}${cancelHtml}${saveHtml}</footer>
  </section>`;
  return modal ? `<div class="rhiUxVisualPickerBackdrop">${panel}</div>` : panel;
}


function rhiUxVisualFilterButtons({ values = [], active = "all", allLabel = "All", attribute = "data-rhi-visual-filter" } = {}) {
  const rows = [{ value:"all", label:allLabel }, ...values.map(value => typeof value === "object" ? value : { value, label:value })];
  return rows.map(row => { const value=String(row?.value ?? ""); const label=String(row?.label ?? value); const selected=value===String(active ?? "all"); return `<button type="button" class="${selected ? "selected" : ""}" ${rhiUxEscape(attribute)}="${rhiUxEscape(value)}" aria-pressed="${selected ? "true" : "false"}">${rhiUxEscape(label)}</button>`; }).join("");
}
function rhiUxVisualChoice({ id = "", image = "", imageAlt = "", eyebrow = "", label = "", detail = "", selected = false, imageStyle = "", attributes = {} } = {}) {
  const attrs=Object.entries(attributes || {}).filter(([key])=>/^data-[a-z0-9_-]+$/i.test(String(key))).map(([key,value])=>`${rhiUxEscape(key)}="${rhiUxEscape(value)}"`).join(" "); const style=imageStyle ? ` style="${rhiUxEscape(imageStyle)}"` : "";
  return `<button type="button" class="rhiUxVisualChoice${selected ? " selected" : ""}" data-rhi-visual-choice="${rhiUxEscape(id)}" ${attrs} aria-pressed="${selected ? "true" : "false"}><span class="rhiUxVisualChoiceImage">${image ? `<img src="${rhiUxEscape(image)}" alt="${rhiUxEscape(imageAlt)}"${style}>` : ""}</span><span class="rhiUxVisualChoiceCopy">${eyebrow ? `<small>${rhiUxEscape(eyebrow)}</small>` : ""}<b>${rhiUxEscape(label)}</b>${detail ? `<em>${rhiUxEscape(detail)}</em>` : ""}</span></button>`;
}
function rhiUxVisualSelect({ label = "", value = "", options = [], placeholder = "", disabled = false, attribute = "data-rhi-visual-select" } = {}) {
  const current=String(value ?? ""); const first=placeholder ? `<option value="" ${current ? "" : "selected"} disabled>${rhiUxEscape(placeholder)}</option>` : ""; const rows=options.map(row=>typeof row==="object" ? row : {value:row,label:row}).map(row=>`<option value="${rhiUxEscape(row.value)}" ${String(row.value)===current ? "selected" : ""}>${rhiUxEscape(row.label ?? row.value)}</option>`).join(""); return `<label><span>${rhiUxEscape(label)}</span><select ${rhiUxEscape(attribute)}="1" ${disabled ? "disabled" : ""}>${first}${rows}</select></label>`;
}

const FX_MODULE_VERSION="1.8.69";
/* Robotix Foundation engineering card.
 * Presentation only: no discovery, configuration writes or device commands.
 * Canonical RHI UX Core supplies the shell, Hero and shared visual grammar.
 */
const FX_TABS = ["overview", "configuration", "diagnostics"];
const FX_KINDS = ["", "integration_entry", "device", "entity", "framework_capability", "service_surface", "area", "floor", "label"];
const FX_WORDS = {
  nl: {
    overview:"Overzicht", modules:"Modules", sources:"Bronnen", configuration:"Configuratie", diagnostics:"Diagnostiek",
    eyebrow:"FOUNDATION · ENGINEERING", refresh:"Vernieuwen", settings:"HA-instellingen", none:"Geen gegevens beschikbaar",
    overviewTitle:"Technische basis van de woning", overviewSub:"Wat is bekend, en wat vraagt engineeringaandacht?",
    modulesTitle:"Module- en conceptoverzicht", modulesSub:"Gepubliceerde concepten, eigenaars en actuele brondekking",
    sourcesTitle:"Echte Home Assistant-bronnen", sourcesSub:"Integraties, apparaten, entities en geregistreerde frameworkresources",
    configurationTitle:"Begeleide configuratie", configurationSub:"Eén bestaande Foundation-selectie en geautoriseerde HA-opslag",
    diagnosticsTitle:"Bronketen en probleemonderzoek", diagnosticsSub:"Publicatie, gekozen bron, handoff en technische aandachtspunten",
    scanMissing:"Site Discovery nog niet uitgevoerd", scanHint:"Open Robotix Foundation → Configureren → Site Discovery in HA-instellingen. De scan wordt alleen uitgevoerd na expliciete bevestiging.",
    scanState:"Site Discovery", scanned:"Vastgelegd", scanStart:"Nieuwe scan starten", scanConfirm:"Bevestig Site Discovery", scanCancel:"Annuleer", scanConsent:"Deze expliciete scan leest de huidige Home Assistant-inventaris en bewaart alleen een tijdelijk, privé technisch overzicht in Foundation. Er worden geen mappings gewijzigd of hardwarecommando’s uitgevoerd.", scanRunning:"Bezig met vastleggen…", scanFailed:"Site Discovery mislukt; controleer de Foundation-diagnostiek.", foundation:"Foundation", status:"Status", countUnknown:"Onbekend",
    moduleCount:"Modules gepubliceerd", integrationCount:"Integraties bekend", attention:"Aandacht vereist",
    pending:"Nog niet geconfigureerd", unavailable:"Provider of bron ontbreekt", configured:"Bronkeuze bewaard · niet fysiek getest", needsReview:"Mapping controleren", available:"Beschikbaar",
    concept:"Concepten", integration:"Integraties", configuredCount:"Geconfigureerd", configuredSources:"Gekozen integraties",
    noModules:"Geen actuele domeinpublicaties. Installeer of herstel een producer; er wordt niets verzonnen.",
    sourceKind:"Brontype", all:"Alle brontypes", searchLabel:"Zoek bron of capability", searchAction:"Zoeken", clearSearch:"Wis filter", searchPlaceholder:"Naam, entity ID, device class, capability…", page:"Pagina", previous:"Vorige", next:"Volgende", total:"Resultaten",
    noScan:"De uitgebreide bronnenlijst is pas beschikbaar na expliciete Site Discovery.",
    scanErrors:"Bronfouten", sourceAvailable:"Beschikbare integraties uit huidige snapshot", noResults:"Geen bronregels voor deze selectie",
    fieldDomain:"HA-domein", fieldClass:"Device class", fieldState:"State class", fieldUnit:"Eenheid",
    fieldCandidate:"Kandidaat", fieldAvailability:"Beschikbaarheid", framework:"Frameworkresources",
    configStep1:"1. Kies domein en concept", configStep2:"2. Bekijk native bron (niet opgeslagen)",
    configStep3:"3. Controleer capabilities, conflicten en bestaande keuzes",
    configStep4:"4. Controleer en bewaar in de Foundation Options Flow",
    configNote:"Deze bronkeuze is alleen een voorbeeld en wordt hier niet opgeslagen. Open HA-instellingen, kies bij Robotix Foundation Configureren en selecteer dezelfde bron in de bestaande Options Flow. Alleen die native Save wijzigt de configuratie.",
    saveNote:"Bevestiging is geen fysieke readback; test de betrokken module na opslaan.",
    noIssues:"Geen problemen gerapporteerd in de huidige Foundation-trace. Dit bewijst geen fysieke werking.",
    traceNotReady:"Nog geen actuele Foundation-trace beschikbaar", flow:"Trace-status", issues:"Problemen",
    frameworkErrors:"Frameworkprovider-fouten", missingEvidence:"Geen bewijs, niet automatisch OK",
    details:"Technische details", capturedAt:"Scanmoment", noAdmin:"Alleen Home Assistant-beheerders hebben toegang tot dit engineeringoverzicht.",
    loadError:"De Foundation-gegevens zijn niet beschikbaar", cardLabel:"Robotix Foundation Engineering",
    readOnly:"Alleen lezen", selection:"Huidige keuze", firstAction:"Eerste actie"
  },
  en: {
    overview:"Overview", modules:"Modules", sources:"Sources", configuration:"Configuration", diagnostics:"Diagnostics",
    eyebrow:"FOUNDATION · ENGINEERING", refresh:"Refresh", settings:"HA settings", none:"No information available",
    overviewTitle:"Household technical foundation", overviewSub:"What is known and what needs engineering attention?",
    modulesTitle:"Modules and concepts", modulesSub:"Published concepts, owners and verified source coverage",
    sourcesTitle:"Real Home Assistant sources", sourcesSub:"Integrations, devices, entities and registered framework resources",
    configurationTitle:"Guided configuration", configurationSub:"One existing Foundation selection and authorized HA save",
    diagnosticsTitle:"Source chain and troubleshooting", diagnosticsSub:"Publication, selected source, handoff and technical attention",
    scanMissing:"Site Discovery has not run", scanHint:"Open Robotix Foundation → Configure → Site Discovery in HA settings. Capture requires explicit confirmation.",
    scanState:"Site Discovery", scanned:"Captured", scanStart:"Start new scan", scanConfirm:"Confirm Site Discovery", scanCancel:"Cancel", scanConsent:"This explicit scan reads the current Home Assistant inventory and keeps only a temporary, private technical snapshot in Foundation. It does not modify mappings or execute hardware commands.", scanRunning:"Capturing…", scanFailed:"Site Discovery failed; inspect Foundation diagnostics.", foundation:"Foundation", status:"Status", countUnknown:"Unknown",
    moduleCount:"Published modules", integrationCount:"Known integrations", attention:"Needs attention",
    pending:"Not configured", unavailable:"Provider or source missing", configured:"Source selection saved · not physically verified", needsReview:"Review source mapping", available:"Available",
    concept:"Concepts", integration:"Integrations", configuredCount:"Configured", configuredSources:"Selected integrations",
    noModules:"No current domain publications. Install or recover a producer; no values are invented.",
    sourceKind:"Source type", all:"All types", searchLabel:"Find source or capability", searchAction:"Search", clearSearch:"Clear filter", searchPlaceholder:"Name, entity ID, device class, capability…", page:"Page", previous:"Previous", next:"Next", total:"Results",
    noScan:"Detailed sources require an explicit Site Discovery capture.",
    scanErrors:"Source errors", sourceAvailable:"Available integrations in current snapshot", noResults:"No source rows for this selection",
    fieldDomain:"HA domain", fieldClass:"Device class", fieldState:"State class", fieldUnit:"Unit",
    fieldCandidate:"Candidate", fieldAvailability:"Availability", framework:"Framework resources",
    configStep1:"1. Choose domain and concept", configStep2:"2. Preview native source (not saved)",
    configStep3:"3. Review capabilities, conflicts and retained selections",
    configStep4:"4. Review and save in Foundation Options Flow",
    configNote:"This source choice is a preview only and is not saved here. Open HA settings, select Configure on Robotix Foundation and choose the source again in the existing Options Flow. Only its native Save changes configuration.",
    saveNote:"Saving is not physical readback; qualify the owning module afterwards.",
    noIssues:"No issues reported in the current Foundation trace. Physical operation is not proven.",
    traceNotReady:"No current Foundation trace available", flow:"Trace status", issues:"Issues",
    frameworkErrors:"Framework provider errors", missingEvidence:"Missing evidence is not OK",
    details:"Technical details", capturedAt:"Captured at", noAdmin:"Only Home Assistant administrators can access this engineering view.",
    loadError:"Foundation evidence unavailable", cardLabel:"Robotix Foundation Engineering",
    readOnly:"Read-only", selection:"Current selection", firstAction:"First action"
  },
  fr: {
    overview:"Vue d'ensemble", modules:"Modules", sources:"Sources", configuration:"Configuration", diagnostics:"Diagnostic",
    eyebrow:"FOUNDATION · INGÉNIERIE", refresh:"Actualiser", settings:"Paramètres HA", none:"Aucune information disponible",
    overviewTitle:"Base technique du logement", overviewSub:"Que sait-on et que faut-il examiner ?",
    modulesTitle:"Modules et concepts", modulesSub:"Concepts publiés, responsables et couverture des sources",
    sourcesTitle:"Sources Home Assistant réelles", sourcesSub:"Intégrations, appareils, entités et ressources des frameworks",
    configurationTitle:"Configuration guidée", configurationSub:"Une seule sélection Foundation et enregistrement HA autorisé",
    diagnosticsTitle:"Chaîne des sources et diagnostic", diagnosticsSub:"Publication, source choisie, transmission et anomalies",
    scanMissing:"Site Discovery non exécuté", scanHint:"Ouvrez Robotix Foundation → Configurer → Site Discovery dans HA. La capture nécessite une confirmation explicite.",
    scanState:"Site Discovery", scanned:"Capturé", scanStart:"Lancer une nouvelle analyse", scanConfirm:"Confirmer Site Discovery", scanCancel:"Annuler", scanConsent:"Cette analyse explicite lit l’inventaire Home Assistant et conserve uniquement une copie technique temporaire et privée dans Foundation. Aucun mappage ni commande physique n’est modifié.", scanRunning:"Capture en cours…", scanFailed:"Échec de Site Discovery ; vérifier le diagnostic Foundation.", foundation:"Foundation", status:"État", countUnknown:"Inconnu",
    moduleCount:"Modules publiés", integrationCount:"Intégrations connues", attention:"À examiner",
    pending:"Non configuré", unavailable:"Fournisseur ou source absent", configured:"Sélection enregistrée · non vérifiée physiquement", needsReview:"Vérifier le mappage", available:"Disponible",
    concept:"Concepts", integration:"Intégrations", configuredCount:"Configuré", configuredSources:"Intégrations sélectionnées",
    noModules:"Aucune publication actuelle. Installez ou rétablissez un producteur; rien n'est inventé.",
    sourceKind:"Type de source", all:"Tous les types", searchLabel:"Rechercher source ou capacité", searchAction:"Rechercher", clearSearch:"Effacer le filtre", searchPlaceholder:"Nom, ID d’entité, type, capacité…", page:"Page", previous:"Précédent", next:"Suivant", total:"Résultats",
    noScan:"Une capture explicite de Site Discovery est nécessaire pour les sources détaillées.",
    scanErrors:"Erreurs des sources", sourceAvailable:"Intégrations dans le snapshot actuel", noResults:"Aucune ligne pour cette sélection",
    fieldDomain:"Domaine HA", fieldClass:"Classe appareil", fieldState:"Classe état", fieldUnit:"Unité",
    fieldCandidate:"Candidat", fieldAvailability:"Disponibilité", framework:"Ressources de framework",
    configStep1:"1. Choisir domaine et concept", configStep2:"2. Aperçu de la source (non enregistré)",
    configStep3:"3. Vérifier capacités, conflits et sélections", configStep4:"4. Vérifier et enregistrer dans Foundation",
    configNote:"Ce choix de source est un aperçu uniquement, non enregistré ici. Ouvrez les paramètres HA, puis Configurer sur Robotix Foundation et sélectionnez à nouveau la source dans le parcours natif. Seul son enregistrement modifie la configuration.",
    saveNote:"L'enregistrement n'est pas une preuve du retour physique.",
    noIssues:"Aucun problème signalé dans la trace. Le fonctionnement physique n'est pas prouvé.",
    traceNotReady:"Trace Foundation non disponible", flow:"État de la trace", issues:"Problèmes",
    frameworkErrors:"Erreurs des fournisseurs", missingEvidence:"Absence de preuve ≠ OK",
    details:"Détails techniques", capturedAt:"Date de capture", noAdmin:"Réservé aux administrateurs Home Assistant.",
    loadError:"Données Foundation indisponibles", cardLabel:"Robotix Foundation Ingénierie",
    readOnly:"Lecture seule", selection:"Sélection actuelle", firstAction:"Première action"
  }
};

Object.assign(FX_WORDS.nl ,{overview:"Oversight",configuration:"Module Config",diagnostics:"Module Diagnostics",moduleSelect:"Module",selectHelp:"Selecties blijven lokaal tot Opslaan; de bestaande Foundation-configuratie is leidend.",sourceLabel:"Bron",mode:"Scope",specific:"Specifiek",matching:"All (bevestiging vereist)",save:"Opslaan",cancel:"Annuleren",export:"Export",moduleExport:"Module Export",scopeConfirm:"Ik bevestig de All-scope",notCaptured:"Site Discovery ontbreekt of is onvolledig",exportInfo:"Te vergelijken met bestaande module-YAML en moduleschema; geen automatische installatie.",saved:"Opgeslagen; geen fysieke readback",cannotSave:"Niet opgeslagen",sourceKindLabel:"Brontype",noSelection:"Geen bron geselecteerd"});
Object.assign(FX_WORDS.en ,{overview:"Oversight",configuration:"Module Config",diagnostics:"Module Diagnostics",moduleSelect:"Module",selectHelp:"Selections stay local until Save; existing Foundation configuration remains authoritative.",sourceLabel:"Source",mode:"Scope",specific:"Specific",matching:"All (confirmation required)",save:"Save",cancel:"Cancel",export:"Export",moduleExport:"Module Export",scopeConfirm:"I confirm the All scope",notCaptured:"Site Discovery missing or incomplete",exportInfo:"Compare with existing module YAML/schema; no automatic deployment.",saved:"Saved; no physical readback",cannotSave:"Not saved",sourceKindLabel:"Source kind",noSelection:"No source selected"});
Object.assign(FX_WORDS.fr ,{overview:"Vue d’ensemble",configuration:"Config module",diagnostics:"Diagnostic module",moduleSelect:"Module",selectHelp:"Sélections locales jusqu’à Enregistrer ; la configuration Foundation reste autoritaire.",sourceLabel:"Source",mode:"Portée",specific:"Spécifique",matching:"All (confirmation requise)",save:"Enregistrer",cancel:"Annuler",export:"Exporter",moduleExport:"Export module",scopeConfirm:"Je confirme la portée All",notCaptured:"Site Discovery absent ou incomplet",exportInfo:"Comparer au YAML/schéma existant; aucun déploiement automatique.",saved:"Enregistré ; aucun retour physique",cannotSave:"Non enregistré",sourceKindLabel:"Type de source",noSelection:"Aucune source sélectionnée"});

Object.assign(FX_WORDS.nl,{registries:"Registraties",uxRegistry:"Foundation UX",visualRegistry:"Visual Asset Registry",dbsRegistry:"Domain Build Specifications",frameworkRegistry:"Frameworkproviders",registrationUnknown:"Browserregistratie niet gevalideerd",enabledSetting:"UX-optie actief",goConfig:"Module Config openen"});
Object.assign(FX_WORDS.en,{registries:"Registrations",uxRegistry:"Foundation UX",visualRegistry:"Visual Asset Registry",dbsRegistry:"Domain Build Specifications",frameworkRegistry:"Framework providers",registrationUnknown:"Browser registration not verified",enabledSetting:"UX option enabled",goConfig:"Open Module Config"});
Object.assign(FX_WORDS.fr,{registries:"Registres",uxRegistry:"Foundation UX",visualRegistry:"Registre des ressources visuelles",dbsRegistry:"Domain Build Specifications",frameworkRegistry:"Fournisseurs de frameworks",registrationUnknown:"Enregistrement navigateur non vérifié",enabledSetting:"Option UX activée",goConfig:"Ouvrir Config module"});

Object.assign(FX_WORDS.en,{choiceSearch:"Search sources",choiceReadFailed:"Could not load choices; retry search",outsidePage:"Selected outside this page",selectionNeedsCheck:"Staged selection; verify at Save"});
Object.assign(FX_WORDS.nl,{choiceSearch:"Bronnen zoeken",choiceReadFailed:"Bronkeuzes niet geladen; zoek opnieuw",outsidePage:"Geselecteerd buiten deze pagina",selectionNeedsCheck:"Voorlopige selectie; controle bij opslaan"});
Object.assign(FX_WORDS.fr,{choiceSearch:"Rechercher les sources",choiceReadFailed:"Choix non chargés ; relancer la recherche",outsidePage:"Sélection hors de cette page",selectionNeedsCheck:"Sélection provisoire ; vérifier à l’enregistrement"});
Object.assign(FX_WORDS.en,{surfaceMissing:"Saved surface · descriptor no longer published",surfaceChanged:"Saved surface · descriptor changed; review in native Options",surfaceSaved:"Saved configuration instance",keepSurface:"Keep saved instance",removeSurface:"Remove entire saved instance"});
Object.assign(FX_WORDS.nl,{surfaceMissing:"Bewaarde configuratie · descriptor niet meer gepubliceerd",surfaceChanged:"Bewaarde configuratie · descriptor gewijzigd; controleer in native Opties",surfaceSaved:"Bewaarde configuratie-instantie",keepSurface:"Bewaarde instantie behouden",removeSurface:"Volledige bewaarde instantie verwijderen"});
Object.assign(FX_WORDS.fr,{surfaceMissing:"Configuration enregistrée · descripteur non publié",surfaceChanged:"Configuration enregistrée · descripteur modifié ; vérifier dans les options natives",surfaceSaved:"Instance de configuration enregistrée",keepSurface:"Conserver l’instance enregistrée",removeSurface:"Supprimer toute l’instance enregistrée"});
Object.assign(FX_WORDS.nl,{"overview":"Overzicht","configuration":"Moduleconfiguratie","diagnostics":"Modulediagnostiek","configuredCount":"bronkeuzes bewaard","savedChoices":"bronkeuzes bewaard","notVerified":"Nog niet technisch beoordeeld","notReady":"Nog niet als werkend bevestigd","attentionTitle":"Aandacht en acties","configAction":"Configureren","diagnoseAction":"Onderzoeken","showDetails":"Technische details","discoveryAction":"Inventaris vastleggen","discoveryUnknown":"De technische inventaris is niet vastgelegd. Bestaande apparaten kunnen wel selecteerbaar zijn.","scopeAll":"Alle passende apparaten (extra bevestiging)","scopeSpecific":"Specifieke apparaten","moduleContext":"Module","sourceTable":"Bron / apparaat / entiteit","selectionState":"Gekozen","noCandidates":"Geen geschikte apparaten in de huidige registratie","emptyEvidence":"Brongegevens nog niet beoordeeld","notFoundSource":"Bewaarde bron is momenteel niet beschikbaar","pendingChanges":"Wijzigingen nog niet opgeslagen","reviewChanges":"Wijzigingen controleren","discard":"Wijzigingen verwerpen","stay":"Blijven","switchWarning":"Je hebt niet-opgeslagen wijzigingen. Bewaar ze of verwerp ze voordat je een andere module opent.","saveReadback":"Technische bronselectie opgeslagen en opnieuw uitgelezen; fysieke werking niet bevestigd.","notSaved":"Opslagstatus niet bevestigd. Controleer de actuele keuze voordat je opnieuw opslaat.","noChange":"Geen configuratiewijziging nodig","selectedItems":"apparaten geselecteerd","directSource":"Directe entiteit","requiredOptional":"Gepubliceerde meetpunten","missingSelection":"Geen bron gekozen","nativeFallback":"Geavanceerde configuratie in Home Assistant","exportPartial":"Technisch bewijs exporteren (mogelijk onvolledig)","exportComplete":"Technisch bewijs exporteren","partialInfo":"Deze export is onvolledig en niet klaar als gevalideerde moduleconfiguratie.","traceClear":"Geen fouten in de Foundation-handoff; andere bewijsleemten blijven afzonderlijk zichtbaar.","statusSelected":"Keuze bewaard, niet geverifieerd","fieldIssue":"Meting niet beoordeeld","detailsStatus":"Brongegevens / diagnostische details","sourceUnavailable":"Geselecteerde bron niet gevonden bij huidige scan","expandConcept":"Toon bronkeuzes","oneCard":"Selecteer binnen deze kaart, controleer het verschil en sla één keer op.","summaryNoScan":"Inventaris niet vastgelegd","summaryPartial":"Inventaris gedeeltelijk","summaryComplete":"Technische inventaris vastgelegd"});
Object.assign(FX_WORDS.en,{"overview":"Overview","configuration":"Module Config","diagnostics":"Module Diagnostics","configuredCount":"source selections saved","savedChoices":"saved technical selections","notVerified":"Technical evidence not assessed","notReady":"Not confirmed working","attentionTitle":"Attention and actions","configAction":"Configure","diagnoseAction":"Investigate","showDetails":"Technical details","discoveryAction":"Capture inventory","discoveryUnknown":"The technical inventory has not been captured. Existing native devices may still be selectable.","scopeAll":"All matching devices (confirmation)","scopeSpecific":"Specific devices","moduleContext":"Module","sourceTable":"Source / device / entity","selectionState":"Selected","noCandidates":"No eligible devices in current registration","emptyEvidence":"Source evidence not assessed","notFoundSource":"Saved source currently unavailable","pendingChanges":"Unsaved changes","reviewChanges":"Review changes","discard":"Discard changes","stay":"Stay","switchWarning":"You have unsaved changes. Save or discard before changing module.","saveReadback":"Technical source selection saved and read back; physical operation not verified.","notSaved":"Save status not confirmed. Check the current selection before retrying.","noChange":"No configuration change required","selectedItems":"devices selected","directSource":"Direct entity","requiredOptional":"Published measurement inputs","missingSelection":"No source selected","nativeFallback":"Advanced configuration in Home Assistant","exportPartial":"Export technical evidence (may be incomplete)","exportComplete":"Export technical evidence","partialInfo":"This export is incomplete and is not a validated module configuration.","traceClear":"No Foundation handoff errors; other evidence gaps remain visible.","statusSelected":"Selection saved, not verified","fieldIssue":"Measurement not assessed","detailsStatus":"Source evidence / technical details","sourceUnavailable":"Selected source not found in current inventory","expandConcept":"Show source selections","oneCard":"Select inside this card, review the change, then save once.","summaryNoScan":"Inventory not captured","summaryPartial":"Inventory partial","summaryComplete":"Technical inventory captured"});
Object.assign(FX_WORDS.fr,{"overview":"Vue d’ensemble","configuration":"Configuration module","diagnostics":"Diagnostic module","configuredCount":"sélections de sources enregistrées","savedChoices":"choix techniques enregistrés","notVerified":"Preuve technique non évaluée","notReady":"Fonctionnement non confirmé","attentionTitle":"Attention et actions","configAction":"Configurer","diagnoseAction":"Examiner","showDetails":"Détails techniques","discoveryAction":"Capturer l’inventaire","discoveryUnknown":"L’inventaire technique n’a pas été capturé. Les appareils natifs peuvent être sélectionnables.","scopeAll":"Tous les appareils compatibles (confirmation)","scopeSpecific":"Appareils spécifiques","moduleContext":"Module","sourceTable":"Source / appareil / entité","selectionState":"Sélection","noCandidates":"Aucun appareil éligible","emptyEvidence":"Preuve non évaluée","notFoundSource":"Source enregistrée indisponible","pendingChanges":"Modifications non enregistrées","reviewChanges":"Examiner les modifications","discard":"Abandonner","stay":"Rester","switchWarning":"Modifications non enregistrées. Enregistrer ou abandonner avant de changer de module.","saveReadback":"Choix technique enregistré et relu ; fonctionnement physique non vérifié.","notSaved":"État de sauvegarde non confirmé. Vérifiez la sélection actuelle avant de réessayer.","noChange":"Aucun changement nécessaire","selectedItems":"appareils sélectionnés","directSource":"Entité directe","requiredOptional":"Mesures publiées","missingSelection":"Aucune source sélectionnée","nativeFallback":"Configuration avancée dans Home Assistant","exportPartial":"Exporter les preuves techniques (incomplet possible)","exportComplete":"Exporter les preuves techniques","partialInfo":"Cet export est incomplet et n’est pas une configuration validée.","traceClear":"Aucune erreur de transmission Foundation ; les autres lacunes restent visibles.","statusSelected":"Choix enregistré, non vérifié","fieldIssue":"Mesure non évaluée","detailsStatus":"Preuves / détails techniques","sourceUnavailable":"Source absente de l’inventaire","expandConcept":"Afficher les sources","oneCard":"Sélectionner dans cette carte, vérifier puis enregistrer.","summaryNoScan":"Inventaire non capturé","summaryPartial":"Inventaire partiel","summaryComplete":"Inventaire technique capturé"});

Object.assign(FX_WORDS.nl,{technicalInterface:"Technische interface beschikbaar; werking niet geverifieerd",unresolvedDevice:"apparaatverwijzingen ontbreken in de inventaris",sourceIssue:"Technische bronfout",siteScanReview:"Controleer inventarisrelaties",viewIssues:"Onderzoeken"});
Object.assign(FX_WORDS.en,{technicalInterface:"Technical interface available; operation not verified",unresolvedDevice:"device references are missing from the inventory",sourceIssue:"Technical source error",siteScanReview:"Review inventory references",viewIssues:"Investigate"});
Object.assign(FX_WORDS.fr,{technicalInterface:"Interface technique disponible; fonctionnement non vérifié",unresolvedDevice:"références d’appareils manquantes dans l’inventaire",sourceIssue:"Erreur de source technique",siteScanReview:"Examiner les références de l’inventaire",viewIssues:"Examiner"});
Object.assign(FX_WORDS.nl,{candidateBindings:"kandidaatkoppelingen",candidateMissing:"kandidaatbewijzen ontbreken",temporarilyUnavailable:"tijdelijk niet beschikbaar",technicalComplete:"Technische inputs volledig; werking niet geverifieerd",technicalIncomplete:"Technische inputs onvolledig"});
Object.assign(FX_WORDS.en,{candidateBindings:"candidate bindings",candidateMissing:"candidate evidence missing",temporarilyUnavailable:"temporarily unavailable",technicalComplete:"Technical inputs complete; operation not verified",technicalIncomplete:"Technical inputs incomplete"});
Object.assign(FX_WORDS.fr,{candidateBindings:"associations de candidats",candidateMissing:"preuves manquantes",temporarilyUnavailable:"temporairement indisponibles",technicalComplete:"Entrées techniques complètes; fonctionnement non vérifié",technicalIncomplete:"Entrées techniques incomplètes"});
Object.assign(FX_WORDS.nl,{"candidateInvalid":"ongeldige registry-koppelingen","candidateTruncated":"Kandidaatbewijs is afgekapt; dit overzicht is niet volledig","noDeviceScope":"Geen apart HA-apparaat: kies expliciet All en bevestig de integratiescope","nativeDisabled":"Native entiteit uitgeschakeld; controleer de HA-registratie","nativeMissing":"Geselecteerde entiteit ontbreekt in de actuele HA-registratie","nativeConflict":"Registry-identiteit verschilt; controleer de oorspronkelijke bron","nativeIdentityIncomplete":"Technische identiteit onvolledig","requiredInputMissing":"Vereist technisch meetpunt ontbreekt","candidateMissingIssue":"Gepubliceerde kandidaatkoppeling ontbreekt","cardinalityIssue":"Meerdere of onvoldoende technische kandidaten; controleer de selectie","captureMismatch":"Bewaarde bron niet bevestigd in de inventaris","providerIssue":"Technische provider niet beschikbaar","evidenceTimes":"Inventaris is een eerdere opname; huidige configuratie en native status zijn nog niet gecorreleerd","handoffRevisionIssue":"Bewaarde configuratie en huidige handoff hebben verschillende revisies"});
Object.assign(FX_WORDS.en,{"candidateInvalid":"invalid registry bindings","candidateTruncated":"Candidate evidence is truncated; this view is incomplete","noDeviceScope":"No separate HA device: explicitly select All and confirm integration scope","nativeDisabled":"Native entity disabled; check the HA registry","nativeMissing":"Selected entity missing from the current HA registry","nativeConflict":"Registry identity conflict; review the original source","nativeIdentityIncomplete":"Technical identity incomplete","requiredInputMissing":"Required technical input is missing","candidateMissingIssue":"Published candidate binding evidence is missing","cardinalityIssue":"Too many or too few candidates; review exact selection","captureMismatch":"Saved source not confirmed in site inventory","providerIssue":"Technical provider unavailable","evidenceTimes":"Inventory is an earlier capture; current configuration and native status have not been correlated","handoffRevisionIssue":"Saved configuration and current handoff have different revisions"});
Object.assign(FX_WORDS.fr,{"candidateInvalid":"associations de registre invalides","candidateTruncated":"Preuves de candidats tronquées ; vue incomplète","noDeviceScope":"Aucun appareil HA distinct : choisir explicitement All et confirmer la portée","nativeDisabled":"Entité native désactivée ; vérifier le registre HA","nativeMissing":"Entité sélectionnée absente du registre HA actuel","nativeConflict":"Identité de registre conflictuelle ; vérifier la source","nativeIdentityIncomplete":"Identité technique incomplète","requiredInputMissing":"Entrée technique obligatoire manquante","candidateMissingIssue":"Preuve de liaison candidate manquante","cardinalityIssue":"Nombre de candidats ambigu ; vérifier la sélection","captureMismatch":"Source enregistrée non confirmée dans l'inventaire","providerIssue":"Fournisseur technique indisponible","evidenceTimes":"L'inventaire est une capture antérieure ; configuration et état natif actuels non corrélés","handoffRevisionIssue":"Révisions différentes entre configuration et transmission"});
Object.assign(FX_WORDS.en,{publishedUnavailable:"Published source currently unavailable",loadingEvidence:"Loading module evidence",readTimeout:"Read took too long. Refresh to try again.",moduleReadFailed:"Module evidence unavailable",sourceNotEligible:"Source not currently eligible"});
Object.assign(FX_WORDS.nl,{publishedUnavailable:"Gepubliceerde bron momenteel niet beschikbaar",loadingEvidence:"Modulegegevens laden",readTimeout:"Lezen duurt te lang. Vernieuw om opnieuw te proberen.",moduleReadFailed:"Modulegegevens niet beschikbaar",sourceNotEligible:"Bron momenteel niet geschikt"});
Object.assign(FX_WORDS.fr,{publishedUnavailable:"Source publiée actuellement indisponible",loadingEvidence:"Chargement des preuves du module",readTimeout:"La lecture prend trop de temps. Actualisez pour réessayer.",moduleReadFailed:"Preuves du module indisponibles",sourceNotEligible:"Source actuellement non éligible"});
Object.assign(FX_WORDS.en,{requiredWithinInstance:"Required for this instance",alternativeWithinInstance:"Alternative input for this instance",optionalField:"Optional input",selectedFieldIncompatible:"Saved source does not match the captured field requirements"});
Object.assign(FX_WORDS.nl,{requiredWithinInstance:"Vereist binnen deze instantie",alternativeWithinInstance:"Alternatief meetpunt binnen deze instantie",optionalField:"Optioneel meetpunt",selectedFieldIncompatible:"Bewaarde bron voldoet niet aan de vastgelegde veldvereisten"});
Object.assign(FX_WORDS.fr,{requiredWithinInstance:"Obligatoire pour cette instance",alternativeWithinInstance:"Entrée alternative pour cette instance",optionalField:"Entrée facultative",selectedFieldIncompatible:"La source enregistrée ne correspond pas aux exigences du champ capturé"});
Object.assign(FX_WORDS.en,{scopedCaptureGap:"Capture incomplete for this module",serviceCatalog:"Service catalog"});
Object.assign(FX_WORDS.nl,{scopedCaptureGap:"Inventaris onvolledig voor deze module",serviceCatalog:"Servicecatalogus"});
Object.assign(FX_WORDS.fr,{scopedCaptureGap:"Capture incomplète pour ce module",serviceCatalog:"Catalogue des services"});
Object.assign(FX_WORDS.en,{candidateCaptured:"Compatible candidates captured",candidateNone:"No compatible candidate captured",candidateUnknown:"Candidate evidence not assessed",candidateNonEntity:"Native entity mapping not published",instanceMinimumMissing:"Saved instance does not satisfy its published minimum",instanceMinimumOK:"Saved minimum satisfied",instanceMinimumUnknown:"Instance minimum requires descriptor review",capturedMinimumOK:"Captured minimum supported",capturedMinimumMissing:"Captured sources do not satisfy the minimum",capturedMinimumUnknown:"Captured minimum not assessed",fieldIdentityIssue:"Saved field identity is incomplete or no longer supported",surfaceHandoffIssue:"Current handoff does not confirm the saved instance",fieldHandoffIssue:"Current handoff does not confirm the exact saved field"});
Object.assign(FX_WORDS.nl,{candidateCaptured:"Geschikte kandidaten vastgelegd",candidateNone:"Geen geschikte kandidaat vastgelegd",candidateUnknown:"Kandidatenbewijs niet beoordeeld",candidateNonEntity:"Geen native entiteitsmapping gepubliceerd",instanceMinimumMissing:"Bewaarde instantie voldoet niet aan het gepubliceerde minimum",instanceMinimumOK:"Bewaard minimum voldaan",instanceMinimumUnknown:"Minimum vereist controle van de descriptor",capturedMinimumOK:"Vastgelegde bronnen ondersteunen het minimum",capturedMinimumMissing:"Vastgelegde bronnen voldoen niet aan het minimum",capturedMinimumUnknown:"Vastgelegd minimum niet beoordeeld",fieldIdentityIssue:"Bewaarde veldidentiteit is onvolledig of niet meer ondersteund",surfaceHandoffIssue:"Huidige handoff bevestigt de bewaarde instantie niet",fieldHandoffIssue:"Huidige handoff bevestigt het exacte bewaarde veld niet"});
Object.assign(FX_WORDS.fr,{candidateCaptured:"Candidats compatibles capturés",candidateNone:"Aucun candidat compatible capturé",candidateUnknown:"Preuves des candidats non évaluées",candidateNonEntity:"Aucune association d’entité native publiée",instanceMinimumMissing:"L’instance enregistrée ne satisfait pas le minimum publié",instanceMinimumOK:"Minimum enregistré satisfait",instanceMinimumUnknown:"Minimum à revoir selon le descripteur",capturedMinimumOK:"Sources capturées compatibles avec le minimum",capturedMinimumMissing:"Les sources capturées ne satisfont pas le minimum",capturedMinimumUnknown:"Minimum capturé non évalué",fieldIdentityIssue:"Identité du champ enregistré incomplète ou non prise en charge",surfaceHandoffIssue:"La transmission actuelle ne confirme pas l’instance enregistrée",fieldHandoffIssue:"La transmission actuelle ne confirme pas le champ exact"});
Object.assign(FX_WORDS.en,{candidateObservationOnly:"Matching observation without registry identity",noMinimumPublished:"No minimum published"});
Object.assign(FX_WORDS.nl,{candidateObservationOnly:"Passende observatie zonder registry-identiteit",noMinimumPublished:"Geen minimum gepubliceerd"});
Object.assign(FX_WORDS.fr,{candidateObservationOnly:"Observation compatible sans identité de registre",noMinimumPublished:"Aucun minimum publié"});
Object.assign(FX_WORDS.en,{sourceHandoffIssue:"Current handoff does not confirm the selected source"});
Object.assign(FX_WORDS.nl,{sourceHandoffIssue:"Huidige handoff bevestigt de gekozen bron niet"});
Object.assign(FX_WORDS.fr,{sourceHandoffIssue:"La transmission actuelle ne confirme pas la source sélectionnée"});
const FX_CARD_STYLE = `
.fx-root{min-height:220px;background:var(--rhi-color-surface);border-radius:var(--rhi-radius-lg);color:var(--rhi-color-text)}
.fx-content{padding:var(--rhi-space-4);display:grid;gap:var(--rhi-space-4)}
.fx-row{display:flex;align-items:center;gap:var(--rhi-space-3);flex-wrap:wrap}
.fx-row>*{min-width:0}
.fx-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(235px,1fr));gap:var(--rhi-space-3)}
.fx-card{background:var(--rhi-color-surface);border:1px solid var(--rhi-color-line);border-radius:var(--rhi-radius-md);padding:var(--rhi-space-4);min-width:0}
.fx-card h3{font-size:var(--rhi-font-card);margin:0 0 var(--rhi-space-2)}
.fx-card p,.fx-card small{color:var(--rhi-color-muted)}
.fx-card p{margin:var(--rhi-space-2) 0}
.fx-card:focus-within{border-color:var(--rhi-color-primary)}
.fx-muted{color:var(--rhi-color-muted)}.fx-strong{font-weight:600}
.fx-list{display:grid;gap:var(--rhi-space-2)}
.fx-item{padding:var(--rhi-space-3);border:1px solid var(--rhi-color-line-soft);border-radius:var(--rhi-radius-sm);overflow-wrap:anywhere}
.fx-item details summary{cursor:pointer;font-weight:600;min-height:36px}
.fx-item details p{margin:6px 0}
.fx-action{display:inline-flex;align-items:center;text-decoration:none;border:1px solid var(--rhi-color-line);background:var(--rhi-color-surface);color:var(--rhi-color-primary);border-radius:var(--rhi-radius-sm);padding:9px 12px;min-height:38px;cursor:pointer;font:inherit}
.fx-action.primary{background:var(--rhi-color-primary);color:white;border-color:var(--rhi-color-primary)}
.fx-action:disabled{opacity:.5;cursor:default}
.fx-pill{font-size:11px;padding:4px 9px;border-radius:999px;background:var(--rhi-color-primary-soft);color:var(--rhi-color-primary)}
.fx-bad{color:var(--rhi-color-error);font-weight:600}.fx-warn{color:#956000;font-weight:600}
.fx-ok{color:#13672e;font-weight:600}.fx-code{font-family:var(--rhi-font-family-mono);font-size:11px;overflow-wrap:anywhere}
.fx-select{padding:9px 11px;min-height:38px;border:1px solid var(--rhi-color-line);background:var(--rhi-color-surface);border-radius:var(--rhi-radius-sm);color:inherit;max-width:100%}
.fx-module{border:1px solid var(--rhi-color-line);border-radius:var(--rhi-radius-md);background:var(--rhi-color-surface);min-width:0}
.fx-module>summary,.fx-concept>summary{cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 14px;min-height:42px;font-weight:600}
.fx-module>summary::marker,.fx-concept>summary::marker{color:var(--rhi-color-primary)}
.fx-concept{border-top:1px solid var(--rhi-color-line-soft)}
.fx-concept-body{padding:4px 12px 12px;display:grid;gap:10px}
.fx-table{width:100%;border-collapse:collapse;table-layout:fixed}
.fx-table td,.fx-table th{border-bottom:1px solid var(--rhi-color-line-soft);padding:8px 6px;text-align:left;vertical-align:middle;overflow-wrap:anywhere}
.fx-table th{font-weight:600;color:var(--rhi-color-muted);font-size:11px}
.fx-table td:first-child{width:58%}
.fx-table td:nth-child(2){width:25%}
.fx-table td:last-child{width:17%;text-align:center}
.fx-table th:last-child{text-align:center}
.fx-table label{display:flex;gap:6px;align-items:center;min-height:34px}
.fx-table input[type=checkbox]{width:19px;height:19px;flex:none;accent-color:var(--rhi-color-primary)}
.fx-subsource{padding-left:16px;color:var(--rhi-color-muted)}
.fx-subline{font-size:11px;color:var(--rhi-color-muted)}
.fx-context{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.fx-toolbar{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.fx-footer{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:12px 0 0;border-top:1px solid var(--rhi-color-line)}
.fx-scope{max-width:170px}
.fx-note{border-left:3px solid var(--rhi-color-attention);background:var(--rhi-color-surface-soft);padding:9px 11px;border-radius:var(--rhi-radius-sm)}
.fx-technical{margin-top:8px}
.fx-technical>summary{cursor:pointer;font-weight:600}
.fx-steps{counter-reset:fxstep}
.fx-steps li{list-style:none;margin:8px 0;padding:10px 13px;border-left:3px solid var(--rhi-color-primary-soft);background:var(--rhi-color-surface-soft)}
.fx-error{border-left:3px solid var(--rhi-color-error);padding:10px 12px;background:var(--rhi-color-surface-soft)}
@media(max-width:760px){.fx-content{padding:var(--rhi-space-2)}.fx-grid{grid-template-columns:1fr}.fx-card{padding:var(--rhi-space-3)}.fx-table td,.fx-table th{padding:8px 3px}.fx-subsource{padding-left:6px}.fx-table td:first-child{width:53%}.fx-table td:nth-child(2){width:31%}.fx-table td:last-child{width:16%}}
`;

class RhiFoundationEngineeringCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({mode:"open"});
    this._tab="overview"; this._kind=""; this._query=""; this._offset=0; this._limit=25;
    this._data=null; this._loading=false; this._error=""; this._hass=null;
    this._loaded=false; this._config={};this._identityEpoch=0;this._overviewRequest=0;this._moduleFlight=null;this._exporting=false;
    this._scanConfirm=false; this._scanning=false;
    this._selectedDomain="";this._selectedConcept="";this._selectedIntegration="";
    this._moduleData=null;this._moduleLoading=false;this._moduleRequest=0;this._moduleValues=null;this._moduleError=false;this._pending=new Map();this._confirmAll=false;
    this._choicePages=new Map();this._choiceQueries=new Map();
    this._saving=false;this._notice="";this._editRevision=null;this._expandedConcept="";this._pendingModuleSwitch="";this._review=false;this._savedConfirmed=false;
  }
  static getStubConfig(){return {type:"custom:rhi-foundation-engineering"};}
  getCardSize(){return 6;}
  setConfig(config){
    if(config?.type && config.type!=="custom:rhi-foundation-engineering")throw Error("Unsupported Foundation card type");
    this._config={...config};
    this._draw();
  }
  set hass(hass){
    const previous=this._hass?.locale?.language||this._hass?.language;
    const changed=!!this._hass&&(this._hass.user?.id!==hass?.user?.id||this._hass.user?.is_admin!==hass?.user?.is_admin);
    this._hass=hass;
    if(changed){
      ++this._identityEpoch;++this._overviewRequest;++this._moduleRequest;
      this._data=null;this._moduleData=null;this._moduleValues=null;this._moduleFlight=null;
      this._choicePages.clear();this._choiceQueries.clear();
      this._loading=false;this._loaded=false;this._moduleLoading=false;this._moduleError=false;
      this._saving=false;this._scanning=false;this._exporting=false;this._scanConfirm=false;
      this._pending.clear();this._editRevision=null;this._review=false;this._confirmAll=false;
      this._pendingModuleSwitch="";this._notice="";this._error="";this._selectedDomain="";this._selectedConcept="";this._tab="overview";this._query="";this._offset=0;
    }
    const current=hass?.locale?.language||hass?.language;
    if(!this._loaded&&!this._loading&&!this._error)this._fetch();
    else if(previous!==current)this._draw();
  }
  connectedCallback(){if(this._hass&&!this._loaded&&!this._loading&&!this._error)this._fetch();}
  _read(message){
    const pending=this._hass.callWS(message);
    if(typeof globalThis.setTimeout!=="function")return pending;
    let timer;
    return Promise.race([pending,new Promise((_,reject)=>{timer=globalThis.setTimeout(()=>reject(Error(this._t("readTimeout"))),30000);})]).finally(()=>globalThis.clearTimeout?.(timer));
  }
  _t(key){
    const lang=String(this._hass?.locale?.language||this._hass?.language||"en").split(/[-_]/)[0].toLowerCase();
    return (FX_WORDS[lang]||FX_WORDS.en)[key]||FX_WORDS.en[key]||key;
  }
  _esc(value){return rhiUxEscape(value);}
  _date(value){return rhiUxFormatDateTime(value,{locale:this._hass?.locale?.language||"en"});}

  _module(){
    const modules=this._data?.modules||[];
    return modules.find(m=>m.domain_id===this._selectedDomain)||modules[0]||null;
  }
  _fetchModule(values=false){
    const module=this._module();
    if(!module||!this._hass?.callWS||this._saving)return Promise.resolve();
    const epoch=this._identityEpoch,key=JSON.stringify([epoch,module.domain_id,values]);
    if(this._moduleFlight?.key===key)return this._moduleFlight.promise;
    const request=++this._moduleRequest;
    this._choicePages.clear();this._choiceQueries.clear();
    if(this._moduleError)this._notice="";
    this._moduleLoading=true;this._moduleError=false;this._moduleData=null;this._moduleValues=null;
    this._draw();
    const promise=(async()=>{
      try{
        const result=await this._read({type:"rhi_foundation/engineering",module_export:module.domain_id,module_values:values,module_choices:!values});
        if(result?.contract!=="RHI_FOUNDATION_MODULE_EVIDENCE_V1"||result.module_id!==module.domain_id)throw Error("Invalid module evidence");
        if(epoch===this._identityEpoch&&request===this._moduleRequest&&this._module()?.domain_id===result.module_id){
          this._moduleData=result;this._moduleValues=values;
        }
      }catch(e){
        if(epoch===this._identityEpoch&&request===this._moduleRequest){
          this._notice=e?.code==="unauthorized"?this._t("noAdmin"):String(e?.message||e);this._moduleError=true;
          if(e?.code==="unauthorized"){this._data=null;this._loaded=false;this._error=this._notice;this._pending.clear();this._editRevision=null;}
        }
      }finally{
        if(epoch===this._identityEpoch&&request===this._moduleRequest){
          this._moduleLoading=false;this._moduleFlight=null;this._draw();
        }
      }
    })();
    this._moduleFlight={key,promise};
    return promise;
  }
  _choiceKey(target){
    return JSON.stringify([target.concept_id,target.kind,target.source_id||"",target.surface_id||"",target.field_id||""]);
  }
  _choiceRow(target){
    const live=this._moduleData?.native_choices?.[target.concept_id];
    const initial=target.kind==="device"?live?.sources?.find(row=>row.source_id===target.source_id):
      live?.fields?.find(row=>row.surface_id===target.surface_id&&row.field_id===target.field_id);
    const page=this._choicePages.get(this._choiceKey(target));
    return page?.choice||initial;
  }
  _choiceLabel(row){
    return [row.display_name||row.id,row.area,row.source].filter(Boolean).join(" · ");
  }
  _choiceControls(target,row,disabled=false){
    const info=row?.pagination;
    if(!info||(!row.truncated&&!info.query&&info.offset===0&&info.filtered_count<=info.limit))return "";
    const key=this._choiceKey(target),page=this._choicePages.get(key);
    const loading=page?.loading===true,locked=disabled||loading||this._saving;
    const query=this._choiceQueries.get(key)??info.query;
    const count=info.filtered_count?Math.min(info.offset+1,info.filtered_count)+"–"+Math.min(info.offset+info.page_count,info.filtered_count):"0";
    return `<tr><td colspan="3"><form class="fx-toolbar" data-fx-choice="${this._esc(key)}">
      <input class="fx-select" type="search" data-fx-choice-query="${this._esc(key)}" maxlength="96"
        aria-label="${this._esc(this._t("choiceSearch"))}" placeholder="${this._esc(this._t("choiceSearch"))}"
        value="${this._esc(query)}" ${locked?"disabled":""}>
      <button class="fx-action" type="submit" ${locked?"disabled":""}>${this._esc(this._t("search"))}</button>
      <button class="fx-action" type="button" data-fx-choice-nav="prev" ${locked||!info.offset?"disabled":""}>${this._esc(this._t("prev"))}</button>
      <button class="fx-action" type="button" data-fx-choice-nav="next" ${locked||!info.has_more?"disabled":""}>${this._esc(this._t("next"))}</button>
      <span class="fx-muted" role="status">${this._esc(loading?this._t("loadingEvidence"):count+" / "+info.filtered_count)}</span>
      ${page?.error?`<span class="fx-warn" role="status">${this._esc(page.error)}</span>`:""}
      </form></td></tr>`;
  }
  _choiceTarget(key){
    const [concept_id,kind,source_id,surface_id,field_id]=JSON.parse(key);
    return kind==="device"?{concept_id,kind,source_id}:{concept_id,kind,surface_id,field_id};
  }
  async _fetchChoicePage(target,query,offset,limit=50){
    const module=this._module(),data=this._moduleData,base=this._choiceRow(target);
    if(this._saving||this._loading||this._moduleLoading||this._moduleValues!==false||!module||
       data?.module_id!==module.domain_id||!base||!Number.isInteger(data.configuration_revision))return;
    if(this._pending.size&&this._editRevision!==data.configuration_revision){
      this._notice=this._t("notSaved")+" stale_configuration_revision";this._draw();return;
    }
    const key=this._choiceKey(target),epoch=this._identityEpoch,request=this._moduleRequest;
    const concept=data.concepts.find(row=>row.concept_id===target.concept_id);
    const changeKey=target.kind==="device"?[target.concept_id,"integration",target.source_id].join("|"):
      [target.concept_id,"entity",target.surface_id+"."+target.field_id].join("|");
    const pending=this._pending.get(changeKey);
    const retained_ids=target.kind==="device"?(pending?.selected_device_ids||
      concept?.selected_integrations?.find(row=>row.integration_domain===target.source_id)?.device_selection?.selected_device_ids||[])
      :pending?.selected&&pending.source_registry_id?[pending.source_registry_id]:[];
    const page={loading:true,choice:base,error:""};
    this._choicePages.set(key,page);this._choiceQueries.set(key,query);this._draw();
    const active=()=>epoch===this._identityEpoch&&request===this._moduleRequest&&
      this._moduleData===data&&this._choicePages.get(key)===page;
    try{
      const response=await this._read({type:"rhi_foundation/engineering",choice_page:{
        module_id:module.domain_id,...target,expected_revision:data.configuration_revision,
        query,offset,limit,retained_ids:retained_ids.filter(id=>id!=="__all_matching__")
      }});
      if(!active())return;
      const choice=response?.choice,info=choice?.pagination;
      if(response?.contract!=="RHI_FOUNDATION_MODULE_CHOICE_PAGE_V1"||response.module_id!==module.domain_id||
        response.configuration_revision!==data.configuration_revision||response.concept_id!==target.concept_id||
        response.kind!==target.kind||!info||info.offset!==offset||info.query!==query.trim()||info.limit!==limit||
        (target.kind==="device"?choice.source_id!==target.source_id||!choice.eligible:
          choice.surface_id!==target.surface_id||choice.field_id!==target.field_id))
        throw Error("stale_choice_page");
      page.choice=choice;this._choiceQueries.set(key,info.query);
    }catch(error){
      if(!active())return;
      if(error?.code==="unauthorized"){
        ++this._identityEpoch;++this._moduleRequest;this._data=null;this._moduleData=null;this._loaded=false;
        this._choicePages.clear();this._choiceQueries.clear();this._pending.clear();this._editRevision=null;
        this._error=this._t("noAdmin");this._draw();return;
      }
      page.error=this._t("choiceReadFailed")+" "+String(error?.message||error);
    }finally{if(active()){page.loading=false;this._draw();}}
  }
  _download(name,data){
    const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});
    const url=URL.createObjectURL(blob),a=document.createElement("a");
    try{a.href=url;a.download=name;document.body.appendChild(a);a.click();}
    finally{a.remove();URL.revokeObjectURL(url);}
  }
  async _exportModule(){
    const module=this._module();
    if(!module||!this._hass?.callWS||this._exporting)return;
    const epoch=this._identityEpoch;this._exporting=true;this._draw();
    try{
      const data=await this._read({
        type:"rhi_foundation/engineering",module_export:module.domain_id,module_values:true,module_full_export:true
      });
      if(epoch!==this._identityEpoch)return;
      if(data?.contract!=="RHI_FOUNDATION_MODULE_EVIDENCE_V1"||data.module_id!==module.domain_id)throw Error("Module export rejected");
      this._download("foundation-"+module.domain_id+"-evidence.json",data);
      if(data.status!=="COMPLETE_TECHNICAL")this._notice=this._t("notCaptured");
    }catch(e){if(epoch===this._identityEpoch)this._notice=String(e?.message||e);}
    finally{if(epoch===this._identityEpoch){this._exporting=false;this._draw();}}
  }
  async _exportSite(){
    const info=this._data?.inventory||{};
    if(this._exporting)return;
    if(!["COMPLETE_TECHNICAL","PARTIAL_HOLD"].includes(info.status)||!info.snapshot_id){
      this._notice=this._t("notCaptured");this._draw();return;
    }
    const epoch=this._identityEpoch;this._exporting=true;this._draw();
    try{
      const rows=[];let offset=0;let first=null;
      do{
        const reply=await this._read({
          type:"call_service",domain:"rhi_foundation",service:"get_site_inventory",
          service_data:{refresh:false,snapshot_id:info.snapshot_id,offset,limit:200},
          return_response:true
        });
        if(epoch!==this._identityEpoch)return;
        const page=reply?.response||reply;
        if(!Array.isArray(page?.entries)||page.snapshot_id!==info.snapshot_id||
           page.offset!==offset||page.row_count!==info.row_count||
           (info.row_count>0&&!page.entries.length))
          throw Error("Incomplete site export");
        if(!first){first={...page};delete first.entries;delete first.next_offset;delete first.offset;delete first.limit;}
        rows.push(...page.entries);
        offset+=page.entries.length;
        if(page.next_offset!==(offset<info.row_count?offset:null))
          throw Error("Inconsistent site export pagination");
        if(rows.length>50000)throw Error("Inventory row limit");
      }while(offset<info.row_count);
      if(rows.length!==info.row_count)throw Error("Incomplete site export");
      this._download("foundation-site-inventory.json",{...first,rows});
    }catch(e){if(epoch===this._identityEpoch)this._notice=String(e?.message||e);}
    finally{if(epoch===this._identityEpoch){this._exporting=false;this._draw();}}
  }
  _changeKey(change){
    return [change.concept_id,change.source_kind,
      change.source_kind==="entity"?change.surface_id+"."+change.field_id:
        change.source_kind==="surface"?change.source_id+"."+change.instance_id:change.source_id].join("|");
  }
  _stage(change){
    if(this._saving||this._loading||this._moduleLoading||this._moduleData?.module_id!==this._module()?.domain_id||this._moduleValues!==false)return;
    if(!this._pending.size)this._editRevision=this._moduleData?.configuration_revision;
    if(!Number.isInteger(this._editRevision)||this._editRevision!==this._moduleData?.configuration_revision){
      this._notice=this._t("notSaved")+" stale_configuration_revision";this._draw();return;
    }
    const key=this._changeKey(change);
    const conflicting=[...this._pending.values()].some(other=>other.concept_id===change.concept_id&&(
      change.source_kind==="surface"&&other.source_kind==="entity"&&other.surface_id===change.source_id||
      change.source_kind==="entity"&&other.source_kind==="surface"&&other.source_id===change.surface_id));
    if(conflicting)return;
    this._pending.set(key,change);
    this._review=false;this._confirmAll=false;this._notice="";
    this._draw();
  }
  _readbackMatches(changes,data){
    if(!data||!Array.isArray(data.concepts))return false;
    return changes.every(change=>{
      const concept=data.concepts.find(c=>c.concept_id===change.concept_id);
      // An unpublished concept disappears when its last saved selection is
      // removed. This can only confirm a removal at an already verified revision.
      if(!concept)return change.selected===false;
      if(change.source_kind==="integration"){
        const saved=(concept.selected_integrations||[]).find(
          row=>row.integration_domain===change.source_id);
        if(!change.selected)return !saved;
        if(!saved)return false;
        const actualMode=saved.device_selection?.device_filter_mode;
        if(actualMode!==change.device_filter_mode)return false;
        if(actualMode==="all_matching")return true;
        if(actualMode!=="specific_devices")return false;
        const actual=saved.device_selection?.selected_device_ids||[];
        const requested=change.selected_device_ids||[];
        return actual.length===requested.length&&
          requested.every(id=>actual.includes(id));
      }
      if(change.source_kind==="surface"){
        return change.selected===false&&!(concept.selected_surfaces||[]).some(
          row=>row.surface_id===change.source_id&&row.instance_id===change.instance_id);
      }
      if(change.source_kind==="entity"){
        const saved=(concept.selected_surfaces||[]).find(
          row=>row.surface_id===change.surface_id&&row.instance_id==="singleton")?.fields?.find(
          row=>row.field_id===change.field_id)?.source_identity;
        return change.selected?(change.source_registry_id?saved?.entity_registry_id===change.source_registry_id:saved?.current_entity_id===change.source_id):!saved;
      }
      return false;
    });
  }
  async _saveModule(){
    const module=this._module();
    if(!module||!this._pending.size||this._saving||!this._review||this._loading||this._moduleLoading||this._moduleData?.module_id!==module.domain_id||this._moduleValues!==false)return;
    if(this._editRevision!==this._moduleData.configuration_revision){
      this._notice=this._t("notSaved")+" stale_configuration_revision";this._draw();return;
    }
    if([...this._pending.values()].some(change=>change.selected&&
      change.device_filter_mode==="all_matching")&&!this._confirmAll){
      this._notice=this._t("scopeConfirm");this._draw();return;
    }
    const changes=[...this._pending.values()];
    const originalRevision=this._editRevision,epoch=this._identityEpoch;
    this._saving=true;this._notice="";
    ++this._moduleRequest;this._moduleLoading=false;this._moduleFlight=null;
    this._choicePages.clear();this._choiceQueries.clear();
    this._draw();
    try{
      const response=await this._hass.callWS({type:"rhi_foundation/engineering",save_module:{
        module_id:module.domain_id,expected_revision:originalRevision,
        changes,confirm_all:this._confirmAll
      }});
      if(epoch!==this._identityEpoch)return;
      if(!response?.saved){
        if(response?.configuration_revision!==originalRevision)throw Error("stale_configuration_revision");
        this._pending.clear();this._editRevision=null;this._review=false;this._confirmAll=false;
        this._notice=this._t("noChange");return;
      }
      const view=await this._read({type:"rhi_foundation/engineering",kind:this._kind,
        offset:this._offset,limit:this._limit,query:this._query});
      if(epoch!==this._identityEpoch)return;
      if(view?.contract!=="RHI_FOUNDATION_ENGINEERING_VIEW_V1"||view.read_only!==true||
        view.configuration_revision!==response.configuration_revision||!Array.isArray(view.modules))
        throw Error("no_authoritative_readback");
      const remaining=view.modules.some(row=>row.domain_id===module.domain_id);
      let evidence=null;
      if(remaining){
        evidence=await this._read({type:"rhi_foundation/engineering",
          module_export:module.domain_id,module_choices:true});
        if(epoch!==this._identityEpoch)return;
        if(evidence?.contract!=="RHI_FOUNDATION_MODULE_EVIDENCE_V1"||
          evidence.configuration_revision!==response.configuration_revision||
          evidence.module_id!==module.domain_id||!this._readbackMatches(changes,evidence))
          throw Error("no_authoritative_readback");
        if(!evidence.concepts.some(row=>row.concept_id===this._selectedConcept))
          this._selectedConcept="";
      }else{
        // The authoritative full module list contains persisted intent even
        // without publications. Absence at this exact revision proves removal only.
        if(!changes.every(change=>change.selected===false))throw Error("no_authoritative_readback");
        this._selectedDomain="";this._selectedConcept="";this._tab="overview";
      }
      this._data=view;this._moduleData=evidence;this._moduleValues=evidence?false:null;this._moduleError=false;this._loaded=true;
      this._pending.clear();this._editRevision=null;this._confirmAll=false;
      this._review=false;this._pendingModuleSwitch="";
      this._notice=this._t("saveReadback");
    }catch(e){
      // The server may have committed before transport/readback failure.
      // Never claim failure or blindly retry; keep the staged intent visible.
      if(epoch!==this._identityEpoch)return;
      const reason=String(e?.message||e);
      this._notice=this._t("notSaved")+" "+
        (reason.includes("integration_scope_requires_explicit_confirmation")?
          this._t("noDeviceScope"):reason);
    }finally{if(epoch===this._identityEpoch){this._saving=false;this._draw();}}
  }
  _friendlyStatus(state){
    return {SELECTED_UNVERIFIED:this._t("configured"),
      SELECTED_REVIEW_REQUIRED:this._t("needsReview"),
      READY_TO_CONFIGURE:this._t("pending"),SOURCE_UNAVAILABLE:this._t("unavailable"),
      PROVIDER_UNAVAILABLE:this._t("unavailable")}[state]||state||this._t("countUnknown");
  }
  _statusClass(state){
    return ["SELECTED_UNVERIFIED","SELECTED_REVIEW_REQUIRED","READY_TO_CONFIGURE"].includes(state)
      ?"fx-warn":"fx-bad";
  }
  async _fetch(){
    if(!this._hass?.callWS||this._loading||this._saving)return;
    const epoch=this._identityEpoch,request=++this._overviewRequest;
    ++this._moduleRequest;this._moduleFlight=null;this._moduleLoading=false;this._moduleData=null;this._moduleValues=null;
    this._choicePages.clear();this._choiceQueries.clear();
    this._loading=true;this._error="";this._draw();
    try{
      const reply=await this._read({type:"rhi_foundation/engineering",kind:this._kind,offset:this._offset,limit:this._limit,query:this._query});
      if(epoch!==this._identityEpoch||request!==this._overviewRequest)return;
      if(reply?.contract!=="RHI_FOUNDATION_ENGINEERING_VIEW_V1"||reply?.read_only!==true)throw Error("Foundation engineering response contract mismatch");
      this._data=reply;this._loaded=true;this._loading=false;
      if(this._tab!=="overview"&&this._module())await this._fetchModule(this._tab==="diagnostics");
      else this._draw();
    }catch(e){
      if(epoch!==this._identityEpoch||request!==this._overviewRequest)return;
      this._error=String(e?.code==="unauthorized"?this._t("noAdmin"):e?.message||this._t("loadError"));
      this._data=null;this._moduleData=null;this._loaded=false;
      if(e?.code==="unauthorized"){this._pending.clear();this._editRevision=null;this._review=false;this._confirmAll=false;}
      this._loading=false;this._draw();
    }
  }
  async _captureSite(){
    // Reuse the existing administrator-only Foundation Site Inventory service.
    // Never capture on card load or as a background refresh. Explicit action only.
    if(!this._scanConfirm||this._scanning||!this._hass?.callWS)return;
    const epoch=this._identityEpoch;this._scanning=true;this._error="";this._draw();
    try{
      await this._hass.callWS({type:"call_service",domain:"rhi_foundation",
        service:"get_site_inventory",service_data:{refresh:true,offset:0,limit:1},
        return_response:true});
      if(epoch!==this._identityEpoch)return;
      this._scanConfirm=false;this._offset=0;this._loaded=false;
      await this._fetch();
    }catch(e){
      if(epoch===this._identityEpoch)this._error=this._t("scanFailed")+" "+String(e?.message||e?.code||"");
    }finally{if(epoch===this._identityEpoch){this._scanning=false;this._draw();}}
  }
  _scanAction(){
    if(this._scanConfirm)return `<div class="fx-card" role="group" aria-label="${this._esc(this._t("scanConfirm"))}">
      <h3>${this._esc(this._t("scanConfirm"))}</h3>
      <p>${this._esc(this._t("scanConsent"))}</p>
      <div class="fx-row">
        ${this._button(this._scanning?this._t("scanRunning"):this._t("scanConfirm"),"scan-apply",true,this._scanning)}
        ${this._button(this._t("scanCancel"),"scan-cancel",false,this._scanning)}
      </div></div>`;
    return this._button(this._t("scanStart"),"scan-start",true,this._scanning);
  }
  _settingsLink(primary=false){
    return '<a class="fx-action'+(primary?' primary':'')+'" href="/config/integrations/integration/rhi_foundation">'+this._esc(this._t("settings"))+'</a>';
  }
  _button(label,action,primary=false,disabled=false){
    return `<button type="button" class="fx-action${primary?" primary":""}" data-fx-action="${this._esc(action)}"${disabled?" disabled":""}>${this._esc(label)}</button>`;
  }
  _isModulePartial(data){
    return data?.status!=="COMPLETE_TECHNICAL"||
      data?.selected_input_handoff?.status==="PUBLISHED_PARTIAL"||
      data?.evidence_alignment?.status==="HANDOFF_REVISION_MISMATCH";
  }
  _problemGuidance(problem){
    const [code,detail]=String(problem).split(":");
    if(code==="candidate_registry_problem"){
      const key={
        ENTITY_DISABLED:"nativeDisabled",ENTITY_MISSING:"nativeMissing",
        REGISTRY_CONFLICT:"nativeConflict",IDENTITY_INCOMPLETE:"nativeIdentityIncomplete"
      }[detail]||"needsReview";
      return this._t(key);
    }
    const key={
      required_input_missing:"requiredInputMissing",
      candidate_evidence_missing:"candidateMissingIssue",
      cardinality_violation:"cardinalityIssue",
      selected_source_not_in_inventory:"captureMismatch",
      selected_resource_not_in_inventory:"captureMismatch",
      selected_entity_not_in_inventory:"captureMismatch",
      field_evidence_unavailable:"fieldIssue",
      selected_field_incompatible:"selectedFieldIncompatible",
      selected_field_missing:"captureMismatch",
      selected_field_identity_incomplete:"fieldIdentityIssue",
      selected_field_unsupported:"fieldIdentityIssue",
      selected_surface_minimum_missing:"instanceMinimumMissing",
      selected_source_handoff_review:"sourceHandoffIssue",
      selected_surface_handoff_missing:"surfaceHandoffIssue",
      selected_surface_handoff_ambiguous:"surfaceHandoffIssue",
      selected_surface_handoff_review:"surfaceHandoffIssue",
      selected_field_handoff_review:"fieldHandoffIssue",
      framework_provider_unavailable_or_invalid:"providerIssue",
      publisher_or_specification_unavailable:"providerIssue",
      configured_device_scope_missing_or_invalid:"nativeIdentityIncomplete"
    }[code]||"needsReview";
    return this._t(key);
  }
  _sourceIssueText(issue){
    if(issue?.reason_code==="unresolved_device_references"&&Number.isInteger(issue?.count))
      return String(issue.count)+" "+this._t("unresolvedDevice");
    return this._t("sourceIssue")+" · "+String(issue?.source||this._t("countUnknown"));
  }
  _overview(d){
    const inventory=d.inventory||{},modules=d.modules||[],reg=d.registries||{};
    const status=inventory.status==="NOT_CAPTURED"?this._t("summaryNoScan"):
      inventory.status==="COMPLETE_TECHNICAL"?this._t("summaryComplete"):
      this._t("summaryPartial");
    const selected=modules.reduce((n,m)=>n+(m.configured_concepts||0),0);
    return `<article class="fx-card">
      <div class="fx-context"><div><h3>${this._esc(this._t("attentionTitle"))}</h3>
        <span class="fx-muted">${this._esc(modules.length)} ${this._esc(this._t("moduleCount"))}
         · ${this._esc(selected)} ${this._esc(this._t("savedChoices"))}</span></div>
        <div class="fx-toolbar">${this._scanAction()}
          ${this._button(this._t("export"),"export-site",false,
            !["COMPLETE_TECHNICAL","PARTIAL_HOLD"].includes(inventory.status))}</div>
      </div>
      <p class="${inventory.status==="COMPLETE_TECHNICAL"?"fx-muted":"fx-warn"}">
        ${this._esc(status)}${inventory.captured_at?" · "+this._esc(this._date(inventory.captured_at)):""}
      </p>
      ${inventory.status==="NOT_CAPTURED"?`<p class="fx-muted">${this._esc(this._t("discoveryUnknown"))}</p>`:""}
      ${inventory.status==="PARTIAL_HOLD"?`<div class="fx-note"><strong>${this._esc(this._t("siteScanReview"))}</strong>
        ${(inventory.source_issues||[]).map(x=>`<p>${this._esc(this._sourceIssueText(x))}</p>`).join("")}
        <button class="fx-action" data-fx-action="go-diagnostics">${this._esc(this._t("viewIssues"))}</button></div>`:""}
    </article>
    ${this._modules(d)}
    <details class="fx-card fx-technical"><summary>${this._esc(this._t("showDetails"))}</summary>
      <p class="fx-muted">${this._esc(this._t("foundation"))}: ${this._esc(d.foundation_state?.state||this._t("countUnknown"))}
      · ${this._esc(this._t("integrationCount"))}: ${this._esc((d.integrations||[]).length)}</p>
      <p class="fx-code">${this._esc(this._t("uxRegistry"))}:
       ${this._esc(reg.ux?.registered_in_browser||"NOT_VERIFIED")}</p>
      <p class="fx-code">${this._esc(this._t("dbsRegistry"))}:
       ${this._esc(reg.domain_build_specifications?.provider_count??"UNKNOWN")}</p>
      <p class="fx-code">${this._esc(this._t("frameworkRegistry"))}:
       ${this._esc(reg.framework_resource_providers?.provider_count??"UNKNOWN")}</p>
      ${(reg.visual_assets?.issues||[]).slice(0,8).map(x=>`<p class="fx-warn fx-code">${this._esc(x)}</p>`).join("")}
    </details>`;
  }
  _modules(d){
    if(!d.modules?.length)return rhiUxState({state:"unavailable",title:this._t("noModules")});
    return `<div class="fx-list">${d.modules.map(m=>{
      const saved=m.configured_concepts||0;
      const review=(m.concepts||[]).filter(c=>c.status==="SELECTED_REVIEW_REQUIRED"||
        c.status==="SOURCE_UNAVAILABLE"||c.status==="PROVIDER_UNAVAILABLE").length;
      return `<article class="fx-item"><div class="fx-context">
        <div><strong>${this._esc(m.display_name)}</strong>
          <div class="fx-subline">${this._esc(saved)} ${this._esc(this._t("savedChoices"))}
            
            ${review?" · "+this._esc(review)+" "+this._esc(this._t("attention")):""}</div></div>
        <div class="fx-toolbar">
          <button class="fx-action primary" data-fx-action="go-config"
            data-fx-module="${this._esc(m.domain_id)}">${this._esc(this._t("configAction"))}</button>
          <button class="fx-action" data-fx-action="go-diagnostics"
            data-fx-module="${this._esc(m.domain_id)}">${this._esc(this._t("diagnoseAction"))}</button>
        </div></div>
        <details class="fx-technical"><summary>${this._esc(this._t("concept"))} · ${this._esc((m.concepts||[]).length)}</summary>
          <div class="fx-list">${(m.concepts||[]).map(c=>`<div class="fx-context fx-item">
            <span>${this._esc(c.display_name)}
              <span class="fx-subline">${this._esc(this._friendlyStatus(c.status))}</span></span>
            <button class="fx-action" data-fx-action="go-config"
              data-fx-module="${this._esc(m.domain_id)}"
              data-fx-concept-target="${this._esc(c.concept_id)}">${this._esc(this._t("configAction"))}</button>
          </div>`).join("")}</div></details>
      </article>`;
    }).join("")}</div>`;
  }
  _modulePicker(){
    const active=this._module();
    return `<label for="fx-domain">${this._esc(this._t("moduleSelect"))}</label>
      <select id="fx-domain" class="fx-select" data-fx-domain>
      ${(this._data?.modules||[]).map(m=>`<option value="${this._esc(m.domain_id)}"
      ${active?.domain_id===m.domain_id?"selected":""}>${this._esc(m.display_name)}</option>`).join("")}
      </select>`;
  }
  _moduleTree(diagnostics=false){
    const active=this._module(),data=this._moduleData;
    if(!active)return rhiUxState({state:"unavailable",title:this._t("noModules")});
    if(!data||data.module_id!==active.domain_id)
      return rhiUxState({state:this._moduleError?"unavailable":"loading",title:this._t(this._moduleError?"moduleReadFailed":"loadingEvidence")});
    const native=data.native_choices||{},partial=this._isModulePartial(data);
    const concepts=data.concepts||[];
    if(!this._selectedConcept&&concepts.length)this._selectedConcept=concepts[0].concept_id;
    const sourceName=name=>String(name||"").replaceAll("_"," ").replace(/\b\w/g,x=>x.toUpperCase());
    const renderConcept=c=>{
      const live=native[c.concept_id]||{},sources=[...(live.sources||[])];
      // Existing selections stay prominent without hiding legitimate alternatives.
      const isChosen=src=>{
        const staged=this._pending.get([c.concept_id,"integration",src.source_id].join("|"));
        return staged?Boolean(staged.selected):
          (c.selected_integrations||[]).some(x=>x.integration_domain===src.source_id);
      };
      const names=new Set(sources.map(x=>x.source_id));
      for(const row of c.published_sources||[]){
        const name=row.integration_domain;
        if(name&&!names.has(name)){sources.push({source_id:name,display_name:sourceName(name),
          eligible:false,devices:[]});names.add(name);}
      }
      for(const row of c.selected_integrations||[]){
        const name=row.integration_domain;
        if(name&&!names.has(name)){sources.push({source_id:name,display_name:sourceName(name),
          eligible:false,devices:[]});names.add(name);}
      }
      sources.sort((a,b)=>Number(isChosen(b))-Number(isChosen(a))||
        String(a.display_name||a.source_id).localeCompare(String(b.display_name||b.source_id)));
      const saved=(c.selected_integrations||[]).length+(c.selected_surfaces||[]).reduce(
        (n,row)=>n+(row.fields||[]).length,0);
      const issueCount=(c.unresolved||[]).length;
      const trace=(data.runtime_diagnostics||[]).find(x=>x.concept_id===c.concept_id)||{};
      const handoffs=(data.selected_input_handoff?.inputs||[])
        .filter(item=>item.concept_id===c.concept_id);
      const surfaceHandoffs=(data.selected_input_handoff?.configured_surfaces||[])
        .filter(item=>item.concept_id===c.concept_id);
      const invalidRegistryStates=new Set([
        "IDENTITY_INCOMPLETE","ENTITY_MISSING","ENTITY_DISABLED","REGISTRY_CONFLICT"
      ]);
      const handoffIssues=handoffs.flatMap(item=>[
        ...(item.discovery_assessment?.issues||[]),
        ...(item.evidence_missing_candidate_ids||[]).map(id=>"candidate_evidence_missing:"+id),
        ...(item.candidate_evidence||[]).filter(row=>
          invalidRegistryStates.has(row.native_registry_status)).map(row=>
          "candidate_registry_problem:"+row.native_registry_status+":"+row.candidate_id)
      ]);
      const problems=[...new Set([...(trace.issues||[]),...(c.unresolved||[]),
        ...handoffIssues])];
      const status=problems.length?this._t("needsReview"):
        saved?this._t("statusSelected"):
        partial?this._t("notVerified"):this._t("pending");
      // Only the active foldable materializes source rows. Large HA
      // installations must not render thousands of hidden device controls.
      if(this._selectedConcept!==c.concept_id)
        return `<details class="fx-concept" data-fx-concept-row="${this._esc(c.concept_id)}">
          <summary><span>${this._esc(c.display_name)}</span>
            <small class="fx-muted">${this._esc(saved)} · ${this._esc(status)}</small></summary>
        </details>`;
      const srcRows=sources.map(initial=>{
        const name=initial.source_id,target={concept_id:c.concept_id,kind:"device",source_id:name};
        const src=this._choiceRow(target)||initial;
        const paging=this._choicePages.get(this._choiceKey(target))?.loading===true;
        const old=(c.selected_integrations||[]).find(x=>x.integration_domain===name);
        const pending=this._pending.get([c.concept_id,"integration",name].join("|"));
        const checked=pending?.selected??Boolean(old);
        // Only the current native HA chooser may offer a Save candidate.
        // An older Site Discovery record is diagnostic evidence, not approval.
        const candidates=Array.isArray(src.devices)?src.devices:[];
        const savedIds=old?.device_selection?.selected_device_ids||[];
        const chosen=pending?.selected_device_ids||savedIds;
        const mode=pending?.device_filter_mode||old?.device_selection?.device_filter_mode||
          "specific_devices";
        const retained=chosen.filter(id=>id!=="__all_matching__"&&!candidates.some(x=>x.id===id));
        return `<tr class="fx-source-row"><td><strong>${this._esc(src.display_name||sourceName(name))}</strong>
            ${!src.eligible?`<div class="fx-subline fx-warn">${this._esc(this._t(old?"notFoundSource":"publishedUnavailable"))}</div>`:""}
            ${src.eligible&&src.device_count===0?`<div class="fx-subline fx-warn">${this._esc(this._t("noDeviceScope"))}</div>`:""}
          </td><td>
          <select class="fx-select fx-scope" data-fx-mode="${this._esc(name)}"
            data-fx-concept="${this._esc(c.concept_id)}" ${!src.eligible||paging?"disabled":""}>
            <option value="specific_devices" ${mode==="specific_devices"?"selected":""}>${this._esc(this._t("specific"))}</option>
            <option value="all_matching" ${mode==="all_matching"?"selected":""}>${this._esc(this._t("matching"))}</option>
          </select></td>
          <td><input type="checkbox" aria-label="${this._esc(src.display_name||name)}"
            data-fx-integration="${this._esc(name)}" data-fx-concept="${this._esc(c.concept_id)}"
            ${checked?"checked":""} ${paging||!src.eligible&&!checked?"disabled":""}></td></tr>
          ${candidates.map(d=>`<tr><td><span class="fx-subsource">↳ ${this._esc(this._choiceLabel(d))}</span>${d.outside_page?`<div class="fx-subline">${this._esc(this._t("outsidePage"))}</div>`:""}</td>
            <td class="fx-muted">${this._esc(this._t("scopeSpecific"))}</td>
            <td><input type="checkbox" aria-label="${this._esc(d.display_name||d.id)}"
              data-fx-device="${this._esc(d.id)}" data-fx-integration="${this._esc(name)}"
              data-fx-concept="${this._esc(c.concept_id)}" ${chosen.includes(d.id)?"checked":""}
              ${!src.eligible||paging?"disabled":""}></td></tr>`).join("")}
          ${retained.map(id=>`<tr><td><span class="fx-subsource fx-warn">↳ ${this._esc(this._t(pending?"selectionNeedsCheck":"notFoundSource"))}</span>
            <details class="fx-technical"><summary>${this._esc(this._t("details"))}</summary><code>${this._esc(id)}</code></details></td>
            <td>${this._esc(this._t("specific"))}</td><td><input type="checkbox" checked aria-label="${this._esc(id)}"
              data-fx-retained-device="${this._esc(id)}" data-fx-integration="${this._esc(name)}" data-fx-concept="${this._esc(c.concept_id)}"
              ${!src.eligible||paging?"disabled":""}></td></tr>`).join("")}
          ${this._choiceControls(target,src,!src.eligible)}`;
      }).join("");
      const retainedRows=(c.selected_surfaces||[]).map(instance=>{
        const removal={concept_id:c.concept_id,source_kind:"surface",source_id:instance.surface_id,
          instance_id:instance.instance_id,surface_fingerprint:instance.surface_fingerprint??null,selected:false};
        const pending=this._pending.has(this._changeKey(removal));
        const editing=[...this._pending.values()].some(change=>change.concept_id===c.concept_id&&
          change.source_kind==="entity"&&change.surface_id===instance.surface_id);
        const status=instance.descriptor_status==="missing"?"surfaceMissing":
          instance.descriptor_status==="changed"?"surfaceChanged":"surfaceSaved";
        const label=instance.display_name||instance.surface_id;
        return `<tr><td><strong>${this._esc(label)}</strong>
          <div class="fx-subline">${this._esc(this._t(status))} · ${this._esc(instance.instance_id||"")}</div>
          <details class="fx-technical"><summary>${this._esc(this._t("details"))}</summary>
          ${(instance.fields||[]).map(field=>`<div class="fx-subline fx-code">${this._esc(field.field_id)} ·
            ${this._esc(field.source_identity?.current_entity_id||field.source_identity?.entity_registry_id||"")}</div>`).join("")}</details></td>
          <td>${this._esc(this._t(pending?"removeSurface":"keepSurface"))}</td>
          <td><input type="checkbox" aria-label="${this._esc(this._t("keepSurface")+" · "+label+" · "+instance.instance_id)}"
            data-fx-retained-surface="${this._esc(instance.surface_id)}" data-fx-instance="${this._esc(instance.instance_id)}"
            data-fx-concept="${this._esc(c.concept_id)}" ${pending?"":"checked"}
            ${editing||!instance.instance_id?"disabled":""}></td></tr>`;
      }).join("");
      const requirementLabel=field=>this._t({
        required:"requiredWithinInstance",alternative:"alternativeWithinInstance",optional:"optionalField"
      }[field?.requirement]||"requiredOptional");
      const candidateLabel=field=>this._t({
        COMPATIBLE_CAPTURED:"candidateCaptured",NO_COMPATIBLE_CAPTURED:"candidateNone",
        NOT_ASSESSED:"candidateUnknown",NOT_ENTITY_SOURCE:"candidateNonEntity",
        OBSERVATION_ONLY_CAPTURED:"candidateObservationOnly"
      }[field?.candidate_evidence_status]||"candidateUnknown");
      const fields=(c.configuration_fields||[]).map(field=>{
        const saved=(c.selected_surfaces||[]).find(row=>row.surface_id===field.surface_id&&row.instance_id==="singleton")
          ?.fields?.find(row=>row.field_id===field.field_id)?.source_identity;
        const removing=[...this._pending.values()].some(change=>change.concept_id===c.concept_id&&
          change.source_kind==="surface"&&change.source_id===field.surface_id);
        const old=saved?.current_entity_id||"";
        const pending=this._pending.get([c.concept_id,"entity",field.surface_id+"."+field.field_id].join("|"));
        const target={concept_id:c.concept_id,kind:"entity",surface_id:field.surface_id,field_id:field.field_id};
        const named=this._choiceRow(target),paging=this._choicePages.get(this._choiceKey(target))?.loading===true;
        // Only a matching registry identity may represent a pending entity
        // after another native page read; a reused entity name is not a match.
        const choices=Array.isArray(named?.candidates)?named.candidates:[];
        const stagedChoice=pending?.selected?choices.find(row=>pending.source_registry_id?
          row.entity_registry_id===pending.source_registry_id:row.id===pending.source_id):null;
        const current=pending?(stagedChoice?.id||""):(named?.saved_current_entity_id||"");
        const stagedMissing=!!pending?.selected&&!stagedChoice;
        const missing=!pending&&!!old&&!named?.saved_current_entity_id;
        return `<tr><td><strong>${this._esc(field.display_name||field.field_id)}</strong>
          <div class="fx-subline">${this._esc(this._t("directSource"))} · ${this._esc(requirementLabel(field))}</div>
          <div class="fx-subline">${this._esc(candidateLabel(field))}</div></td>
          <td><select class="fx-select" data-fx-field="${this._esc(field.field_id)}"
            data-fx-surface="${this._esc(field.surface_id)}"
            data-fx-concept="${this._esc(c.concept_id)}"
            ${!removing&&!paging&&named&&field.cardinality==="singleton"&&field.allowed_source_kinds?.includes("entity")?"":"disabled"}>
            <option value="">${this._esc(this._t("noSelection"))}</option>
            ${missing||stagedMissing?`<option value="__retained_missing__" selected disabled>${this._esc(this._t(stagedMissing?"selectionNeedsCheck":"notFoundSource"))}${stagedMissing?" · "+this._esc(pending.source_id):""}</option>`:current&&!choices.some(x=>x.id===current)?`<option value="__retained_missing__" selected disabled>${this._esc(this._t("notFoundSource"))} · ${this._esc(current)}</option>`:""}
            ${choices.map(x=>`<option value="${this._esc(x.id)}" ${current===x.id?"selected":""}>${this._esc(this._choiceLabel(x))}</option>`).join("")}
          </select></td><td><span class="fx-muted">${missing||stagedMissing?this._esc(this._t("needsReview")):current?"✓":"—"}</span></td></tr>
          ${this._choiceControls(target,named,removing)}`;
      }).join("");
      const technical=`<details class="fx-technical"><summary>${this._esc(this._t("detailsStatus"))}</summary>
        <div class="fx-list">
          ${(c.published_technical_requirements||[]).map(req=>`<div class="fx-item fx-code">${this._esc(req.builder_id||"")}
           · ${this._esc(JSON.stringify(req.normalized_inputs||[]))}</div>`).join("")}
          ${(c.evidence||[]).slice(0,40).map(row=>`<div class="fx-subline fx-code">${this._esc(row.kind)}:
            ${this._esc(row.current_entity_id||row.resource_id||row.key||"")}</div>`).join("")}
          ${(trace.handoff||[]).map(row=>`<div class="fx-subline fx-code">${this._esc(JSON.stringify(row))}</div>`).join("")}
        </div></details>`;
      const handoffSummary=handoffs.map(item=>{
        const evidence=item.candidate_evidence||[];
        const temporarilyUnavailable=evidence.filter(row=>
          row.native_registry_status==="REGISTERED_TEMPORARILY_UNAVAILABLE").length;
        const invalid=evidence.filter(row=>
          invalidRegistryStates.has(row.native_registry_status)).length;
        const missing=item.evidence_missing_count??(item.evidence_missing_candidate_ids||[]).length;
        const truncated=item.projection_truncated===true;
        const assessment=item.discovery_assessment||{};
        return `<div class="fx-item">
          <strong>${this._esc(item.integration_domain||item.builder_id||"Source")}</strong>
          <p class="fx-subline">${this._esc(item.device_filter_mode||"unknown")}
            · ${this._esc((item.selected_device_ids||[]).length)} ${this._esc(this._t("selectedItems"))}
            · ${this._esc(evidence.length)} ${this._esc(this._t("candidateBindings"))}</p>
          <p class="fx-muted">${this._esc(assessment.required_inputs_complete===true&&
            !invalid&&!missing?this._t("technicalComplete"):this._t("technicalIncomplete"))}
            ${assessment.review_required?" · "+this._esc(this._t("needsReview")):""}
            ${temporarilyUnavailable?" · "+temporarilyUnavailable+" "+this._esc(this._t("temporarilyUnavailable")):""}
            ${invalid?" · "+invalid+" "+this._esc(this._t("candidateInvalid")):""}
            ${missing?" · "+missing+" "+this._esc(this._t("candidateMissing")):""}
            ${truncated?" · "+this._esc(this._t("candidateTruncated")):""}</p>
          <details class="fx-technical"><summary>${this._esc(this._t("showDetails"))}</summary>
            <code class="fx-code">${this._esc(JSON.stringify(item))}</code></details>
        </div>`;
      }).join("");
      const directSummary=(c.configured_instance_assessments||[]).map(item=>{
        const instance=(c.selected_surfaces||[]).find(row=>row.surface_id===item.surface_id&&row.instance_id===item.instance_id);
        const handoff=surfaceHandoffs.find(row=>row.surface_id===item.surface_id&&row.instance_id===item.instance_id);
        const label=instance?.display_name||item.surface_id;
        return `<div class="fx-item"><strong>${this._esc(label)} · ${this._esc(item.instance_id||"")}</strong>
          <p>${this._esc(this._t({SATISFIED:"instanceMinimumOK",NOT_SATISFIED:"instanceMinimumMissing",NO_MINIMUM_PUBLISHED:"noMinimumPublished"}[item.selection_minimum_status]||"instanceMinimumUnknown"))}
            · ${this._esc(this._t({SATISFIED:"capturedMinimumOK",NOT_SATISFIED:"capturedMinimumMissing",NO_MINIMUM_PUBLISHED:"noMinimumPublished"}[item.captured_minimum_status]||"capturedMinimumUnknown"))}</p>
          <details class="fx-technical"><summary>${this._esc(this._t("showDetails"))}</summary>
            <code class="fx-code">${this._esc(JSON.stringify({assessment:item,handoff:handoff||null}))}</code></details></div>`;
      }).join("");
      const fieldSummary=(c.configuration_fields||[]).map(field=>`<div class="fx-subline">${this._esc(field.display_name||field.field_id)} · ${this._esc(requirementLabel(field))} · ${this._esc(candidateLabel(field))}</div>`).join("");
      const body=diagnostics?`<div class="fx-list">
          ${handoffSummary}${directSummary}
          ${fieldSummary?`<details class="fx-technical"><summary>${this._esc(this._t("requiredOptional"))}</summary>${fieldSummary}</details>`:""}
          ${partial?"":`<p class="fx-muted">${this._esc(this._t("statusSelected"))}</p>`}
          ${problems.length?problems.map(problem=>{
            const ref=String(problem).split(":");
            const fieldIssue=ref[0].startsWith("selected_field_");
            const surfaceIssue=ref[0].startsWith("selected_surface_");
            const identified=(c.configuration_fields||[]).find(field=>
              (fieldIssue?ref[1]:ref.slice(1).join(":"))===field.surface_id+"."+field.field_id);
            const affected=(fieldIssue&&identified||surfaceIssue)?
              (c.selected_surfaces||[]).find(row=>row.surface_id===(identified?.surface_id||ref[1])&&
                row.instance_id===ref.slice(2).join(":")):null;
            const message=this._problemGuidance(problem)+
              (identified?" · "+(identified.display_name||this._t("requiredOptional"))+
                " · "+requirementLabel(identified):"")+
              (affected?" · "+(affected.display_name||affected.surface_id)+" · "+affected.instance_id:"");
            return `<div class="fx-item fx-context">
              <span>${this._esc(message)}</span>
              <button class="fx-action" data-fx-action="go-config"
                data-fx-concept-target="${this._esc(c.concept_id)}">${this._esc(this._t("configAction"))}</button>
              <details class="fx-technical"><summary>${this._esc(this._t("showDetails"))}</summary><code>${this._esc(problem)}</code></details>
            </div>`;}).join(""):partial?"":`<p class="fx-muted">${this._esc(this._t("traceClear"))}</p>`}
          ${technical}
        </div>`:`<div class="fx-concept-body">
           
           <table class="fx-table"><thead><tr><th>${this._esc(this._t("sourceTable"))}</th>
             <th>${this._esc(this._t("mode"))}</th><th>${this._esc(this._t("selectionState"))}</th></tr></thead>
             <tbody>${srcRows}${retainedRows}${fields}</tbody></table>
           <div class="fx-context">
             <button class="fx-action" data-fx-action="go-diagnostics"
               data-fx-concept-target="${this._esc(c.concept_id)}">${this._esc(this._t("diagnoseAction"))}</button>
             ${this._settingsLink()}
           </div>${technical}
         </div>`;
      return `<details class="fx-concept" data-fx-concept-row="${this._esc(c.concept_id)}"
        ${this._selectedConcept===c.concept_id?"open":""}>
        <summary><span>${this._esc(c.display_name)}</span>
          <small class="fx-muted">${this._esc(saved)} · ${this._esc(status)}</small></summary>
        ${body}</details>`;
    };
    return `<div class="fx-list">${concepts.map(renderConcept).join("")}</div>`;
  }
  _configuration(){
    const pending=this._pending.size,allPending=[...this._pending.values()].some(
      change=>change.selected&&change.device_filter_mode==="all_matching");
    return `<article class="fx-card">
      <div class="fx-context"><h3>${this._esc(this._t("configurationTitle"))}</h3>
        <div class="fx-toolbar">${this._modulePicker()}</div></div>
       ${this._moduleTree(false)}
      <div class="fx-footer">
        <span class="fx-muted"><span data-fx-pending-count>${this._esc(pending)}</span>
          · ${this._esc(pending?this._t("pendingChanges"):this._t("savedChoices"))}</span>
        <div class="fx-toolbar">
          ${this._button(this._t("reviewChanges"),"review-module",false,!pending)}
          ${this._button(this._t("cancel"),"cancel-module",false,!pending)}
          ${this._button(this._t("save"),"save-module",true,!pending||this._saving||!this._review)}
        </div>
      </div>
      ${allPending?`<label class="fx-row fx-note"><input type="checkbox" data-fx-confirm-all
        ${this._confirmAll?"checked":""}>${this._esc(this._t("scopeConfirm"))}</label>`:""}
      ${this._review&&pending?`<div class="fx-note">
        <strong>${this._esc(this._t("reviewChanges"))}</strong>
        <ul>${[...this._pending.values()].map(change=>`<li>${this._esc(change.concept_id)} ·
          ${this._esc(change.source_kind)} · ${this._esc(change.selected?this._t("selectionState"):change.source_kind==="surface"?this._t("removeSurface"):this._t("cancel"))}
          · ${this._esc(change.source_kind==="entity"?change.surface_id+"."+change.field_id:change.source_kind==="surface"?change.source_id+" · "+change.instance_id:change.source_id)}
          ${change.device_filter_mode==="all_matching"?" · ALL":""}</li>`).join("")}</ul>
        <p class="fx-muted">${this._esc(this._t("saveNote"))}</p>
      </div>`:""}
    </article>`;
  }
  _diagnostics(){
    const data=this._moduleData,partial=!!data&&this._isModulePartial(data),capture=this._data?.inventory?.status;
    const scopedCaptureGaps=data?.module_capture_gaps||[];
    return `<article class="fx-card">
      <div class="fx-context"><h3>${this._esc(this._t("diagnosticsTitle"))}</h3>
        <div class="fx-toolbar">${this._modulePicker()}
          ${this._button(this._t(partial?"exportPartial":"exportComplete"),"export-module",true,!data||this._exporting)}</div></div>
      ${capture!=="COMPLETE_TECHNICAL"?`<div class="fx-row"><p class="fx-muted">${this._esc(this._t(capture==="PARTIAL_HOLD"?"summaryPartial":"summaryNoScan"))}</p>${this._scanAction()}</div>`:""}
      ${partial?`<div class="fx-note">${this._esc(this._t("partialInfo"))}
        <span class="fx-muted">${this._esc(data?.status||this._t("summaryNoScan"))}</span></div>`:""}
      ${scopedCaptureGaps.length?`<div class="fx-note">
        <strong>${this._esc(this._t("scopedCaptureGap"))}</strong>
        <p>${this._esc(data.module_capture_gaps.map(kind=>this._t({
          framework_resources:"framework",services:"serviceCatalog"
        }[kind]||"sourceIssue")).join(" · "))}</p>
        ${capture==="COMPLETE_TECHNICAL"?this._scanAction():""}</div>`:""}
      ${data?.evidence_alignment?.status==="HANDOFF_REVISION_MISMATCH"?
        `<div class="fx-note">${this._esc(this._t("handoffRevisionIssue"))}</div>`:
        data?.evidence_alignment?.status==="SNAPSHOT_AND_LIVE_NOT_CORRELATED"?
        `<p class="fx-muted">${this._esc(this._t("evidenceTimes"))}</p>`:""}
      ${(this._data?.inventory?.source_issues||[]).length?`<div class="fx-note">
                <strong>${this._esc(this._t("siteScanReview"))}</strong>
                ${(this._data.inventory.source_issues||[]).map(x=>`<p>${this._esc(this._sourceIssueText(x))}</p>`).join("")}
                </div>`:""}
       ${this._moduleTree(true)}
    </article>`;
  }
  _draw(){
    if(!this.shadowRoot)return;
    const items=FX_TABS.map(id=>({id,label:this._t(id)}));
    const shell=rhiUxDomainShell({compact:false,domain:"Foundation",
      modules:[{id:"foundation",label:"Foundation",items}],
      activeModule:"foundation",activeItem:this._tab});
    const title=this._t(this._tab==="overview"?"overviewTitle":this._tab+"Title");
    const sub=this._t(this._tab==="overview"?"overviewSub":this._tab+"Sub");
    // Every standalone engineering perspective has local, shipped Hero artwork.
    const supplied=this._config?.hero_images?.[this._tab];
    const customImage=typeof supplied==="string"&&supplied.trim();
    const image=customImage?supplied:
      "/rhi_foundation/frontend/hero/"+this._tab+".webp";
    const imageFocal=this._config?.hero_focal?.[this._tab]||(customImage?null:{x:78,y:52});
    const hero=rhiUxPageHero({eyebrow:this._t("eyebrow"),title,
      description:sub,image,imageAlt:"",imageFocal});
    let page="";
    if(this._loading)page=rhiUxState({state:"loading",title:this._t("refresh")});
    else if(this._error)page=`<div class="fx-error">${this._esc(this._error)}</div>`;
    else if(!this._data)page=rhiUxState({state:"unavailable",title:this._t("none")});
    else page={
      overview:()=>this._overview(this._data),
      configuration:()=>this._configuration(),
      diagnostics:()=>this._diagnostics()
    }[this._tab]();
    this.shadowRoot.innerHTML=`<style>${RHI_FX_CORE_CSS}\n${FX_CARD_STYLE}</style>
      <div class="rhi-ux-root fx-root">${shell}${hero}<main class="fx-content">
      <div class="fx-context"><span class="fx-muted">${this._esc(this._t("foundation"))}
        · ${this._esc(this._t("technicalInterface"))}</span>
        ${this._button(this._t("refresh"),"refresh",false,this._loading||this._saving||this._scanning)}</div>
      ${this._notice?`<div role="status" class="fx-note">${this._esc(this._notice)}</div>`:""}
      ${this._pendingModuleSwitch?`<div class="fx-note"><p>${this._esc(this._t("switchWarning"))}</p>
        <div class="fx-toolbar">${this._button(this._t("stay"),"stay-module")}
          ${this._button(this._t("discard"),"discard-and-switch")}
          ${this._button(this._t("reviewChanges"),"review-switch",true)}</div></div>`:""}
      ${page}</main>${rhiUxTechnicalFooter({product:this._t("foundation"),uxVersion:FX_MODULE_VERSION,backendVersion:this._data?.foundation_version||"",issue:this._data?.foundation_version&&this._data.foundation_version!==FX_MODULE_VERSION?"Version mismatch":"",severity:"warning"})}</div>`;
    this.shadowRoot.querySelectorAll("[data-rhi-item]").forEach(el=>el.addEventListener("click",()=>{
      const next=el.getAttribute("data-rhi-item");
      if(this._saving||this._loading||!FX_TABS.includes(next)||next===this._tab)return;
      this._tab=next;
      if(next!=="overview"&&(!this._moduleData||this._moduleData.module_id!==this._module()?.domain_id||
        this._moduleValues!==(next==="diagnostics")))this._fetchModule(next==="diagnostics");
      else this._draw();
    }));
    const activate=(domain,concept,tab)=>{
      if(this._saving||this._loading)return;
      const target=domain||this._module()?.domain_id||"";
      if(target!==this._module()?.domain_id&&this._pending.size){
        this._pendingModuleSwitch={module:target,concept,tab};this._draw();return;
      }
      if(target!==this._module()?.domain_id){
        this._selectedDomain=target;this._selectedConcept=concept||"";
        this._moduleData=null;this._moduleValues=null;this._moduleError=false;
        this._choicePages.clear();this._choiceQueries.clear();
      }else if(concept)this._selectedConcept=concept;
      this._tab=tab;this._pendingModuleSwitch="";
      if(tab!=="overview"&&(!this._moduleData||this._moduleData.module_id!==target||
        this._moduleValues!==(tab==="diagnostics")))this._fetchModule(tab==="diagnostics");
      else this._draw();
    };
    this.shadowRoot.querySelectorAll("[data-fx-action]").forEach(el=>el.addEventListener("click",()=>{
      const action=el.getAttribute("data-fx-action");
      if(this._saving)return;
      if(action==="refresh"){
        // Preserve pending intent and its original revision. A newer revision
        // must reject stale Save instead of silently overwriting another editor.
        this._loaded=false;this._fetch();
      }else if(action==="go-config"||action==="go-diagnostics"){
        activate(el.getAttribute("data-fx-module"),
          el.getAttribute("data-fx-concept-target"),
          action==="go-config"?"configuration":"diagnostics");
      }else if(action==="review-switch"){
        this._tab="configuration";this._review=true;
        if(!this._moduleData||this._moduleValues!==false)this._fetchModule(false);
        else this._draw();
      }else if(action==="review-module"){this._review=true;this._draw();}
      else if(action==="save-module")this._saveModule();
      else if(action==="cancel-module"){
        this._pending.clear();this._editRevision=null;this._review=false;
        this._confirmAll=false;this._notice="";this._draw();
      }else if(action==="stay-module"){this._pendingModuleSwitch="";this._draw();}
      else if(action==="discard-and-switch"){
        const next=this._pendingModuleSwitch;
        this._pending.clear();this._editRevision=null;this._review=false;
        this._confirmAll=false;this._pendingModuleSwitch="";
        activate(next?.module,next?.concept,next?.tab||"configuration");
      }else if(action==="export-site")this._exportSite();
      else if(action==="export-module")this._exportModule();
      else if(action==="scan-start"){this._scanConfirm=true;this._draw();}
      else if(action==="scan-cancel"){this._scanConfirm=false;this._draw();}
      else if(action==="scan-apply")this._captureSite();
      else if(action==="search"){this._offset=0;this._fetch();}
      else if(action==="clear-search"){this._query="";this._offset=0;this._fetch();}
      else if(action==="prev"||action==="next"){
        this._offset=Math.max(0,this._offset+(action==="next"?this._limit:-this._limit));
        this._fetch();
      }
    }));
    this.shadowRoot.querySelector("[data-fx-domain]")?.addEventListener("change",event=>{
      activate(event.target.value,"",this._tab);
    });
    this.shadowRoot.querySelectorAll("[data-fx-concept-row]").forEach(el=>{
      el.addEventListener("toggle",()=>{
        const concept=el.getAttribute("data-fx-concept-row");
        if(!el.open){
          if(this._selectedConcept===concept)this._selectedConcept="__collapsed__";
          return;
        }
        if(this._selectedConcept===concept)return;
        this._selectedConcept=concept;
        this._draw();
      });
    });
    this.shadowRoot.querySelectorAll("[data-fx-choice]").forEach(form=>{
      const key=form.getAttribute("data-fx-choice"),target=this._choiceTarget(key);
      const input=form.querySelector("[data-fx-choice-query]");
      input?.addEventListener("input",()=>this._choiceQueries.set(key,input.value));
      form.addEventListener("submit",event=>{
        event.preventDefault();this._fetchChoicePage(target,input?.value||"",0);
      });
      form.querySelectorAll("[data-fx-choice-nav]").forEach(button=>button.addEventListener("click",()=>{
        const info=this._choiceRow(target)?.pagination;
        if(!info)return;
        const direction=button.getAttribute("data-fx-choice-nav");
        const query=input?.value||"";
        if(query.trim()!==info.query){this._fetchChoicePage(target,query,0);return;}
        const offset=direction==="next"?info.offset+info.limit:Math.max(0,info.offset-50);
        this._fetchChoicePage(target,info.query,offset);
      }));
    });
    this.shadowRoot.querySelectorAll("[data-fx-integration]").forEach(el=>{
      if(el.tagName?.toLowerCase()!=="input"||el.hasAttribute("data-fx-device")||el.hasAttribute("data-fx-retained-device"))return;
      el.addEventListener("change",event=>{
        const concept_id=event.target.getAttribute("data-fx-concept"),
          source_id=event.target.getAttribute("data-fx-integration"),
          key=[concept_id,"integration",source_id].join("|");
        const concept=this._moduleData?.concepts?.find(x=>x.concept_id===concept_id);
        const old=concept?.selected_integrations?.find(x=>x.integration_domain===source_id);
        const pending=this._pending.get(key);
        this._stage({concept_id,source_kind:"integration",source_id,
          selected:event.target.checked,
          device_filter_mode:pending?.device_filter_mode||
            old?.device_selection?.device_filter_mode||"specific_devices",
          selected_device_ids:pending?.selected_device_ids||
            old?.device_selection?.selected_device_ids||[]});
      });
    });
    this.shadowRoot.querySelectorAll("[data-fx-mode]").forEach(el=>el.addEventListener("change",event=>{
      const concept_id=event.target.getAttribute("data-fx-concept"),
        source_id=event.target.getAttribute("data-fx-mode"),
        key=[concept_id,"integration",source_id].join("|");
      const concept=this._moduleData?.concepts?.find(x=>x.concept_id===concept_id);
      const old=concept?.selected_integrations?.find(x=>x.integration_domain===source_id);
      const pending=this._pending.get(key);
      this._stage({concept_id,source_kind:"integration",source_id,selected:true,
        device_filter_mode:event.target.value,
        selected_device_ids:pending?.selected_device_ids||
          old?.device_selection?.selected_device_ids||[]});
    }));
    this.shadowRoot.querySelectorAll("[data-fx-device],[data-fx-retained-device]").forEach(el=>el.addEventListener("change",event=>{
      const concept_id=event.target.getAttribute("data-fx-concept"),
        source_id=event.target.getAttribute("data-fx-integration"),
        key=[concept_id,"integration",source_id].join("|");
      const concept=this._moduleData?.concepts?.find(x=>x.concept_id===concept_id);
      const old=concept?.selected_integrations?.find(x=>x.integration_domain===source_id);
      const pending=this._pending.get(key);
      const ids=new Set((pending?.selected_device_ids||old?.device_selection?.selected_device_ids||[])
        .filter(id=>id!=="__all_matching__"));
      const retained=event.target.getAttribute("data-fx-retained-device");
      const device_id=retained||event.target.getAttribute("data-fx-device");
      if(event.target.checked){if(retained)return;ids.add(device_id);}
      else ids.delete(device_id);
      this._stage({concept_id,source_kind:"integration",source_id,selected:true,
        device_filter_mode:"specific_devices",selected_device_ids:[...ids]});
    }));
    this.shadowRoot.querySelectorAll("[data-fx-retained-surface]").forEach(el=>el.addEventListener("change",event=>{
      const concept_id=event.target.getAttribute("data-fx-concept"),
        surface_id=event.target.getAttribute("data-fx-retained-surface"),
        instance_id=event.target.getAttribute("data-fx-instance");
      const concept=this._moduleData?.concepts?.find(x=>x.concept_id===concept_id);
      const instance=concept?.selected_surfaces?.find(x=>x.surface_id===surface_id&&x.instance_id===instance_id);
      if(!instance||this._saving)return;
      const change={concept_id,source_kind:"surface",source_id:surface_id,instance_id,
        surface_fingerprint:instance.surface_fingerprint??null,selected:false};
      if(event.target.checked){
        this._pending.delete(this._changeKey(change));this._review=false;this._confirmAll=false;this._draw();
      }else this._stage(change);
    }));
    this.shadowRoot.querySelectorAll("[data-fx-field]").forEach(el=>el.addEventListener("change",event=>{
      const concept_id=event.target.getAttribute("data-fx-concept"),
        surface_id=event.target.getAttribute("data-fx-surface"),
        field_id=event.target.getAttribute("data-fx-field"),
        key=[concept_id,"entity",surface_id+"."+field_id].join("|");
      const concept=this._moduleData?.concepts?.find(x=>x.concept_id===concept_id);
      const old=concept?.selected_surfaces?.find(x=>x.surface_id===surface_id&&x.instance_id==="singleton")
        ?.fields?.find(x=>x.field_id===field_id)?.source_identity;
      const value=event.target.value;
      if(value==="__retained_missing__")return;
      const nativeField=this._choiceRow({concept_id,kind:"entity",surface_id,field_id});
      const choice=value?nativeField?.candidates?.find(x=>x.id===value):null;
      if(value&&!choice)return;
      const source_id=value||old?.current_entity_id;
      const registry_id=value?choice?.entity_registry_id:old?.entity_registry_id;
      if(source_id)this._stage({concept_id,source_kind:"entity",source_id,surface_id,field_id,
        selected:Boolean(value),...(registry_id?{source_registry_id:registry_id}:{})});
      else if(!this._saving){this._pending.delete(key);this._review=false;this._confirmAll=false;this._draw();}
    }));
    this.shadowRoot.querySelector("[data-fx-confirm-all]")?.addEventListener("change",
      event=>{if(!this._saving)this._confirmAll=event.target.checked;});
  }

}
if(!customElements.get("rhi-foundation-engineering"))
  customElements.define("rhi-foundation-engineering",RhiFoundationEngineeringCard);
window.customCards=window.customCards||[];
if(!window.customCards.some(x=>x.type==="rhi-foundation-engineering"))
  window.customCards.push({type:"rhi-foundation-engineering",name:"Robotix Foundation · Engineering",
    description:"Admin engineering: oversight, module selection and diagnostics",
    preview:false});

})();
