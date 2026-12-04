# FlowLoop 2.1 — Optional developer support

Adds a user-initiated Razorpay support link to the toolbar popup, floating panel and dashboard. No payment integration, automatic checkout, permission changes or automation changes.

# FlowLoop 2.0 — interface refresh + timed batch mode

**Update in place:** export a backup with file bytes; stop all workflows; replace files in the existing extension folder; reload in chrome://extensions. Do not uninstall. The supplied 1.7.2 archive had a zero-byte manifest; this version restores a valid MV3 manifest.

## New-chat migration
Timed batch uploads are ON by default, including for saved configurations. In Workflow Manager, set **New-chat upload wait (seconds)** (default 60, range 0–3600). Save while paused. All eligible vault files and optional generated checkpoint are assigned to one compatible multi-file input via one DataTransfer. The extension fills the startup prompt and waits until the configured delay from dispatch expires, then attempts Send. It does not check filenames, card counts, upload completion or actual ingestion in timed mode. Actual platform notices, wrong project, changed draft, emergency stop and disabled Send still prevent submission. The Send control may take up to an additional 60 seconds to enable. A platform may accept only some of a batch or reject it: choose an appropriate delay and inspect results. No service quotas are bypassed. Turn off **Timed batch uploads** to restore strict legacy behavior.

For an interrupted migration with files already attached, choose **Review existing attachments & resume**, confirm reuse, and wait. No duplicate upload is made. If the draft is empty after refresh, clear any remaining attachments/text and use Reset upload journal before starting. An interrupted dispatch or page reload does not automatically repeat an uncertain batch. Normal continuation, checkpoint capture and other workflows retain their original logic.

# Local Auto Continue 1.7.2 — development preview

Free, local-first Chromium extension. Source is included; v2.1.0 is available on [Microsoft Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/flowloop/ilkiknkcfogchchcmobceifdbpododcb). **Not yet certified on the live ChatGPT website.** Do not rely on unattended execution until you have tested your own browser and workflow.

## Install / update

For a new Edge installation, use the [official Microsoft Edge Add-ons listing](https://microsoftedge.microsoft.com/addons/detail/flowloop/ilkiknkcfogchchcmobceifdbpododcb). For an existing unpacked installation, back up all workflows and file bytes before switching; verify imports before removing the old copy and do not run both copies simultaneously. The steps below apply to manual installation.
1. Stop existing automation and export a file-inclusive backup. For v1.3/v1.4 upgrades, KEEP the existing installed extension and folder: replace the files in that folder with the new package contents, then click Reload on its existing card. Do not remove or reinstall it, as this may erase its storage. Disable competing automation extensions. For a fresh installation, use step 2.
2. Extract the ZIP. Go to `chrome://extensions` (or `edge://extensions`), enable Developer mode, click Load unpacked, select `auto-continue-local` (the folder containing manifest.json).
3. Refresh ChatGPT. Click the extension toolbar icon (pin it if necessary), then Open workflow manager, or use the floating FlowLoop panel → Workflow manager.
4. Chrome may warn about permissions: this extension reads ChatGPT page controls and opted-in context, stores workflows/files locally, creates/reloads ChatGPT tabs, schedules local health checks, and posts desktop notifications. No external server, credentials, or API key is required.

## Set up a project workflow
1. In the Workflow Manager click **+ New**; name the workflow.
2. Copy the actual project home URL from ChatGPT, e.g. `https://chatgpt.com/g/g-p-EXAMPLE/project`. It must be the project URL, not an individual chat or a GPT. Paste it into Project URL and enable **Auto new chat at conversation limit**.
3. Enter your continuation prompt, fixed new-chat startup prompt and checkpoint prompt. Suggested: delay 10 s, max 30, checkpoint every 10–20 continuations, inactivity timeout 15 min, retries 3, migrations 10. `0` max means no extension-imposed continuation cap. Stop markers are standalone lines, e.g. `TASK_COMPLETE` or `OWNER_APPROVAL_REQUIRED`. Do not use the extension to override permissions or service limits.
4. Save configuration. Add reference files or a folder; these are copied to local IndexedDB. Per-file modes: Every new chat; First replacement; Project source (skip upload, you must verify source exists). Optional files can be skipped after a failed attachment; mandatory files halt on unconfirmed upload. No artificial count cap; browser disk/memory and service attachment quotas still apply. Duplicate names among uploadable files are rejected. Avoid including secrets. Keep the generated checkpoint name `workflow-checkpoint.md` reserved.
5. Keep **Attach generated checkpoint file** enabled for exact fixed startup prompt plus a local Markdown handover attachment. Disable it if you prefer the handover appended to startup prompt (no generated file). Recent visible conversation is captured locally only if enabled; checkpoint text is a model-generated summary and must be reconciled with actual state. It is not a complete chat archive. Reference files must be reselected after removing the extension, or restored from a backup.
6. Select an existing conversation belonging to the intended project from the dropdown. The floating panel also has a Saved workflow dropdown; choose your saved workflow and click Start / resume. Its saved prompt and migration settings are used unchanged. If the workflow is already on another chat or project page, use Open saved workflow tab and resume there. An old default workflow can remain paused; never run two workflows on one tab. Click Start / resume. The workflow is per-tab, with ownership transferred to a new tab on migration (or reuse the old tab if configured). You can create other workflows for other chats. Use separate, explicit project configurations.
7. For your first run, use a harmless chat and a maximum of 2 sends. Verify the UI can send long prompts. Test migration only in a harmless project with a small non-sensitive file. Do not enable unlimited unattended work until validated.

## Recovery rules
- On a recognized conversation-length notice, capture the latest visible context, verify current project membership, open the configured project home, wait for an empty composer, attach selected files and generated checkpoint (or inline context), then send the fixed startup prompt once. Confirm a new conversation in the configured project before ordinary continuation. Keep the previous chat intact. Unknown project URLs, missing composer, unexpected navigation, or unclear uploads pause safely.
- Account/model usage limits, upload quotas, offline state: wait for visible restriction to disappear and a cooldown, never create replacement chats to evade service limits. Some notices persist until you refresh or manually resume. Session expiry / verification prompts require user intervention.
- Retry and Continue generating: click only exact recognized, non-destructive controls within the configured retry budget. No arbitrary button automation, authorization, CAPTCHA handling, or destructive clicks.
- Timeout watchdog: reload only on an explicit error plus inactivity, or a user turn with no active generation/reply after the configured timeout. It does not force reload a visible active generation (thinking/tools may still be running). Reload state persists; a pending send is never blindly retried. If exact send confirmation is unavailable, pause and inspect. Use manager Resolve unconfirmed action only after checking whether the exact prompt was sent.
- A journal is persisted before clicking Send; verify new user/assistant turns to count confirmation. A click already performed cannot be recalled by Stop. Emergency stop pauses every workflow and prevents future authorized actions. Browser restart restoration is best effort: Chrome must restore the matching conversation, and the extension must identify exactly one matching tab. If ambiguous, open the saved conversation and resume manually. Background tabs can be throttled, suspended, or discarded. Keep browser running and machine awake.
- Progress checkpoints: every configured N continuations a checkpoint prompt is sent; its next reply is stored locally. Recent visible context is bounded to 36,000 characters, checkpoint to 48,000. Project files are not automatically enumerated; manually mark known project sources. The extension never downloads private attachments from ChatGPT or silently bypasses upload failures.

## Diagnostics and backup
Click Inspect page controls on the floating panel; the log gives detected controls, route, signal, project verification and status. Export config + context for a small JSON manifest (file bytes excluded); Export with file bytes includes base64 blobs and can require substantial memory. Import creates a new paused workflow and requires acknowledgment of any missing files. Backups can contain sensitive text/files; store privately. Removal of extension or browser profile may erase all local data. No cloud backup. 

## v1.4 changes
- Saved workflow picker and saved-tab navigation. No implicit default workflow can replace a saved configuration.
- Project matching normalizes a 32-hex project identifier with or without a human-readable slug.
- Attachment inputs are ranked by known document-upload IDs, composer scope and file type compatibility. Recognized attachment menu controls may be opened when needed. Ambiguous controls still halt, with candidate diagnostics.
- If only the generated Markdown checkpoint cannot attach, pause and disable Attach generated checkpoint file in the manager to append the handover to the startup prompt instead. Mandatory reference files still require verified attachments.
- Storage keys and database names are unchanged for in-place upgrades. Backup first.

## v1.6 changes
- Track individually confirmed attachment cards in the current document using stable attachment/file IDs or connected card and preview/remove-control identity. Truncated labels no longer invalidate those tracked cards. Missing or ambiguous evidence still pauses; a count alone is not proof.
- If an interrupted startup already has every mandatory upload recorded, open its paused project tab and choose **Review existing attachments & resume**. Inspect all attached filenames yourself (hover over shortened names), then explicitly confirm the list. This one-time review is scoped to this startup and expires after 30 seconds; it never overrides quota/error notices or unrecorded mandatory files. It is not server-side ingestion verification.
- Update in place. Refresh may clear unsent attachments; if so, clear remaining draft attachments/text, reset the upload journal and resume once. Do not repeatedly upload the same files.

## v1.5 changes
- Final verification includes mounted collapsed attachment cards with exact filename evidence, not just visible previews. Filenames in composer text, menus and tooltips do not count. Missing or unmounted mandatory attachments still block startup; no upload limit is bypassed.
- Logs show the exact missing filenames and final attachment inventory. Rechecks before journaling and before clicking Send.
- On resume, previously confirmed but unobservable files pause instead of blindly uploading again. To restart an interrupted attachment sequence, pause, manually clear all attachments and unsent text from the saved project composer, then use **Reset upload journal** in the manager and resume. This does not delete vault files.
- If files are already present in the project, mark them Project source. Disable generated checkpoint attachment to append context in the startup prompt instead. Never mark an absent file as a project source. If the site enforces a per-message limit, use verified project sources or reduce required uploads; the extension does not circumvent quotas.

## Tests
- `node tests/core.test.js` — URL/project validation, classification, markers, config, handover.
- `node tests/selection.test.js` — saved workflow selection, no implicit config overwrite, project slug handling and cross-project rejection.
- `node tests/worker.test.js` — mocked Chrome APIs: journal, limit wait, migration, ownership, checkpoint and emergency stop.
- `python tests/attachment_sim.py` — 11 attachment DOM fixture, collapsed cards, missing-file checks, journal checks, false evidence rejection and quota protection.
- `python tests/content_sim.py` — Playwright/Chromium DOM fixture with mocked extension messaging, multiline send/repeat and stop marker.
- `python tests/browser_test.py` — real extension in Chromium with mock ChatGPT page; attempted here, but browser policy prevented extension/site test. Requires a local Chromium executable path and Playwright; adjust the path to your installation. Not a passed test.
- Live ChatGPT project migration, attachment upload, background tabs, quota notices, browser restart, and timeouts still require live testing. Interface changes and localization can make detection fail. Automatic upload uses standard file input and visible filename/progress checks; it cannot prove server-side ingestion. Unsupported attachment controls pause. This preview is not a guaranteed autonomous runner. Manual review of changes remains essential.

## Source layout
`core.js` validation/classification, `worker.js` persisted workflow coordinator, `continue.js` page adapter, `vault.js` local files, `dashboard.*` settings/manager. No npm installation or bundling is required to load the extension. Suggested license: MIT; see LICENSE. The official repository and Edge Add-ons listing are available.

## v1.7 changes
- In addition to exact filenames and individual card tracking, the engine records the attachment group as each uniquely named upload is confirmed. It checks group count, order, compatible labels and retained card nodes (or unique stable IDs/preview URLs) immediately before startup. The persisted upload journal by itself cannot authorize submission. This session-local fallback does not certify server-side attachment readability.
- A user interaction with the attachment area invalidates automatic group proof. A changed or unverifiable attachment group still pauses. The migration review panel opens automatically on startup failure and its toggle highlights the pending review. Use the explicit one-time review on an existing draft; do not re-upload files if they are still present.
- Added `tests/deck_sim.py` for generic thumbnail cards with truncated names and replaced preview children. Live website verification is still required.


## 1.7.2
- Fix: "Mandatory attachments not confirmed (8/11)" when ChatGPT shortens names to `VISUAL-REFER...` and remounts cards. Added a truncated-label group check: the attachment tile count must equal the required count and every tile must be label-compatible with a distinct required file (exact name or shortened prefix). Extra, missing or mismatched tiles still pause. Test: `python tests/label_group_sim.py`. A re-created card with a compatible label is now accepted (deck_sim updated accordingly); reordering is not checked.

## 1.7.2
- Structure-independent label check (counts filename labels anywhere in the composer) and an "Attachment DOM report" line in the log whenever verification fails.

## 2.0 interface update

New toolbar popup, redesigned floating panel and workflow manager, light/dark system theme, matching FlowLoop icons, and optional developer links. The v1.9 automation engine, storage keys and timed upload settings remain unchanged. Links are opened only on user action. No new permissions. Back up before updating; preserve the existing extension installation to retain local files.
