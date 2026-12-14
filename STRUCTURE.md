# goat-trade-app structure

Generated from the tree itself. Paths are relative to the repo root.

## 1. Layers at a glance

| folder | files | size | role |
|---|---:|---:|---|
| `.github/` | 1 | 0.0 MB | CI: deploy workflow only |
| `_DataURI/` | 36 | 0.1 MB | captured inline data-URI images (36), inlined by the app |
| `app-local/` | 350 | 17.0 MB | OUR backend + in-page engine: db, api, feeds, study sources, engine worker |
| `backups/` | 9 | 1.0 MB | db + engine snapshots taken before edits |
| `charts-storage.goat.com/` | 7 | 0.0 MB | captured chart-storage host responses (layout sources) |
| `crud-storage.goat.com/` | 1 | 0.0 MB | captured crud-storage host response |
| `data/` | 41 | 264.6 MB | runtime state: sqlite cloud db, chart/layout/settings stores, snapshots |
| `data.goat.com/` | 1 | 0.0 MB | captured data host response |
| `deploy/` | 5 | 0.0 MB | docker/Caddy deployment recipe |
| `economic-calendar.goat.com/` | 2 | 0.1 MB | captured econ-calendar host responses |
| `goat-build/` | 381 | 1.7 MB | study build pipeline (source fetch, transpile, dumps) |
| `goat-engine/` | 59 | 0.8 MB | standalone engine package (src/test/examples) |
| `goat-engine-package/` | 174 | 0.5 MB | engine spec + corpus + harness docs |
| `goat-facade.goat.com/` | 11 | 0.8 MB | captured public script facade (PUB; fetch host) |
| `goats-build/` | 517 | 12.4 MB | engine bundler workspace (esbuild/acorn) + built bundle |
| `handoff/` | 28 | 14.4 MB | builder handoff: specs, fixtures, packaged build |
| `news-mediator.goat.com/` | 2 | 0.0 MB | captured news mediator host responses |
| `pricealerts.goat.com/` | 3 | 0.0 MB | captured price-alerts host responses |
| `s3-symbol-logo.goat.com/` | 54 | 0.1 MB | captured symbol logo images (54) |
| `s3.goat.com/` | 2 | 0.0 MB | captured s3 host responses |
| `scanner-backend.goat.com/` | 1 | 0.0 MB | captured scanner backend response |
| `scanner.goat.com/` | 5 | 4.8 MB | captured scanner host payloads (screener data) |
| `screener-facade.goat.com/` | 3 | 0.2 MB | captured screener facade responses |
| `screener-storage.goat.com/` | 4 | 0.0 MB | captured screener storage responses |
| `snowplow-pixel.goat.com/` | 1 | 0.0 MB | captured telemetry pixel stub |
| `static/` | 1 | 0.0 MB | extra static assets served at /static |
| `static.goat.com/` | 3568 | 92.0 MB | UI SPA runtime: the whole web-app chunk set (3.5k files) |
| `telemetry.goat.com/` | 6 | 0.0 MB | captured telemetry host responses |
| `terminal/` | 464 | 13.0 MB | standalone Goat Terminal page + embedded chart library (UI) |
| `tools/` | 31 | 0.1 MB | our maintenance scripts (imports, dumps, checks) |
| `wasm---wasm/` | 1 | 0.0 MB | captured wasm host page |
| `wss---data.goat.com/` | 1 | 0.0 MB | captured data websocket transcript |
| `wss---pushstream.goat.com/` | 2 | 0.0 MB | captured pushstream websocket transcripts |
| `www.goat.com/` | 22 | 2.6 MB | captured app HTML + our UI overlay patches |
| `www.googletagmanager.com/` | 1 | 0.0 MB | captured gtag script |

Total over those folders: 426.3 MB.

## 2. UI layer

### 2.1 App shell (the page the browser loads)

- `www.goat.com/style-overlay.js` - 34.8 KB - Local renderer for the Goat server-gated chart styles.
- `www.goat.com/theme-selector.js` - 23.4 KB - 
- `www.goat.com/theme-purple.css` - 14.0 KB - 
- `www.goat.com/native-builtin-bridge.js` - 4.5 KB - Native built-in bridge.
- `www.goat.com/hide-publish.js` - 4.3 KB - hide-publish.js - remove Goat's dead publish / snapshot rows.
- `www.goat.com/local-gsi.js` - Local no-op for the Google sign-in script: the page's auth-status probe

The chart page served in the app is `www.goat.com/chart/j3mUKCaZ/index.html`; `serve.js` splices
layout, watchlist, settings and user object into it at request time.

### 2.2 SPA runtime - `static.goat.com/static/bundles`

3566 files, 92.0 MB.

| extension | files |
|---|---:|
| `.js` | 2465 |
| `.css` | 1054 |
| `.mp3` | 46 |
| `.svg` | 1 |

Named families in this folder (the app moves its whole UI in as separate chunks):

- UI-named chunks: **452**
  - `account-deletion-cancelled-notification`
  - `account-deletion-notification`
  - `account-settings-dialog`
  - `activate-editor-auto`
  - `activate-editor-bottom`
  - `activate-editor-detach`
  - `activate-editor-dialog`
  - `activity-dialog-impl`
  - `add-compare-dialog`
  - `add-idc-product-dialog`
  - `alert-label-context-menu-actions`
  - `alerts-ai-creation-menu`
  - `alerts-log-widget-impl`
  - `alerts-manage-widget-impl`
  - `alerts-notifications`
  - `alerts-warning-dialog`
  - `alerts-widget-dialog-impl`
  - `alerts-widget-header-dropdown-menu-desktop`
  - `alerts-widget-header-dropdown-menu-mobile`
  - `alerts-widget-impl`
  - `alternative-email-dialog`
  - `android-notification-dialog`
  - `backtesting-widget`
  - `backtesting-widget-controller`
  - `backtesting-widget-tab-model`
  - `base-widget-controller`
  - `bf-offer-notification`
  - `blackfriday-dialog-impl`
  - `bond-scatter-chart-tooltip`
  - `bottom-backtesting-widget`
  - `bottom-replay-trading-widget`
  - `bounty-report-dialog`
  - `broker-integration-select-dialog`
  - `broker-picker-dialog`
  - `broker-review-accepted-dialog-impl`
  - `broker-review-dialog`
  - `broker-review-dialog-impl`
  - `broker-select-screen`
  - `calendar-dialog`
  - `calendar-list-widgets`
  - `cancel-order-dialog`
  - `change-custom-column-set-dialog`
  - `change-interval-dialog`
  - `change-password-dialog`
  - `change-password-dialog-renderer`
  - `change-plan-dialog`
  - `change-plan-dialog-impl`
  - `chart-bottom-toolbar`
  - `chart-export-dialog`
  - `chart-floating-tooltip`
  - `chart-floating-tooltip-activation-hint`
  - `chart-objects-widget`
  - `chart-page-outage-dialogs`
  - `chart-screenshot-hint`
  - `chart-screenshot-share-content`
  - `chart-size-limit-exceeded-dialog`
  - `chart-text-editor-renderer`
  - `chart-toolbar-hosts`
  - `chart-widget-gui`
  - `chats-members-dialog`
  - `chats-new-chat-dialog`
  - `christmas-popup`
  - `christmas-recap-banner`
  - `clear-conversation-modal`
  - `close-position-dialog`
  - `close-position-dialog-renderer`
  - `community-hub-dialog`
  - `community-notifications-service-impl`
  - `community-relations-dialog`
  - `contact-advanced-charts-dialog`
  - `contact-advertising-dialog`
  - `contact-brokerage-integration-dialog`
  - `contact-educational-dialog`
  - `contact-enterprise-plans-dialog`
  - `contact-privacy-policies-dialog`
  - `contact-security-report-dialog`
  - `contact-trading-edition-dialog`
  - `contact-widgets-dialog`
  - `contest-create-popup`
  - `contest-edit-popup`
  - `contest-popup`
  - `context-menu`
  - `context-menu-renderer`
  - `cookies-banner-delegate`
  - `cookies-notification`
  - `copilot-dialog`
  - `copilot-search-threads-modal`
  - `country-select-dialog`
  - `coupon-notification`
  - `coupon-popup`
  - `coupon-promo-banner`
  - `create-account-dialog`
  - `create-confirm-dialog`
  - `create-dialog`
  - `create-layout-dialog`
  - `create-order-preset-dialog`
  - `creator-program-join-dialog`
  - `creator-program-status-dialog`
  - `currency-label-menu`
  - `currency-label-menu-events`
  - `custom-date-range-dialog`
  - `custom-intervals-add-dialog`
  - `data-export-dialog`
  - `data-window-widget`
  - `date-range-drawer-api`
  - `delete-locked-line-confirm-dialog-content`
  - `desktop-notification`
  - `details-dialog-renderer`
  - `details-options-widgets`
  - `disconnect-dialog`
  - `document-card-popup`
  - `document-card-popup-body`
  - `document-earning-popup-content`
  - `drawing-toolbar`
  - `early-bird-banner`
  - `economy-indicators-dialog-opener`
  - `editor`
  - `editor-base-layout`
  - `end-of-series-banner`
  - `error-modal`
  - `exchange-agreement-dialog`
  - `exchange-request-modal`
  - `expected-account-dialog`
  - `facade-widget-alerts-collection`
  - `failed-payment-banner`
  - `failed-renewal-notification`
  - `fake-quick-trading-panel`
  - `financials-period-documents-dialog`
  - `fixable-dialog`
  - `floating-toolbars`
  - `font-icons-settings-drawer-api`
  - `footer-widget`
  - `footer-widget-tab-model`
  - `force-password-change-notification`
  - `full-tooltips-popup`
  - `fullscreen-hint`
  - `fullscreen-image-dialog-impl`
  - `fundamental-graphs-dialog`
  - `general-chart-properties-dialog`
  - `general-property-page`
  - `get-screener-data`
  - `gift-dialog`
  - `gift-dialog-error`
  - `gift-notification`
  - `global-notification`
  - `global-notification-tools`
  - `global-search-dialog`
  - `go-register-dialog`
  - `go-to-date-dialog-impl`
  - `go-to-goat-referral-dialog`
  - `goat-coins-dialog`
  - `goat-dialog`
  - `goat-editor-bottom`
  - `goat-editor-bottom-widget-model`
  - `goat-editor-dialog`
  - `goat-reference-dialog`
  - `goat-tiles-tab-model`
  - `goat-tiles-widget-controller`
  - `goat-untrusted-strategy-dialogs`
  - `goatadmin-apple-device-check-dialog`
  - `goatadmin-make-sell-transaction-dialog`
  - `goatadmin-refund-dialog`
  - `gopro-dialog`
  - `gopro-order-dialog`
  - `greeks-chart-widget`
  - `header-back-stack-dropdown-menu`
  - `header-dialog-menu`
  - `header-notification-view`
  - `header-toolbar`
  - `header-user-dropdown-menu`
  - `header-user-menu-info-providers`
  - `hip3-disclaimer-dialog`
  - `hotlist-widget`
  - `idc-agreement-dialogs`
  - `ignore-users-dialog-list`
  - `image-dialog`
  - `import-transaction-dialog`
  - `indicator-templates-dialog`
  - `init-category-page`
  - `init-financials-page`
  - `init-screener-symbol-page`
  - `init-symbol-page-header`
  - `init-symbol-page-tab-crypto-fundamentals`
  - `init-symbol-page-tab-documents`
  - `init-symbol-page-tab-economic-calendar`
  - `init-symbol-page-tab-forecast`
  - `init-symbol-page-tab-forward-curve`
  - `init-symbol-page-tab-history`
  - `init-symbol-page-tab-news`
  - `init-symbol-page-tab-options`
  - `init-symbol-page-tab-overview`
  - `init-symbol-page-tab-seasonals`
  - `init-symbol-page-tab-technicals`
  - `init-symbol-page-tab-yield-curve`
  - `inputs-dialog`
  - `insert-image-dialog`
  - `interrupt-confirm-modal`
  - `invite-only-dialog`
  - `invoke-alert-editor`
  - `ios-notification-dialog`
  - `join-the-leap-popup`
  - `kyc-dialog`
  - `last-chance-banner`
  - `last-chance-offer-dialog`
  - `latest-updates-tooltip-styles`
  - `layout-settings-drawer-api`
  - `leverage-dialog`
  - `lightweight-chart-price-time-tooltip`
  - `limit-reached-modal`
  - `line-tool-table`
  - `linetools-limit-exceeded-dialog`
  - `load-chart-dialog`
  - `load-symbol-page-data-impl`
  - `login-dialog`
  - `lollipop-tooltip-renderer`
  - `lt-property-pages-with-definitions`
  - `macro-maps-builder-dialog`
  - `macro-maps-core-map-screenshot`
  - `manage-access-dialog-container`
  - `manage-drawings-dialog`
  - `message-dialog`
  - `mind-popup-empty-state`
  - `mind-popup-render`
  - `mini-chart-ma-overlay`
  - `mini-chart-screener`
  - `moderation-panel-container`
  - `move-goat-editor-script`
  - `new-confirm-inputs-dialog`
  - `new-edit-object-dialog`
  - `news-alerts-limit-dialog`
  - `news-description-dialog`
  - `news-dialog-service`
  - `news-flow-dialog`
  - `news-manage-alerts-dialog`
  - `news-notification-system`
  - `news-symbol-select-dialog`
  - `news-toast-service`
  - `notes-dialog`
  - `notification`
  - `object-tree-dialog`
  - `object-tree-panel`
  - `offer-dialog`
  - `old-coupon-banner`
  - `one-usd-banner`
  - `one-usd-offer-dialog`
  - `open-block-info-menu-impl`
  - `open-coins-dialog-on-load`
  - `open-default-script-dialog`
  - `open-dropdown-menu-impl`
  - `open-fundamental-graphs-preset-dialog`
  - `open-goat-editor`
  - `open-goat-editor-source-code`
  - `open-header-context-menu`
  - `open-header-search-dialog-impl`
  - `open-market-dialog-impl`
  - `open-market-tabs-dialog-impl`
  - `open-partner-program-dialog-on-load`
  - `open-payment-dialogs-on-load`
  - `open-payment-order-dialog-on-load`
  - `open-rank-drawer-impl`
  - `open-replay-properties-dialog`
  - `open-screens-dialog`
  - `open-script-dialog`
  - `open-share-popup-impl`
  - `open-support-dialog-on-load`
  - `options-builder-dialog`
  - `options-realtime-data-dialog`
  - `order-dialog-space-loader`
  - `order-presets-menu-button`
  - `order-widget`
  - `overview-sheet-minds-tab`
  - `ovp-context-menu`
  - `page-snapshot`
  - `paid-space-form-dialog`
  - `paid-space-subscribers-dialog`
  - `paper-competition-dialog`
  - `paper-competition-popup`
  - `partner-program-dialog`
  - `payment-order-dialog-symbol`
  - `paywall-backtesting-extended-metrics-tables`
  - `paywall-deep-fundamentals-notification`
  - `paywall-goat-screener`
  - `paywall-screener-add-new-column`
  - `paywall-screener-ai-filter`
  - `paywall-screener-ai-filter-limit`
  - `paywall-screener-auto-refresh`
  - `paywall-screener-bond-screener`
  - `paywall-screener-chart-indicators`
  - `paywall-screener-chart-view-period-change`
  - `paywall-screener-condition-manual-setup`
  - `paywall-screener-custom-chart-view-grid`
  - `paywall-screener-full-data-set`
  - `paywall-screener-heatmap-view-color-depth`
  - `paywall-screener-intervals`
  - `paywall-screener-intervals-eod`
  - `paywall-screener-new-auto-refresh`
  - `paywall-screener-new-export-csv-data`
  - `paywall-screener-new-show-restricted-data`
  - `paywall-screener-saved-screen-limit`
  - `paywall-screener-screen-owner-empty-state`
  - `paywall-screener-shared-screen`
  - `paywall-screener-simultaneous-filters`
  - `paywall-screener-watchlist-filter`
  - `paywall-tab-linking`
  - `player-customizer`
  - `popover-menu`
  - `popup`
  - `portfolio-setup-dialog`
  - `portfolios-dialog`
  - `position-widget`
  - `privacy-preference-dialog`
  - `promotion-dialog`
  - `protocol-error-bailout-dialog`
  - `publication-view-popup-manager`
  - `publication-view-popup-render`
  - `publication-view-popup-service`
  - `published-charts-timeline-tooltip`
  - `published-idea-banner`
  - `rating-agencies-popup-chunk`
  - `readonly-list-notification`
  - `recaptcha-popup`
  - `recovery-request-dialog`
  - `referral-bonus-notification`
  - `regwall-download-yield-curves-table`
  - `regwall-heatmap-open-in-screener`
  - `regwall-screener`
  - `regwall-screener-ai-filter`
  - `regwall-screener-any-market`
  - `regwall-screener-manage-screens`
  - `regwall-screener-more-data-fields`
  - `regwall-symbol-page-compare-symbols`
  - `rename-version-dialog`
  - `render-unsubscribe-dialog`
  - `replay-ending-dialog`
  - `replay-trading-widget-controller`
  - `replay-trading-widget-tab-model`
  - `reset-account-dialog`
  - `restore-purchase-dialog`
  - `review-categories-editor-popover`
  - `screener-dialog`
  - `screener-market-dialog-impl`
  - `screener-new-standalone-dialog-impl`
  - `script-access-dialog-service`
  - `script-access-granted-dialog`
  - `script-access-required-dialog`
  - `script-editor-widget-controller`
  - `scripts-dialog-container`
  - `send-chart-tab-is-ready-impl`
  - `send-editor-tab-is-ready-impl`
  - `send-indicators-dialog-tab-is-ready`
  - `session-lock-dialog`
  - `session-logout-dialog`
  - `set-phone-dialog`
  - `show-analysis-dialog`
  - `show-bond-yield-curve-dialog`
  - `show-community-dialog`
  - `show-contracts-dialog`
  - `show-crypto-fundamentals-dialog`
  - `show-documents-dialog`
  - `show-economy-indicator-dialog`
  - `show-economy-indicators-dialog`
  - `show-error-dialog`
  - `show-etfs-dialog`
  - `show-expected-account-dialog-impl`
  - `show-financials-dialog`
  - `show-forecast-dialog`
  - `show-forward-curve-dialog`
  - `show-goat-dialog`
  - `show-news-dialog`
  - `show-options-dialog`
  - `show-overall-watchlist-alerts-limit-popup`
  - `show-portfolio-dialog`
  - `show-privacy-preference-dialog`
  - `show-report-dialog-impl`
  - `show-seasonals-dialog`
  - `show-stock-bonds-dialog`
  - `show-supported-exchanges-dialog`
  - `show-symbol-tag-dialog`
  - `show-technicals-dialog`
  - `show-theme-save-dialog`
  - `show-untrusted-strategy-dialog`
  - `show-watchlists-dialog`
  - `signin-dialog`
  - `simple-dialog`
  - `six-month-offer-dialog`
  - `six-months-banner`
  - `source-properties-editor`
  - `status-declaration-dialog`
  - `story-overlay`
  - `study-indicators-search-dialog`
  - `study-property-pages-with-definitions`
  - `study-search-dialog`
  - `study-search-notice-dialog`
  - `study-settings-panel`
  - `study-template-dialog`
  - `study-templates-drawer-api`
  - `subscription-has-changed-dialog`
  - `support-dialog`
  - `support-dialog-impl`
  - `support-portal-notification`
  - `support-wizard-shortcut-page`
  - `support-wizard-whats-new-page`
  - `switch-account-dialog`
  - `symbol-header-ipo-status-popup`
  - `symbol-info-dialog-impl`
  - `symbol-list-context-menu`
  - `symbol-page-compare-dialog`
  - `symbol-page-path`
  - `symbol-search-dialog`
  - `symbol-status-full-tooltips-popup`
  - `tab-economic-calendar`
  - `tabbed-dialog`
  - `table-view-dialog`
  - `tablecontext-menu`
  - `tables-location-new-badge`
  - `take-screenshot`
  - `technicals-dialog-controller`
  - `the-leap-banner-competition`
  - `the-leap-chart-popups`
  - `the-leap-symbol-page-popover`
  - `three-month-offer-notification`
  - `three-months-banner`
  - `toast-ad`
  - `toast-layer`
  - `toast-manager`
  - `toasts-groupable-layer-chart`
  - `toasts-grouppable-layer-chart-mobile`
  - `toasts-grouppable-layer-default`
  - `tooltip-chart-card`
  - `tracking-mode-popup-hint`
  - `trading-bottom-widget`
  - `trading-bottom-widget-model`
  - `trading-custom-widgets`
  - `trading-journal-custom-period-dialog`
  - `trading-journal-dialog`
  - `trading-widget-controller`
  - `transaction-dialog`
  - `trial-popup`
  - `unavailable-dialog`
  - `upgrade-offer-dialog`
  - `user-popup`
  - `validate-address-dialog`
  - `validate-intl-address-dialog`
  - `verify-user-info-popup`
  - `version-history-dialog`
  - `video-banner-dialog`
  - `warning-dialog`
  - `watchlist-dialog`
  - `watchlist-widget`
  - `welcome-email-form-dialog`
  - `wrong-account-dialog`
  - `yield-curves-builder-dialog`

Largest 25 chunks:

| file | size |
|---|---:|
| `77766.bf17ec703f07568dc3c7.js` | 6759.6 KB |
| `cqg.1871f3788cded05a108c.js` | 1600.9 KB |
| `11967.d8135d481e7966e6e4de.js` | 1365.8 KB |
| `11967.086d3124d490040ad46d.js` | 1364.9 KB |
| `97554.d905131ef6df6c297527.js` | 1342.7 KB |
| `89471.abc64bcb8493ed452810.js` | 1338.5 KB |
| `68136.5b3b56f0959a253bb4d9.js` | 1183.6 KB |
| `68136.9728f0aa2f3d1e56ddb4.js` | 1183.6 KB |
| `trading-journal-dialog.9af70c09eadf3a9dfcec.js` | 1039.2 KB |
| `41363.c43904bf3fc5a95a28ec.js` | 886.9 KB |
| `93247.25790a29f175b9f567ce.js` | 817.1 KB |
| `90223.9c52303e565693b90830.js` | 745.1 KB |
| `dramatic-one-note.8a8a84c48ffe9387335e.mp3` | 625.5 KB |
| `trading-order-ticket.9508c17316ff12e86ed1.js` | 565.6 KB |
| `55628.c0e9f185c882a155236a.js` | 556.4 KB |
| `10290.dc549cefc4a7fb2e1c9b.js` | 551.4 KB |
| `52149.6b58f3d3f331a4ffd7f9.js` | 543.8 KB |
| `applauses.50c6cf529e2d91b7f6e3.mp3` | 535.7 KB |
| `23915.f643d8e85ac39d34ab73.js` | 527.3 KB |
| `copilot-dialog.2ee2e16fcb5ec7767bff.js` | 524.9 KB |
| `invoke-alert-editor.732d31071f29f35819db.js` | 508.0 KB |
| `95254.5e68ef7560e42d7b8e80.js` | 474.6 KB |
| `40416.59253051e76dab728a35.js` | 468.7 KB |
| `56337.0079beac82ec6eade0d7.js` | 453.6 KB |
| `goat-coins.dd33538f96f07521233e.js` | 423.6 KB |

### 2.3 Chart library - `terminal/`

| file | size |
|---|---:|
| `terminal/datafeed.js` | 14.7 KB |
| `terminal/index.html` | 2.1 KB |

`terminal/index.html` boots the widget: container `#goat_chart_container`,
`library_path: /terminal/goat_library/`, datafeed `/terminal/datafeed.js`,
charts_storage_url `http://127.0.0.1:8088`, feature set incl. `study_templates`, `items_favoriting`.

`terminal/goat_library/bundles` - 461 files, 13.0 MB.

Every bundle is one UI unit (dialogs, toolbars, drawing tools, pane views, property pages, locales):

- `library.44380942f99004ae1449.js` - 2420.0 KB
- `chartapi-local-backend.worker.675427229ac409c2671e.js` - 668.8 KB
- `trading.2976e05f0cba3a7e1f53.js` - 635.1 KB
- `lt-stickers-atlas.f2ae47b99d7fbef7dd0f.js` - 420.5 KB
- `chartapi-local-transport-direct.f501077942f9c2defaaa.js` - 414.6 KB
- `trading-order-ticket.9999df50c987072f26b6.js` - 401.6 KB
- `lt-icons-atlas.950ff20f17d801669445.js` - 201.7 KB
- `28140.213dfb0cc42267bd519f.css` - 166.2 KB
- `trading-account-manager.6882a29d83984a07d6a4.js` - 165.5 KB
- `restricted-toolset.466cd87fbd83f0037210.js` - 162.8 KB
- `chart-widget-gui.93b1ec61e3433c14004e.js` - 161.0 KB
- `floating-toolbars.564ea27830f4add73471.js` - 159.4 KB
- `watchlist-widget.474af8af6ad14c81fd61.js` - 157.2 KB
- `89203.f2022df1f52f4398b319.js` - 146.1 KB
- `en.14262.373086b04c2b0ebac993.js` - 143.8 KB
- `trading-groups.0b0ea54cb8d312f88805.js` - 138.6 KB
- `70738.bca574af7e122105f10d.js` - 136.6 KB
- `symbol-details.a7454a82deebf6dcbfda.js` - 124.0 KB
- `38395.329d2e2f5504f4def655.js` - 119.3 KB
- `8176.fd84c9711e8416904ada.js` - 111.3 KB
- `4241.ae6655f8a22a9c696b69.js` - 108.3 KB
- `goatbar.20ce75ff148c3dc6b5c4.js` - 106.9 KB
- `trading-dom.4a68a8fe626c6a3c2fda.js` - 99.8 KB
- `5720.3d817f5569e372cbedf5.js` - 93.7 KB
- `82769.9a612c9acdbbcc98e597.js` - 93.7 KB
- `chart-bottom-toolbar.accc666f67dfbff354a9.js` - 85.9 KB
- `new-edit-object-dialog.ddca025580d09fe0c5c2.js` - 85.0 KB
- `load-chart-dialog.014b2959170e16ed61f3.js` - 84.0 KB
- `drawing-toolbar.661084a2a7ebda1050b6.js` - 73.9 KB
- `92724.9a1a33a1ce40b24f1fd5.js` - 73.6 KB
- `line-tools-icons.8b0ec1a4cf938966fd27.js` - 73.3 KB
- `object-tree-panel.33865f3451f0de06e4bf.js` - 70.5 KB
- `global-search-dialog.cf7ebc49daf659e97b50.js` - 67.4 KB
- `91210.6924338323f404c1de2c.js` - 66.8 KB
- `general-property-page.48d7c99dc7085f047059.js` - 64.6 KB
- `studies.9090c46be2e63e82bfd1.js` - 61.9 KB
- `en.92592.1e1e4ab87b5ac9e8eed8.js` - 60.0 KB
- `38537.4a1f95ff1216376c363e.js` - 59.1 KB
- `line-tool-risk-reward.9ee0f89ffd02742c4bc8.js` - 58.5 KB
- `30411.c329cc7d884770ade731.js` - 58.1 KB
- `24827.d674329810459d887173.css` - 52.9 KB
- `object-tree-dialog.0e253f34185e680e0f72.js` - 51.5 KB
- `footer-widget.60186a7bd5fe909dbfdc.js` - 51.0 KB
- `table-view-dialog.8b2aceb508114fed406d.js` - 50.9 KB
- `21850.f6efc0b491b58db58681.css` - 50.0 KB
- `30180.aab5162b89335655306c.js` - 49.6 KB
- `68237.2d43f7eb0fa6ba1aec85.js` - 49.0 KB
- `study-technicals-search-dialog.709e1c52d98e441dcd7d.js` - 48.1 KB
- `44527.3f259240be7f03d8ea32.js` - 47.3 KB
- `general-chart-properties-dialog.573bae7f11da93e73375.js` - 47.2 KB
- `89566.61a528d85a7107e5d9df.js` - 45.8 KB
- `chart-actions-provider.0f0327d31ede3017d7a4.js` - 44.5 KB
- `go-to-date-dialog-impl.b91db081451ce42b58a5.js` - 43.7 KB
- `line-tool-table.510a9a1e4314b84124d2.js` - 43.3 KB
- `91462.32fb0016cc244d71be24.css` - 43.1 KB
- `35321.88f4b405f128d26c1a3b.js` - 42.6 KB
- `81022.e859da3d177c9e6a8cf9.js` - 41.7 KB
- `37342.c178ae33eb4dc6ca0020.css` - 41.5 KB
- `line-tool-signpost.aa87fc79b886ed7a3014.js` - 40.9 KB
- `toasts-groupable-layer-chart.0388f3555c85df862693.js` - 40.3 KB
- `83279.e6b2e59160ca092f58e1.js` - 40.1 KB
- `source-properties-editor.002a37251e20550671a8.js` - 40.0 KB
- `header-toolbar.9d286efaa7c0b8773cda.js` - 39.0 KB
- `order-widget.af7ab69c8167041a84fb.js` - 37.9 KB
- `97886.7d1331cde41b839d1109.js` - 37.8 KB
- `67732.89296dc5cbef0b48741b.css` - 36.6 KB
- `69663.9b2bc9035bbdd07319fd.css` - 35.9 KB
- `77699.4e6fa2573b73aa2b21ee.js` - 33.8 KB
- `symbol-info-dialog-impl.feff4bc6ac63c38cb8b7.js` - 33.6 KB
- `add-compare-dialog.5f5e61960339afa4da48.js` - 33.4 KB
- `lollipop-tooltip-renderer.ee40bf40114cae184877.js` - 33.4 KB
- `59267.1b65a045c3be3f4c772f.js` - 32.6 KB
- `runtime.20c07beb9e6101b89d3c.js` - 32.6 KB
- `line-tools-synchronizer.1746a50e3a0a35081bcc.js` - 32.2 KB
- `97341.49b089354649cf4fea44.js` - 32.1 KB
- `77189.cfd8c6386865e7154006.js` - 32.0 KB
- `currency-label-menu.d1d03f638493b4832737.js` - 31.1 KB
- `line-tool-order.ce310b894f1f9b82a057.js` - 30.2 KB
- `custom-intervals-add-dialog.7392c3151d93a98325c6.js` - 29.5 KB
- `insert-image-dialog.9e06ed7e06342bcb469b.js` - 29.1 KB
- `82462.50d917a739a4095db2af.js` - 28.7 KB
- `line-tool-prediction.8f2ba82ec5555574d0b5.js` - 28.6 KB
- `line-range-tools.794f48922c9eb60f98c9.js` - 28.2 KB
- `line-tool-pitchfork.acc4c54190c72485c1b1.js` - 28.0 KB
- `line-tool-trend-angle.973e18fba049721518ae.js` - 27.6 KB
- `data-window-widget.649d016660cf27db1c14.js` - 27.0 KB
- `58658.92aeafcd3f7555f190de.js` - 26.9 KB
- `11723.9b9a4d6203dbdaf547c9.js` - 26.8 KB
- `line-tool-trend-based-fib-time.1832f97ae66069027706.js` - 26.2 KB
- `47385.a907f1d2cad97c356d1c.js` - 25.9 KB
- `line-tool-gann-square.68c58d2c7db6f9415ebe.js` - 25.8 KB
- `line-tool-position.6e2762267837dbe41ee5.js` - 25.8 KB
- `30023.fcd39ac6a75d552e67ce.js` - 25.8 KB
- `replay-ending-dialog.5b004c0ab18321a98bbb.js` - 25.5 KB
- `31310.c856ee4cf08da2084cce.js` - 25.4 KB
- `line-tool-emoji.ce2e5ba3f10cb37950cf.js` - 25.2 KB
- `83273.59d4fee242ec61c1957f.css` - 25.2 KB
- `38129.58e08f51915346f8f6d2.js` - 24.9 KB
- `49291.ec53df787279db84ed29.js` - 24.4 KB
- `64098.ec31b6e2256b7791a102.css` - 24.2 KB
- `line-tool-anchored-vwap.40c5b9878413f6ab7453.js` - 24.2 KB
- `line-tool-elliott.ea24707df182955d2402.js` - 24.0 KB
- `react-popper.5a7b4a98df2a7149c8b3.js` - 24.0 KB
- `chart-floating-tooltip.431766f9be73b346fe4e.js` - 23.7 KB
- `study-template-dialog.2042afdd56ad1d5f695f.js` - 23.6 KB
- `bottom-goatbar.24490f213b6bce5236ae.js` - 23.4 KB
- `en.33395.85f81a834025977ed74f.js` - 23.3 KB
- `line-tool-note.6a1f62402d728885d334.js` - 22.9 KB
- `88481.63aa52098b94bc6c7196.css` - 22.9 KB
- `get-error-card.e17d5c82985ce2daa74b.js` - 22.9 KB
- `line-tool-parallel-channel.9238fe64ede3c503c691.js` - 22.9 KB
- `line-tool-brush.7f0dd1851aa2afaecec7.js` - 22.8 KB
- `line-tool-volume-profile.65012e1627afd9afb605.js` - 22.4 KB
- `line-tool-fib-channel.e577979b92e32df7eeca.js` - 22.3 KB
- `line-tool-fib-circles.cef2ece7357ab9cdfced.js` - 22.2 KB
- `line-tool-callout.b5bd9dc40e80565107ff.js` - 22.1 KB
- `change-interval-dialog.221ea61c3d797122dd08.js` - 22.0 KB
- `line-tool-fib-speed-resistance-arcs.99e53fb008e061235c89.js` - 21.9 KB
- `line-tool-bars-pattern.5c715448d3b0631a1977.js` - 21.7 KB
- `3848.0ee5d542b1ee389bbbad.js` - 21.5 KB
- `line-tool-text-note.9440d3a5cf6c57f6a552.js` - 21.3 KB
- `line-tool-ghost-feed.543d112adc40cefae622.js` - 21.2 KB
- `line-tool-fib-timezone.c3d5869e032b30ce3156.js` - 21.0 KB
- `23611.c3bc409adb6543095df2.css` - 20.0 KB
- `data-export-dialog.7588a018d8546117ddf7.js` - 19.9 KB
- `72141.d817f4be3b1185d0ef4e.js` - 19.7 KB
- `news-description-dialog.63c7829b8b507905b71c.js` - 19.5 KB
- `line-tool-comment.e9fabe400b3835c8fcc6.js` - 19.4 KB
- `line-tool-arc.f7e29cec28c2cdf2bb8c.js` - 19.4 KB
- `96212.02df0850528492c3a53c.css` - 19.0 KB
- `chart-floating-tooltip-activation-hint.9d7b7fdbce2281fb5f7f.js` - 18.9 KB
- `34108.1bca3be3c8e7f3dedc9a.css` - 18.4 KB
- `92368.cf0978b5fbe5b167c320.js` - 18.4 KB
- `48684.a4fdab8dd8879ce77c24.js` - 18.4 KB
- `study-pane-views.a802d315594a5819cfe4.js` - 17.6 KB
- `line-tool-rotated-rectangle.724127a5654243354178.js` - 17.5 KB
- `line-tool-poly-line.0297a19ca72009777f2f.js` - 17.5 KB
- `34890.aec4abd5936b27905435.js` - 17.4 KB
- `line-tool-image.428a5950fe3d7181a7e4.js` - 17.3 KB
- `line-tool-text.62d4fbb1f6a575c13b4e.js` - 17.3 KB
- `43631.13775bc2d3c6002c251a.js` - 16.8 KB
- `leverage-dialog.1828f64697092dc74985.js` - 16.5 KB
- `line-tool-5points-patterns.2c9c59848d0051524fec.js` - 16.3 KB
- `line-tool-regression-trend.154e91692cf55c23ce83.js` - 16.3 KB
- `13572.a109dd53c63fd43d3e6c.css` - 16.1 KB
- `21796.c8f66f71bf2472421337.js` - 16.0 KB
- `line-tool-rectangle.a718d1a2a90f9ec2da49.js` - 15.9 KB
- `line-tool-path.ef4de2f9cd4b87098189.js` - 15.9 KB
- `26129.1f3eeee2f63beaf97480.css` - 15.7 KB
- `user-defined-bars-marks-tooltip.fd8c01e2b6e1425faa64.js` - 15.6 KB
- `14101.6d212e3b45a6960d59dc.css` - 15.6 KB
- `59313.83693c711b184b6ffe13.js` - 15.5 KB
- `delete-locked-line-confirm-dialog-content.ba4d14a3d32bd4c8be28.js` - 15.4 KB
- `99654.f0f1a13a325ccfd447db.css` - 15.3 KB
- `trading-custom-sources.31896f9be11623206f9d.js` - 15.2 KB
- `80547.f5113b405d05229bb4e9.css` - 15.1 KB
- `line-tool-triangle.9eb3d9103892965321c2.js` - 15.1 KB
- `line-tool-time-cycles.4536cd0e5ee7d61b0b3e.js` - 14.8 KB
- `67414.28d251a8b42ea392b685.js` - 14.3 KB
- `study-property-pages-with-definitions.a7513ec9e6899f12e2db.js` - 14.3 KB
- `chartapi-local-transport-worker.3c2c91747b6ab36408c9.js` - 14.2 KB
- `40415.cbf4dbe9935aeef16572.js` - 14.1 KB
- `82717.c1008e2891e253d19567.js` - 13.9 KB
- `56884.bf579e1d6e4670a684f8.js` - 13.6 KB
- `line-tool-fib-speed-resistance-fan.312aa1357dae2bcdd7e8.js` - 13.4 KB
- `46636.72b51135980e6a0b8d91.js` - 13.2 KB
- `70976.4ad18823c8aecdd4ea3c.js` - 13.1 KB
- `27150.4c7d909ed30145674206.js` - 13.1 KB
- `line-tool-ellipse.eccb4576e03201d6db11.js` - 13.1 KB
- `line-tool-fib-spiral.08a5227fde9bee3961a8.js` - 12.9 KB
- `45083.12589e5b0fb74bdc6d7d.js` - 12.9 KB
- `line-tool-head-and-shoulders.937b785d40b531e471a0.js` - 12.9 KB
- `65179.89ffd846e55a901ae8f6.css` - 12.7 KB
- `create-confirm-dialog.a2006e0de1e29b62bfcc.js` - 12.7 KB
- `new-confirm-inputs-dialog.c45006b649c1db5ac308.js` - 12.6 KB
- `line-tool-gann-complex.42aa7b4985dd78de1c52.js` - 12.4 KB
- `98723.bd905d0c69e39402d730.js` - 12.2 KB
- `19655.c1fb4c9b1e3d82d5ed12.js` - 12.2 KB
- `68636.503a24640c50c4b34b76.js` - 12.1 KB
- `48370.0828d03153c1c5c2aa85.js` - 12.1 KB
- `90497.fa9564cb3b6e2d9a12e1.js` - 12.1 KB
- `13154.6ddd98d7dcea62035b00.css` - 12.1 KB
- `68477.3dbff856e3d2aa484db0.js` - 12.0 KB
- `76162.3457d5b38228effcc4aa.js` - 11.9 KB
- `lt-pane-views.290420bf134be087fa1c.js` - 11.9 KB
- `en.5820.405fc878e42b07d81ac3.js` - 11.8 KB
- `49860.11fe7e8fda3019aac1af.css` - 11.8 KB
- `61263.c96bbace7475d92ed396.js` - 11.8 KB
- `95957.d8fb552d06d709785dd5.js` - 11.8 KB
- `79051.a101635a58d19e977edf.css` - 11.8 KB
- `84139.fc0fd68850ab07ffb0f0.js` - 11.7 KB
- `69356.034491256343a71d1338.js` - 11.7 KB
- `64895.5b3764a7f6c5635cc3f4.css` - 11.5 KB
- `line-tool-flag-mark.31607dc259e86665e53e.js` - 11.5 KB
- `compare-model.082feebb40b8a7cdd4e8.js` - 11.3 KB
- `line-tool-execution.b8072bcaf6dcefd0981b.js` - 11.2 KB
- `56327.9998332e0e0876b3813f.js` - 11.2 KB
- `45372.41dffcb3106e86ba96d0.js` - 11.0 KB
- `83495.6b26b24b92679545f513.css` - 10.9 KB
- `21998.c529d28bb88f626be506.css` - 10.7 KB
- `89001.829fd6650aa2462f1dcb.js` - 10.6 KB
- `line-tool-trend-line.c43a453caed86c1496cb.js` - 10.6 KB
- `line-tool-vertical-line.0d1062eb23959ca667fe.js` - 10.5 KB
- `88909.e699cd8cd9e1ecbf59eb.js` - 10.4 KB
- `line-tool-triangle-pattern.c213051ee0b1570f34c3.js` - 10.3 KB
- `79796.d8e3346e307bba64b1dd.js` - 10.2 KB
- `svp-style-property-definitions.2b839302edece3914ae7.js` - 10.2 KB
- `67067.23831f029bbc042bf2b7.js` - 10.0 KB
- `89448.23831f029bbc042bf2b7.js` - 10.0 KB
- `line-tool-abcd.de71de3b31f9ef78f6ac.js` - 10.0 KB
- `chart-warning-hint.fdbea118954642930309.js` - 10.0 KB
- `line-tool-horizontal-ray.b3f596147059dd431412.js` - 9.9 KB
- `symbol-search-dialog.5cd08c40c82fcf89fda1.js` - 9.7 KB
- `close-position-dialog.c8e5e830f5aa753ae7c5.js` - 9.5 KB
- `8391.fc5512d964544879569e.css` - 9.4 KB
- `48879.5d96a5858d1146f88120.js` - 9.3 KB
- `line-tool-three-drivers.8813289074947f7d116b.js` - 9.2 KB
- `69559.0bce939d61e74dfbea51.js` - 9.1 KB
- `series-icons-map.e6c8a588f9affa59f2a5.js` - 8.9 KB
- `en.53204.45313aea28a4c461efba.js` - 8.8 KB
- `line-tool-disjoint-channel.16933ced76b57389870d.js` - 8.7 KB
- `line-tool-horizontal-line.59f442d8499d6db7900d.js` - 8.7 KB
- `line-tool-arrow-marker.fbe9f114117c6ed12395.js` - 8.7 KB
- `line-tool-cross-line.804f3a69f1c5a270a9d5.js` - 8.6 KB
- `library-studies.1b9f06c4cf461192c2ca.js` - 8.5 KB
- `59164.2a3b14bf028e02f6ebf1.css` - 8.4 KB
- `line-tool-flat-bottom.6b3c9402445798bd64bc.js` - 8.4 KB
- `export-data.0368b8eeac1abe4e09fb.js` - 8.3 KB
- `line-tool-price-note.7c3a0b0876f5c997a00b.js` - 8.3 KB
- `chart-screenshot-hint.33c3f433eaf4086e4b2f.js` - 8.3 KB
- `9029.18731768bfae20e6e043.css` - 8.3 KB
- `67149.4e6a26254668ee6eebfe.css` - 8.2 KB
- `simple-dialog.0172e1045d59196d9ff3.js` - 8.1 KB
- `31466.820a2164987972417e62.css` - 8.0 KB
- `line-tool-trend-based-fib-extension.9975824eff34a09efaf6.js` - 8.0 KB
- `chart-event-hint.745675ddc3e64d02df0f.js` - 7.8 KB
- `line-tool-bezier-cubic.60501ff178fdb779224b.js` - 7.7 KB
- `93768.7dba7e41aabe08bfbd8b.css` - 7.6 KB
- `position-widget.e054a14a1e33c763be04.js` - 7.5 KB
- `line-tool-arrow-mark.a098cb003bbdcd45bf2b.js` - 7.5 KB
- `line-tool-gann-fixed.962b2cfc651db857f944.js` - 7.5 KB
- `3941.e2495691cea17b3a81c2.css` - 7.5 KB
- `9402.eb1043bc259f708dffde.css` - 7.3 KB
- `line-tool-gann-fan.879df45aa2f9777a8da1.js` - 7.2 KB
- `line-tool-fib-retracement.3e150ac7bd53fc0a0d68.js` - 7.2 KB
- `82458.31baac01ee18eafdb6d9.css` - 7.2 KB
- `line-tool-fib-wedge.228dac3c59e9fbe8733a.js` - 7.0 KB
- `svp-study.31bb7fde0d1251c31a2c.js` - 6.9 KB
- `37679.416d490b64ecc481d322.js` - 6.7 KB
- `snackbar-manager.6a05c1be2c87eefba149.js` - 6.6 KB
- `54991.061033bf360c88fd0d2c.css` - 6.6 KB
- `78404.d50e93ef43c184a513ef.css` - 6.5 KB
- `line-tool-circle.0c1681f97956856be791.js` - 6.5 KB
- `57167.f6ca0aff907abce44b86.css` - 6.2 KB
- `75895.5f76ed5f1340d2c4e911.css` - 6.1 KB
- `41338.f700160e2fe9c22e3cb4.css` - 6.0 KB
- `symbol-list-service.2bd6361c0b984a5a7b08.js` - 5.9 KB
- `84438.a63ec1aed864a9ae75b2.css` - 5.9 KB
- `trading-bottom-widget-model.a4eb756631d72e3a9033.js` - 5.8 KB
- `89903.8528f7f8e5ce9baddff8.css` - 5.8 KB
- `error-renderer.d76901cac821eafc0eb3.js` - 5.6 KB
- `54339.b7c132a1c974519f3492.css` - 5.5 KB
- `10622.ec5f9ca5015932eabdbe.css` - 5.5 KB
- `89758.0fb4574cacec16f6365d.css` - 5.5 KB
- `36852.a2f3205f62256edc26e4.css` - 5.5 KB
- `56405.876f6d26edf0550911c7.css` - 5.4 KB
- `context-menu-renderer.22afcc8deff792d273fb.js` - 5.4 KB
- `10338.b44399cac82c4859964f.css` - 5.4 KB
- `44320.13cfa001f3aa22a2af22.css` - 5.3 KB
- `lt-property-pages-with-definitions.809e12d0ab27fb3cae57.js` - 5.3 KB
- `line-tool-price-label.33e284d884fddc5b85b0.js` - 5.2 KB
- `line-tool-templates-list.d8ad70610c8e32f40cd0.js` - 5.2 KB
- `58369.ed3701a7b166f3730412.css` - 5.1 KB
- `98087.a833cb9c1748e8cce91b.css` - 5.1 KB
- `en.30131.73c39fd94467dabbf0d8.js` - 5.1 KB
- `25087.a04403ff27bc3f572cb6.css` - 5.0 KB
- `en.65388.81d6df2381a1aa430c65.js` - 4.9 KB
- `83306.1dca09092938f827f979.css` - 4.9 KB
- `16230.90377f7d5946cf3254f0.css` - 4.8 KB
- `44524.05dc2f4593f90e716165.css` - 4.8 KB
- `57801.654bee0e10336602f231.css` - 4.8 KB
- `en.1466.5db9c609bac9cd1782c8.js` - 4.8 KB
- `90899.7cd01e5a26ae39f3c94d.css` - 4.5 KB
- `line-tool-projection.7bc994c942886232cb09.js` - 4.5 KB
- `en.1265.8ccf76dcd03b84c59eb3.js` - 4.5 KB
- `41183.1a009fa1d01061a98f5a.css` - 4.4 KB
- `2714.64466377bab5def68be9.css` - 4.3 KB
- `trading-bottom-widget.44b5ddbf6adcd40d0bdb.js` - 4.3 KB
- `en.27543.b3bb1e4e3aea6350422d.js` - 4.3 KB
- `2303.bb8a244051e6f1d64fbe.css` - 4.3 KB
- `en.7128.9f73eb83d223c12b3b10.js` - 4.1 KB
- `chart-text-editor-renderer.036fbaf336592605dcb5.js` - 4.0 KB
- `en.49856.e175769508cf2398d566.js` - 4.0 KB
- `26830.b84c3ea44d35ef8d350a.css` - 4.0 KB
- `82945.75517df599dca33ff8d3.css` - 4.0 KB
- `38606.954443c370709613005c.css` - 4.0 KB
- `price-scale-mode-buttons-renderer.d05664a7b382949e4426.js` - 3.9 KB
- `en.88955.14fee9e3f48655f562fb.js` - 3.9 KB
- `37704.389d13ad4b11d2adf11e.css` - 3.9 KB
- `30079.33e945a699bb69b13311.css` - 3.8 KB
- `en.7405.09bc1d9e18ea1900fcd2.js` - 3.8 KB
- `en.18619.ba055ee27307f3b9e537.js` - 3.8 KB
- `96324.482c20c00a5fe740cf75.css` - 3.7 KB
- `59830.736f471a8d64a8122fd8.css` - 3.7 KB
- `68232.4b4caedd0dd3ba7f0d60.css` - 3.6 KB
- `61660.0a4c2670a85256f38a95.css` - 3.5 KB
- `take-chart-image-impl.13879af920b2ce771630.js` - 3.4 KB
- `line-tool-sine-line.87d2da226cd2bdba7043.js` - 3.3 KB
- `line-tool-cyclic-lines.b7ed15d17211b1f1751e.js` - 3.3 KB
- `84683.a72e32636db96169cf3b.css` - 3.3 KB
- `39216.1298ac1329bbc7ca43d1.css` - 3.3 KB
- `series-pane-views.d7ac329cb1c973b703fe.js` - 3.2 KB
- `49937.8b3e95b82341d9611b00.css` - 3.2 KB
- `chart-toolbar-hosts.d03b1facacc52f9a520c.js` - 3.2 KB
- `83163.51c3f00c9e3db3000676.css` - 3.1 KB
- `48008.04fb624b087215e8155b.css` - 3.1 KB
- `custom-themes-api.8790da25ec9368dcbc1b.js` - 2.9 KB
- `en.87399.543376d7a960fd3407a2.js` - 2.9 KB
- `4906.ad41670b1348a08881da.css` - 2.8 KB
- `tablecontext-menu.a14203c01b50b00c3ded.js` - 2.8 KB
- `7329.102a845eb3e665297afa.css` - 2.8 KB
- `12259.abf4f1d12d87d8943f05.css` - 2.8 KB
- `line-tool-bezier-quadro.c192f111b72e997f51e7.js` - 2.7 KB
- `line-tool-icon.2d08610fe54e2e4dd75b.js` - 2.7 KB
- `52392.ea48ad7f58e777978a08.css` - 2.7 KB
- `cancel-order-dialog.22d34314bb197701ed6b.js` - 2.7 KB
- `4414.af48d79c7dde7ec732cc.css` - 2.6 KB
- `footer-widget-tab-model.35d65b1ea94ec90fc9d9.js` - 2.6 KB
- `77330.0f1f9782c132112caad8.css` - 2.6 KB
- `99762.3d1860cb67640454df1d.css` - 2.6 KB
- `74916.767219283c65f4d4ca6e.css` - 2.6 KB
- `40141.dd980c19aaa03c25b673.css` - 2.5 KB
- `trading-informer.0165c37687aa98fb63d6.js` - 2.5 KB
- `50194.56211227b5c7572f76bf.css` - 2.5 KB
- `71339.3f4a02a879146f8f2b7a.css` - 2.5 KB
- `en.7200.46441ac36144f108358b.js` - 2.4 KB
- `88362.04a88e4bfb1639a0278f.css` - 2.4 KB
- `11828.0a273bafc5de50a0d21d.css` - 2.3 KB
- `chart-storage-library-http.19b22e3b1abe2663c017.js` - 2.3 KB
- `trading-widget-controller.7eb6586e3f33cabfa08b.js` - 2.3 KB
- `96007.5401613eef1269f79270.css` - 2.2 KB
- `18247.bde0741efc1b953b660c.css` - 2.1 KB
- `34212.e9be9a733e114730a4ea.css` - 2.0 KB
- `65560.b6860e084797b596878a.css` - 2.0 KB
- `line-tool-sticker.a3b7c63dd60c0516a999.js` - 2.0 KB
- `95392.9770e63882df25e358b4.css` - 1.9 KB
- `24270.ab6731b698a8c2854a90.css` - 1.8 KB
- `17422.0520fff7c31fe8801818.css` - 1.6 KB
- `chart-storage-external-adapter.f66fc93ad3276ae1b1a2.js` - 1.6 KB
- `34488.f97994db111a53ea03f8.css` - 1.6 KB
- `en.5015.b53b530c90b196f6d4cd.js` - 1.6 KB
- `81.4a80a9a54ef87d7818e9.css` - 1.6 KB
- `5578.a98f6c1a0c91832a9f9b.css` - 1.5 KB
- `94533.402222741a8b798b736c.css` - 1.5 KB
- `91135.3fc7c4054eef690f29a2.css` - 1.5 KB
- `14825.13c37c766e1a9b4f0e7d.css` - 1.5 KB
- `3102.7dc4fcfada6a24241b3e.css` - 1.5 KB
- `take-chart-snapshot.9d9de92a25ac0007025e.js` - 1.5 KB
- `20750.76948764014ae1d4ccfb.css` - 1.4 KB
- `en.62671.bbd212abacce1390b4df.js` - 1.4 KB
- `1512.e1842b446f176935b592.css` - 1.4 KB
- `72542.0a7ad7fb9e545c156772.css` - 1.4 KB
- `35618.044a915e30e41f121560.css` - 1.4 KB
- `31605.8ca28d23ac212bfc81fd.css` - 1.3 KB
- `currency-label-menu-events.b073602e2a3fd44e3fe1.js` - 1.3 KB
- `74314.2169aff053b980a2f6a9.css` - 1.3 KB
- `44106.c1641629d36ea5a66e1b.css` - 1.3 KB
- `en.43360.d790c41b4f6c1f82ab66.js` - 1.2 KB
- `80761.db8bf78f60186086d300.css` - 1.2 KB
- `21376.5e5765eb13de42316c5c.css` - 1.2 KB
- `37757.224ef4071e70367217d2.css` - 1.2 KB
- `62070.ea9cf712a86d2e1f5bdd.css` - 1.2 KB
- `62423.adbcc68c89dcb5a4c073.css` - 1.1 KB
- `spinner-renderer.cb052c0ee64d8a4cefcc.js` - 1.1 KB
- `82046.664ca0fd4260a48c75b6.css` - 1.1 KB
- `favorite-drawings-api.580eb1d43954e5ee8711.js` - 1.1 KB
- `30250.58f93e212cb09081e110.css` - 1.1 KB
- `86605.18630b9059783b2b3e56.css` - 1.0 KB
- `show-theme-save-dialog.3239b54996d68589b05f.js` - 1.0 KB
- `49050.2927a177231fdd0e24c1.css` - 1.0 KB
- `11471.2612bd68c3f1b1e4c9c1.css` - 0.9 KB
- `favorite-indicators.8b5f9d1f637f33dd6e25.js` - 0.9 KB
- `57998.ce9f57dcc3a8cecf5363.css` - 0.9 KB
- `88359.a8626987fccdfcd08c26.css` - 0.9 KB
- `88550.6f8e4ae85baedab9fe11.css` - 0.9 KB
- `4388.9f1dad97f4d5d9f54011.css` - 0.9 KB
- `51360.e4b5d87cf4c933a8b0c4.css` - 0.9 KB
- `61483.152c78f4d708c449032c.css` - 0.8 KB
- `48422.d11382368a1a7b18c0a8.css` - 0.8 KB
- `19759.a1a54282f0bf941cd197.css` - 0.8 KB
- `en.71882.c8681490f6dcd3e21aa5.js` - 0.8 KB
- `63898.94038dc57c94ba404997.css` - 0.8 KB
- `en.3171.dfb7921aedc8648bde8c.js` - 0.8 KB
- `13312.c829c52fed259855bb96.css` - 0.8 KB
- `51482.19809a942e8aa9a63c29.css` - 0.8 KB
- `close-position-dialog-renderer.7c2d77bfa720a051f005.js` - 0.8 KB
- `64471.a6fa8054764eb3bf905b.css` - 0.7 KB
- `8422.34884beb8e6dc4c6c0b1.css` - 0.7 KB
- `2686.ea5edf5630b27466b9e9.css` - 0.7 KB
- `28063.c0520c092af0beac94ec.css` - 0.7 KB
- `35571.506d23fdb036a8d55091.css` - 0.7 KB
- `en.98713.f39246bd8ac14757806c.js` - 0.7 KB
- `en.40998.994ed5bf9f64f0443567.js` - 0.7 KB
- `en.689.f4c744d3cbbb96df4d2b.js` - 0.7 KB
- `36508.6260edb64eccb3c25045.css` - 0.7 KB
- `65088.b4010b0c6d5d3a979fc7.css` - 0.7 KB
- `4659.46dca4bcbd24784a0549.css` - 0.6 KB
- `chart-paste-line-tool-hint.88d7eee69092d84d2fa3.js` - 0.6 KB
- `en.40528.289cbeb8632c78beb058.js` - 0.6 KB
- `72212.684ef68f5dc8a5da1bc9.css` - 0.6 KB
- `en.86841.030686b208b9acf00062.js` - 0.6 KB
- `32332.8ea91cee73682f646b90.css` - 0.6 KB
- `38782.90818d73e0e3a9a9fe2a.css` - 0.6 KB
- `9265.b3d901362a0c52a438b6.css` - 0.5 KB
- `base-widget-controller.172ca06607af7d42641b.js` - 0.5 KB
- `en.4286.237c915457d0fb083dac.js` - 0.5 KB
- `98828.e96cf96d3af1a96a1af1.css` - 0.5 KB
- `en.2414.e1f4510bec41ed1e1d58.js` - 0.4 KB
- `10913.e6b89cd8ac0283e589d5.css` - 0.4 KB
- `63131.a259683193e83fed9975.css` - 0.4 KB
- `44347.d605999bdb080f50f4f5.css` - 0.4 KB
- `17637.a9e9932a52029d478a5d.css` - 0.4 KB
- `32778.8da44553c51a359c2d73.css` - 0.4 KB
- `47560.17b6ebdaa2ecdadf8611.css` - 0.4 KB
- `15922.3d436ae3796ad75c4da0.css` - 0.4 KB
- `en.19610.ea8dfc03c8fd4a489257.js` - 0.4 KB
- `ichart-storage.5b357ee33552f32f878f.js` - 0.3 KB
- `86444.96170c34703f8dc5e5b0.css` - 0.3 KB
- `58143.e9e795681f15b8169340.css` - 0.3 KB
- `50442.4305e109815882b8e815.css` - 0.3 KB
- `91878.72f54995aa960fe8d226.css` - 0.3 KB
- `trading-custom-widgets.ec965a847eb643229c06.js` - 0.3 KB
- `30148.072e990c76641068d8e3.css` - 0.3 KB
- `79985.c6ced20f773b5e865c0d.css` - 0.3 KB
- `16794.ce10d1fa8566fbfe2832.css` - 0.2 KB
- `en.65331.f22c4bb9be3a654f4861.js` - 0.2 KB
- `52320.e345ed752d3a20d19467.css` - 0.2 KB
- `en.22510.93c834b721d7e0074d97.js` - 0.2 KB
- `en.14622.e092a3fe139ca2adec1b.js` - 0.2 KB
- `37254.33d2a3745af497e3da5d.css` - 0.2 KB
- `94106.4b4e097a303d21bc9781.css` - 0.1 KB
- `hammerjs.893a4582205c6a42b499.js` - 0.1 KB
- `en.3107.46276cdd91e1e512a190.js` - 0.1 KB
- `en.44497.abf4d0d1445b28d3e718.js` - 0.1 KB
- `en.24811.137ba51189d8685af984.js` - 0.1 KB
- `en.5538.a7e6a9b9bd4edb885f75.js` - 0.1 KB
- `72260.31d6cfe0d16ae931b73c.css` - 0.1 KB
- `3530.4ef03c26d82228d9a0d6.css` - 0.1 KB
- `15632.95f89f591a0ac8d41de2.css` - 0.1 KB
- `66332.d7c0570b5867420ef66d.css` - 0.1 KB
- `71161.15e51a559b9f6ab0f065.css` - 0.1 KB
- `2259.e182689b680781702ca7.css` - 0.1 KB
- `94.b7068e8cee0998ee046b.css` - 0.1 KB
- `32970.0fc88fa63c054a8d7684.css` - 0.1 KB
- `44564.2229173bf4d674484637.css` - 0.1 KB
- `83895.776b91aa4c068db95100.css` - 0.1 KB
- `40582.3d2cba3f093e28ed7aab.css` - 0.0 KB
- `69650.7c57c98933b8cfd3f8e7.css` - 0.0 KB
- `80238.ae9f3d4e5696f5d119a7.css` - 0.0 KB
- `92210.174496dbf62bc90db59a.css` - 0.0 KB
- `75592.429748f4bb7f0e400883.css` - 0.0 KB

### 2.4 UI changes we own (serve-time + injected)

| file | what it changes |
|---|---|
| `patches.js` | serve-time find/replace over the app chunks: feature flags, paywall/regwall, study limits, marketing pixels, watchlist caps, scanner hosts |
| `serve.js` | serves + splices the page: layout, watchlist, `window.__LOCAL_SETTINGS__`, identity stubbing, host rewrites |
| `www.goat.com/style-overlay.js` | extra CSS applied over the app chrome |
| `www.goat.com/theme-purple.css` | purple theme |
| `www.goat.com/theme-selector.js` | theme switching |
| `www.goat.com/hide-publish.js` | hides the publish surface |
| `www.goat.com/local-gsi.js` | no-op shim for the Google sign-in script |
| `www.goat.com/native-builtin-bridge.js` | bridges built-in studies into the local engine |
| `app-local/app-local-engine.js` | in-page engine: binds the socket, intercepts `create_study`, computes mapped studies in the worker |

### 2.5 UI assets

- `_DataURI/` - 36 files, 0.1 MB
- `static/` - 1 files, 0.0 MB
- `s3-symbol-logo.goat.com/` - 54 files, 0.1 MB

## 3. Database layer

### 3.1 Database files

| file | size | notes |
|---|---:|---|
| `data/cloud.db` | 70.4 MB | live cloud db (users, resources, bars, study cache) |
| `data/backup-import-2026-11-24T14-23-05-821Z/cloud.db` | 42.8 MB | import snapshot |
| `data/backup-import-2026-11-24T14-02-53-344Z/cloud.db` | 42.7 MB | import snapshot |
| `data/backups/cloud-2026-11-24T12-27-13.db` | 41.5 MB | manual backup |
| `data/backups/cloud-2026-11-24T12-24-29.db` | 20.3 MB | manual backup |
| `data/backups/cloud-2026-11-24T12-07-38.db` | 0.6 MB | manual backup |
| `backups/cloud-20261124-125721.db` | 0.6 MB | manual backup |
| `data/p0-check.db` | 0.4 MB | checkpoint db |

### 3.2 Schema

- `app-local/db/schema.sql` - sqlite schema (source of truth, 7,158 B)
- `app-local/db/schema.postgres.sql` - postgres variant (3,395 B)
- `app-local/db/index.js` - db open/migrate/query layer
- `handoff/fixtures/db/schema.sql`, `backups/engine-return-2026-11-29/app-local/db/schema.sql` - copies

Tables (11): `schema_meta`, `users`, `sessions`, `resources`, `scripts`, `script_versions`, `drawings`, `blobs`, `bars`, `bar_meta`, `study_cache`
Indexes: `sessions_user`, `resources_owner_type`, `drawings_owner_layout`, `bars_by_time`, `bars_cover`

### 3.3 JSON stores that act as tables

- `data/chartStorage.json` - 43340.1 KB
- `data/layouts.json` - 159.1 KB
- `data/goatScripts.json` - 466.3 KB
- `data/chartThemes.json` - 15.5 KB
- `data/drawingTemplates.json` - 38.7 KB
- `data/settings.json` - 44.5 KB
- `layout-store.json` - 104.0 KB
- `chart-storage-store.json` - 0.2 KB
- `settings-store.json` - 25.5 KB
- `watchlists.json` - 6.0 KB

## 4. Server layer

### 4.1 Processes

| file | port | role |
|---|---|---|
| `serve.js` | 8288 | HTTP server: serves the mirrored app, applies `patches.js` at boot, splices page state, implements the cloud API, chart storage, alerts, scanner, symbol search |
| `wsproxy.js` | 8290 | WebSocket reverse proxy: re-originates the socket as the vendor origin, speaks the `~m~` frame codec, folds custom intervals via `goat-agg.js` |

### 4.2 Root server-side modules

| file | size | header comment / role |
|---|---:|---|
| `build-goat-engine-bundle.cjs` | 0.8 KB | build-goat-engine-bundle.cjs - rebuild the browser IIFE bundle of goat-engine. |
| `ctx-chunks.js` | 0.6 KB |  |
| `dump-runtime.js` | 0.3 KB |  |
| `fetch-archived-bundles.mjs` | 1.5 KB | Fetch the exact old-build Monaco chunks from the Internet Archive and place |
| `fetch-live-chunks.mjs` | 0.9 KB | Download live-build chunks into the mirror under the exact filenames the |
| `find-chunks.js` | 0.9 KB |  |
| `goat-agg.js` | 107.4 KB | Goat chart-protocol aggregator for custom intervals. |
| `goat-engine-bridge.mjs` | 2.8 KB | goat-engine-bridge.mjs - first integration step of goat-engine v8 into this build. |
| `goat-local.js` | 17.1 KB | goat-local.js - the mirror's own Goat script store + compiler. |
| `goat-pub.js` | 4.5 KB | goat-pub.js - register public / community Goat scripts (published scripts). |
| `goat-v4.js` | 17.1 KB | goat-v4.js - normalize legacy Goat source (v1-v4) to v5 so Goats can compile it. |
| `goat-ws.js` | 5.1 KB | Minimal RFC 6455 frame codec + Goat `~m~` message codec. |
| `heavy-swap-node.cjs` | 17.5 KB | heavy-swap-node.cjs - heavy stress of the goat-engine v8 swap (node side). |
| `inv-feed.js` | 20.7 KB | Investing.com feed adapter for the chart data socket. |
| `inv-provider.js` | 7.1 KB | Investing.com second data provider - Phase 1 (standalone, no mirror wiring). |
| `inv-ws-smoke.cjs` | 4.5 KB | Live smoke test for the investing data provider, over the real chart socket. |
| `patches.js` | 54.1 KB | Local override / patch layer for the mirrored Goat app. |
| `probe-answers.mjs` | 11.9 KB | probe-answers.mjs - empirical answers to four questions about the swapped |
| `probe-parity-all.cjs` | 5.4 KB | probe-parity-all.cjs - classify every old-Goats vs v8 facade diff across the |
| `probe-stream-dbg.mjs` | 2.9 KB |  |
| `resolve-chunks.js` | 0.8 KB |  |
| `serve.js` | 150.0 KB | Local static server for the mirrored Goat app build. |
| `store.js` | 5.2 KB | store.js - the single persistence API for the whole mirror. |
| `symbols-api.js` | 16.5 KB | Local watchlist API for the mirrored Goat app. |
| `wsproxy.js` | 29.6 KB | Local WebSocket reverse proxy for the mirrored Goat app. |
| `_stdlist.js` | 0.9 KB |  |

### 4.3 `serve.js` internal route index

`serve.js` is one file (no framework). Route decisions, in code order:

- L34 `function cloudDb() `
- L105 `function rewrite(text) `
- L136 `function send(res, code, body, type) `
- L148 `function proxyUpstream(hostname, req, res, upstreamPath, label) `
- L208 `function invRowToSearchRow(r) `
- L242 `function invSearchFor(text) `
- L264 `function proxySymbolSearch(req, res, upstreamPath) `
- L335 `function serveSymbolLogo(req, res, rawBase) `
- L400 `function serveChartImage(req, res, pathname) `
- L471 `function uploadOwner(req) `
- L475 `function handleUploadGenerateLink(req, res) `
- L505 `function handleImageUpload(req, res) `
- L550 `function serveCapturedScan(res, marketPath) `
- L566 `function proxyScannerScan(req, res, pathname) `
- L613 `function readGoatStorage() `
- L619 `function readGoatRegistry() `
- L625 `function writeGoatStorage(obj) `
- L628 `function readRequestBody(req) `
- L640 `function multipartField(body, name) `
- L666 `function readRequestBuffer(req) `
- L677 `function multipartBufferField(body, contentType, name) `
- L692 `function handleSnapshotUpload(req, res) `
- L715 `function handleSnapshotShare(req, res, pathname) `
- L724 `if (/\/s\/?$/.test(pathname)) {`
- L751 `function buildGoatMetaInfo(wireNs, rid, ver, entry) `
- L850 `async function handleGoatStorage(req, res, pathname) `
- L896 `function sanitizeResolution(v) `
- L900 `function sanitizeStoredIntervals(store) `
- L919 `function handleSaveSettings(req, res) `
- L946 `function readChartStorage() `
- L949 `function writeChartStorage(store) `
- L952 `function chartStorageKey(pathname, query) `
- L961 `function filterChartStorageBySymbol(payload, symbol) `
- L994 `function mergeChartStorage(existing, incoming) `
- L1014 `function jsonReply(res, payload) `
- L1047 `function completeAlert(data) `
- L1101 `function stampChartResolution(data, res) `
- L1118 `function conditionPrices(data) `
- L1130 `function syncAlertText(prev, next) `
- L1150 `function dbAlertsFor(ownerId) `
- L1173 `function templateOwner(db) `
- L1185 `function templateView(row) `
- L1196 `function templateData(body, previous) `
- L1206 `function handleStudyTemplates(req, res, pathname) `
- L1314 `function rebuildEngineAlerts() `
- L1322 `function refreshOwnerAlerts(ownerId) `
- L1331 `function warmAlertEngine() `
- L1339 `function ownerOfAlert(alertId) `
- L1349 `function pushToPage(channel, text) `
- L1362 `function newFireId() `
- L1368 `function onAlertFire(alert, fire) `
- L1426 `function alertFacade(req, res, pathname) `
- L1615 `function handleChartStorage(req, res, pathname, query) `
- L1749 `function readLayouts() `
- L1752 `function writeLayouts(store) `
- L1757 `function parseMultipart(buf, boundary) `
- L1779 `function decodeField(field) `
- L1788 `function readCapturedMyCharts() `
- L1795 `function listLayouts() `
- L1832 `function handleChartSave(req, res) `
- L1877 `function handleChartCount(res) `
- L1882 `function handleChartDelete(req, res) `
- L1903 `function handleChartClone(req, res, uid) `
- L1952 `function readThemes() `
- L1956 `function writeThemes(store) `
- L1960 `function handleThemeSave(req, res) `
- L1986 `function handleThemeRemove(req, res) `
- L2019 `function readDrawingTemplates() `
- L2023 `function writeDrawingTemplates(store) `
- L2026 `function drawingTemplateNames(tool) `
- L2030 `function readMultipartFields(req) `
- L2051 `function handleDrawingTemplateSave(req, res) `
- L2066 `function handleDrawingTemplateRemove(req, res) `
- L2085 `function baseInitData() `
- L2102 `function handleChartJson(res, uid) `
- L2123 `function parseJsonObject(str) `
- L2136 `function normalizeStudyMetaInfoMap(map) `
- L2168 `function spliceInitData(html, layout) `
- L2201 `function readWatchlistDocument() `
- L2230 `function spliceWatchlist(html) `
- L2315 `function spliceLocalSettings(html) `
- L2337 `function proxyEconomicCalendar(req, res, pathname) `
- L2345 `function finish(status, ctype, buf) `
- L2357 `function fallback() `
- L2412 `if (cloudApi && pathname.startsWith('/api/cloud/')) {`
- L2425 `if (pathname === '/api/local/tick' && req.method === 'POST') {`
- L2446 `if (pathname === '/api/local/engine' && req.method === 'GET') {`
- L2456 `if (pathname === '/api/local/bars' && req.method === 'GET') {`
- L2488 `if (pathname === '/api/local/study-cache' && (req.method === 'GET' || req.method === 'POST')) {`
- L2552 `if (pathname === '/savesettings/' && req.method === 'POST') {`
- L2559 `if (pathname === '/snapshot/' && req.method === 'POST') {`
- L2562 `if (pathname.startsWith('/x/')) {`
- L2565 `if (pathname.startsWith('/www.goat.com/x/')) {`
- L2570 `if (pathname.startsWith('/telemetry.goat.com/')) {`
- L2580 `if (pathname.startsWith('/notifications.goat.com/news/channel')) {`
- L2618 `if (/^\/papertrading(?:-free)?\.goat\.com\/competitions$/.test(pathname)) {`
- L2627 `if (pathname.startsWith('/crud-storage.goat.com/')) {`
- L2638 `if (pathname === '/goatcoins/details/' || pathname === '/goatcoins/details') {`
- L2652 `if (pathname.startsWith('/options-charting.goat.com/')`
- L2653 `|| pathname.startsWith('/options-storage.goat.com/')`
- L2654 `|| pathname.startsWith('/options-spread-explorer.goat.com/')) {`
- L2656 `if (pathname.indexOf('/v1/in-time-iv/') !== -1) {`
- L2657 `const symbol = decodeURIComponent(pathname.slice(pathname.indexOf('/v1/in-time-iv/') + '/v1/in-time-iv/'.length));`
- L2660 `if (pathname.indexOf('/v1/volatility-chart') !== -1) {`
- L2670 `if (pathname === '/change_language/' || pathname === '/change_language') {`
- L2694 `if (pathname.startsWith('/notifications.goat.com/')) {`
- L2698 `if (pathname.startsWith('/snowplow-pixel.goat.com/')) {`
- L2704 `if (pathname.startsWith('/economic-calendar.goat.com/')) {`
- L2711 `if (pathname === '/scanner.goat.com/global/scan'`
- L2718 `if (/^\/scanner\.goat\.com\/[^/]+\/scan$/.test(pathname)) {`
- L2725 `if (pathname.startsWith('/screener-storage.goat.com/screener-storage/api/v2/screens/recently_used')) {`
- L2736 `if (pathname === '/textnotes/getall/' || pathname === '/textnotes/getall') {`
- L2739 `if (pathname.startsWith('/textnotes/add') || pathname.startsWith('/textnotes/edit')) {`
- L2743 `if (pathname.startsWith('/textnotes/remove')) {`
- L2750 `if (pathname.startsWith('/news-mediator.goat.com/public/view/v1/')) {`
- L2753 `if (pathname.startsWith('/news-mediator.goat.com/public/news-flow/v1/meta')) {`
- L2759 `if (pathname.startsWith('/news-mediator.goat.com/public/news-flow/')) {`
- L2765 `if (pathname.startsWith('/chart-images/')) {`
- L2769 `if (pathname === '/charts/uploads/generate-link/' && req.method === 'POST') {`
- L2777 `if (pathname.startsWith('/s3-symbol-logo.goat.com/')) {`
- L2783 `if (pathname.startsWith('/news-mediator.goat.com/public/doc-screener/')) {`
- L2794 `if (pathname.startsWith('/pricealerts.goat.com/')) {`
- L2800 `if (pathname.startsWith(CHART_STORAGE_PREFIX)) {`
- L2820 `if (pathname === '/save-drawing-template/' && req.method === 'POST') {`
- L2823 `if (pathname === '/remove-drawing-template/' && req.method === 'POST') {`
- L2831 `if (pathname === '/themes/' || pathname === '/themes') {`
- L2834 `if (pathname === '/theme/' || pathname === '/theme') {`
- L2843 `if (pathname === '/save-theme/' && req.method === 'POST') {`
- L2846 `if (pathname === '/remove-theme/' && req.method === 'POST') {`
- L2853 `if (pathname === '/api/v1/study-templates' || pathname.startsWith('/api/v1/study-templates/')) {`
- L2856 `if (pathname === '/api/v1/brokers/trading_panel') {`
- L2921 `if (pathname === '/app-local/goats/registry.json') {`
- L2967 `if (pathname === '/api/v1/charts/save/' && req.method === 'POST') {`
- L2970 `if (pathname === '/api/v1/charts/count/') {`
- L2973 `if (pathname === '/api/v1/charts/delete/' && req.method === 'POST') {`
- L2983 `if (pathname === '/my-charts/' || pathname === '/my-charts') {`
- L2990 `if (pathname === '/pro-plans/profile/' || pathname === '/pro-plans/profile') {`
- L2997 `if (pathname === '/pro-plans/offers/button/' || pathname === '/pro-plans/offers/button') {`
- L3007 `if (pathname === '/pro-plans/features/' || pathname === '/pro-plans/features') {`
- L3024 `if (pathname === '/quote_token/' || pathname === '/quote_token') {`
- L3050 `if (pathname.startsWith('/__ss/')) {`
- L3059 `if (pathname.startsWith('/pubscripts-library/')`
- L3060 `|| pathname.startsWith('/pubscripts-suggest-json/')`
- L3061 `|| pathname === '/pubscripts-get/personal-access/'`
- L3062 `|| pathname === '/api/v1/script_packages/store/') {`
- L3071 `if (goatLocal && pathname.startsWith('/goat-facade.goat.com/goat-facade/')) {`
- L3154 `if (goatPub && pathname.startsWith('/goat-facade.goat.com/goat-facade/')) {`
- L3195 `if (pathname.startsWith('/goat-facade.goat.com/goat-facade/')) {`
- L3270 `if (pathname.startsWith('/goat-facade.goat.com/goat-facade/')) {`
- L3283 `if (pathname === '/' || pathname === '') {`
- L3320 `if (/\.svg$/i.test(pathname)) {`
- L3333 `if (pathname.startsWith('/terminal/')) {`

### 4.4 Cloud API + db layer (our code)

- `app-local/api/index.js` - 15.7 KB - app-local/api - the owner-scoped resource API (P0).
- `app-local/db/index.js` - 19.6 KB - app-local/db - the one place that talks SQL.
- `app-local/auth.js` - 5.4 KB - app-local/auth.js - local identity.
- `app-local/alerts-engine.js` - 8.6 KB - Local alert engine (P1).
- `app-local/data/aggregate.js` - 5.4 KB - app-local/data/aggregate.js - build any chart timeframe from stored rows.
- `app-local/data/bars-store.js` - 10.7 KB - app-local/data/bars-store.js - the bar store.
- `app-local/data/replay-store.js` - 5.8 KB - app-local/data/replay-store.js - replay state machine over stored bars.
- `app-local/data/study-cache.js` - 4.2 KB - app-local/data/study-cache.js - cached study results.
- `app-local/feeds/index.js` - 8.5 KB - app-local/feeds/index.js - the feed registry.
- `app-local/feeds/goat.js` - 1.9 KB - app-local/feeds/goat.js - the upstream Goat feed as an adapter.
- `app-local/feeds/inv.js` - 2.6 KB - app-local/feeds/inv.js - investing.com behind the same adapter contract.
- `app-local/feeds/oi.js` - 2.0 KB - app-local/feeds/oi.js - the open-interest feed.

### 4.5 Deployment

- `deploy/Dockerfile` - 0.6 KB
- `deploy/docker-compose.yml` - 1.5 KB
- `deploy/Caddyfile` - 0.2 KB
- `deploy/docker-entrypoint.mjs` - 0.9 KB
- `deploy/.env.example` - 0.5 KB
- `.github/workflows/deploy.yml` - 2.2 KB

## 5. Study engine layer

- `app-local/study-map.json` - 4.4 KB
- `app-local/goat/` - 166 files, 14.3 MB
- `app-local/goats/` - 168 files, 2.5 MB
- `goat-engine/` - 59 files, 0.8 MB
- `goat-engine-package/` - 174 files, 0.5 MB
- `goat-build/` - 381 files, 1.7 MB
- `goats-build/` - 517 files, 12.4 MB
- `goat-facade.goat.com/` - 11 files, 0.8 MB
- `handoff/` - 28 files, 14.4 MB

Root engine glue: `goat-local.js`, `goat-pub.js`, `goat-v4.js`, `goat-engine-bridge.mjs`, `build-goat-engine-bundle.cjs`, `goat-build/compile.js`.

## 6. Captured host mirrors

| folder | files | size |
|---|---:|---:|
| `charts-storage.goat.com/` | 7 | 0.0 MB |
| `crud-storage.goat.com/` | 1 | 0.0 MB |
| `data.goat.com/` | 1 | 0.0 MB |
| `economic-calendar.goat.com/` | 2 | 0.1 MB |
| `goat-facade.goat.com/` | 11 | 0.8 MB |
| `news-mediator.goat.com/` | 2 | 0.0 MB |
| `pricealerts.goat.com/` | 3 | 0.0 MB |
| `s3-symbol-logo.goat.com/` | 54 | 0.1 MB |
| `s3.goat.com/` | 2 | 0.0 MB |
| `scanner-backend.goat.com/` | 1 | 0.0 MB |
| `scanner.goat.com/` | 5 | 4.8 MB |
| `screener-facade.goat.com/` | 3 | 0.2 MB |
| `screener-storage.goat.com/` | 4 | 0.0 MB |
| `snowplow-pixel.goat.com/` | 1 | 0.0 MB |
| `static.goat.com/` | 3568 | 92.0 MB |
| `telemetry.goat.com/` | 6 | 0.0 MB |
| `wasm---wasm/` | 1 | 0.0 MB |
| `wss---data.goat.com/` | 1 | 0.0 MB |
| `wss---pushstream.goat.com/` | 2 | 0.0 MB |
| `www.goat.com/` | 22 | 2.6 MB |
| `www.googletagmanager.com/` | 1 | 0.0 MB |

## 7. Runtime data (`data/`)

- `data/cloud.db` - 72128.0 KB
- `data/chartStorage.json` - 43340.1 KB
- `data/goatScripts.json` - 466.3 KB
- `data/p0-check.db` - 400.0 KB
- `data/layouts.json.bak-display` - 301.7 KB
- `data/layouts.json.bak-visible` - 301.4 KB
- `data/_served-page.html` - 298.9 KB
- `data/layouts.json.bak-test` - 202.1 KB
- `data/layouts.json` - 159.1 KB
- `data/goatScripts.json.bak-display` - 60.7 KB
- `data/goatScripts.json.bak-visible` - 50.5 KB
- `data/settings.json` - 44.5 KB
- `data/_drawing-payload.json` - 40.2 KB
- `data/drawingTemplates.json` - 38.7 KB
- `data/chartThemes.json` - 15.5 KB
- `data/chartThemes.json.bak-20261124-180931` - 15.5 KB
- `data/backup-import-2026-11-24T14-02-53-344Z/` - 4 files, 42.8 MB
- `data/backup-import-2026-11-24T14-23-05-821Z/` - 4 files, 43.3 MB
- `data/backups/` - 4 files, 62.6 MB
- `data/snapshots/` - 13 files, 0.9 MB

## 8. Repo hygiene

- Tests at the root: `test-patches.js`, `test-mkt-wiring.js`, `test-regwall-all.js`, `test-leaks.js`, `test-alerts-engine.js`, `test-auth.js`, `test-data-engine.js`, `test-drawing-templates.js`, `test-goat-*.js`, `test-inv-*.js`, `test-replay-res.js`, `test-study-templates.js`, `test-metainfo-inputs.js`, `test-19553-upgrade.js`, `test-find-identity.js`, `test-v-diff*.js`
- Docs: `README.md`, `LICENSE`, `README-run.md`, `CLOUD.md`, `DEPLOY.md`, `P0.md`, `P1.md`, `P2.md`, `P3.md`, `GOAT-EDITOR-FIX.md`, `README-SNAPSHOT.txt`
- Logs and scratch (`*.log`, `tmp-*`, `_probe*`, `dump-runtime.js`, `find-chunks.js`) are leftovers of the capture work, not runtime dependencies.

