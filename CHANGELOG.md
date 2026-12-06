# Changelog

## 0.15.5 - 2026-12-06

- Support DeepSeek Harness `0.2.3-alpha.4` alongside the previously supported RC hosts. Generated apps can call tools through the new root registry.
- Expose design settings on the Alpha host's installed plugin page. The browser check installs the packed plugin, saves a design, and verifies it after reload.

## 0.15.4 - 2026-11-19

- Give the plugin a display name, a Chinese description, and an icon in Plugin Manager and Settings. The bundle now exports `./locale/*.json` and `./icon`, with `meta.title` and `meta.description` in English and Chinese, so the row reads "生成式页面" (Generative UI) instead of the package name and shows its own artwork.

## 0.15.3 - 2026-11-19

- Support Harness `0.2.2-rc.1` (`latest` on 2026-11-19), `0.2.2-rc.3` (the Desktop runtime), and `0.2.2-rc.5` (`next`), retaining the previously supported host versions. Add all three to CI and move the standalone host import check and docs to the current release.
- Run connected actions through the new batch tool API. Harness 0.2.2 replaced `execute({ callId, … })` with `execute({ calls, signal, agent })` settling `{ results }`; a single runtime marker selects the shape so one bundle still serves every supported host.
- Mount the native tool executor in tool fixtures on 0.2.2 hosts, which delegate `tools.execute` to a separately loaded executor.
- Prefer `webServer.getOrigin()` when available so `app_url` reflects the real protocol and bind host, retaining the loopback form on hosts that only expose a port.
- Declare the Canvas overlay's visible viewport as a macOS window-drag exclusion, which 0.2.2-rc.1 requires of custom client overlays covering the draggable header.
- Dispose the plugin's HTTP routes with its fiber. They were registered outside an effect, so a reload left `/genui` on the server and the next activation failed with `duplicate prefix route "/genui"`, marking the plugin row as failed until the app restarted.
- Keep a completed Turn's app visible. Chat folds the process rows of a finished Turn and folded rows are not rendered, so an app that only lived in its tool row disappeared until the row was expanded. The last successful receipt of each Turn is now republished on the Turn and re-rendered by a `conversation.chat.turnTail` entry below the answer; hosts that declare that slot as a chain entry keep the previous behaviour.

## 0.15.2 - 2026-10-23

- Support Harness `0.2.1-rc.2` (`latest` on 2026-10-23) and `0.2.1-rc.3` (`next`), retaining the previously supported host versions. Add both to CI and make the standalone host import check target the current release.
- Read streamed app titles through the host's bounded lazy argument view, avoiding repeated parsing of the full generated-source payload; retain legacy JSON argument support.
- Decouple receipt parsing from the host's evolving tool-record type and validate unknown input at the parsing boundary.
- Allow up to five minutes for npm metadata propagation after publication and prefer a fresh registry read before verifying the served tarball.
- Update real Web verification for the 0.2 account menu and onboarding flow. Wait for asynchronous settings to finish loading before checking persistence after reload, and include an accessibility snapshot on failure.

## 0.15.1 - 2026-09-24

### Fixed

- Support Harness 0.1.7-rc.1 and pass its plugin compatibility gate without a version exemption (issue #14). Remove the obsolete, type-only `dsh-client-runtime` peer, which the new gate checked even when absent.
- Mount design preferences in the new Plugins settings tab and retain the legacy settings card. Avoid the removed namespace registration API on modern hosts.
- Accept the new tool preparation phase before arguments exist and compile the configuration schema against both old and current host types.
- Add 0.1.7-rc.1 to CI with real host gate, packed installation, browser settings persistence, and shipped-bundle checks.

## 0.15.0 - 2026-09-24

### Maintenance

- Require license and release documentation before packaging.
- Select Node 24 with `.nvmrc` and document frozen dependency installation.
- Extend the host compatibility matrix to Harness 0.1.5-rc.3, including the shipped bundle, modern-host tests, clean Web installation, and design settings persistence in Chromium.
- Check upgrades from 0.13.2, 0.14.1, and 0.14.2 for byte-preserving compiled apps, saved state, grants, and version history.

### Changed

- Upgrade generated-app charts from Recharts 2 to Recharts 3.10.1 and tell the Agent to use the current API. Existing compiled apps retain their bundled chart library; rebuilding old source may require migrating removed APIs such as `activeIndex` and `Customized` chart-state props.
- Add browser regression coverage for responsive bar, line, and pie charts with persisted input.

## 0.14.2 - 2026-09-20

### Fixed

- Fix plugin startup on Harness 0.1.5-rc.2 after `CallId` was renamed to `ToolCallId` and `settingsNamespace` was removed, while retaining compatibility with older hosts (issue #13).
- Derive tool JSON types from the execution API to compile against both old and modern Harness packages.
- Check the shipped host bundle against the 0.1.5-rc.2 runtime dependencies in CI to catch removed runtime exports.

## 0.14.1 - 2026-09-07

### Fixed

- Use esbuild-wasm for runtime artifact compilation so plugin-market installs succeed without `--allow-build=esbuild` (issue #10). WebAssembly compilation can be slower than the native compiler.
- Verify clean package installation without compiler build approval and reject native esbuild in production dependencies.

## 0.14.0 - 2026-08-29

### Added

- Quarantine a current version that reports a sandbox startup failure and restore the latest ready version when one exists, including after the task page is refreshed.
- Start generated bundles behind a trusted, one-document bridge that keeps the real task capability token in the Harness shell or standalone parent while preserving v0.13.2 state and action calls through a non-authorizing compatibility marker.
- Persist a schema version with artifact records while continuing to load records created by earlier releases.
- Enforce raw and gzip bundle-size budgets during CI and plugin packaging.
- Exercise Node.js 22.19 and 24, plus DeepSeek Harness 0.1.0-rc.6 through rc.8 and 0.1.1-rc.1 through rc.2, in the release matrix.

### Fixed

- Serialize and coalesce artifact-state writes, time out stalled state requests without shortening the host's connected-action timeouts, and wait for pending writes before dynamic-key reads.
- Bound per-task state by key count and encoded size while allowing legacy over-limit state to stay the same size or shrink.
- Keep grant, revoke, and runtime-quarantine controls host-only; bind connected actions to the current app version so old grants cannot be replayed; and render permission prompts from canonical server declarations rather than iframe-supplied descriptions.
- Close the generated app's API channel on navigation, reject child-selected endpoints and host-control actions, and block preview networking, nested frames, and form submission through a preview-specific Content Security Policy.
- Separate startup crashes from interactive-session errors so a transient user-session problem does not globally quarantine a version.
- Follow explicit Harness light/dark theme changes inside the shell and newly built artifact frames, including a light Harness theme on a dark operating system.
- Add timeout, retry, and explicit loading feedback to design settings.
- Expand browser verification to cover compact mobile viewports, keyboard reachability, and visible focus states.
- Run browser-heavy test files serially so independent Chromium lifecycles cannot create resource-contention false failures.
- Recover embedded cards when nested PTC/run_code results omit presentation metadata, using a versioned secret-free receipt and a same-origin, task-bound access exchange with an explicit retry state.
- Match public HTTPS capabilities on origin plus exact/slash-delimited descendant paths, and require an exact query when one is declared.
- Declare the MCP client used by integration tests as a development dependency instead of requiring it from plugin consumers.
- Restore native esbuild for faster artifact compilation; installation explicitly approves only its local compiler setup and does not depend on Chrome.
- Include the TypeScript sources referenced by declaration maps in the package.
- Make production dependency auditing, clean tarball installation, removal, and unsupported-profile activation checks part of the release gates.

### Compatibility

- Support the Web profile on DeepSeek Harness 0.1.0-rc.6 through rc.8 and 0.1.1-rc.1 through rc.2; TUI/headless profiles are not supported because the plugin requires the Web host service. The upstream 0.1.2 alpha line is not included in this compatibility promise.
- Verify Node.js 22.19 and 24 in the release matrix.
