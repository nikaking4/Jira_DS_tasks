# Dark Souls Notification (scaffold)

Personal, unpacked Chrome extension. Shows a Dark Souls style overlay on Jira.
**Early-stage scaffold** — the detection hooks are not yet verified.

## Load it

1. Go to `chrome://extensions`
2. Enable **Developer mode** (top-right)
3. Click **Load unpacked** → select this folder (`my-ds-extension/`)

## Files

| File            | Role                                                                 |
|-----------------|----------------------------------------------------------------------|
| `manifest.json` | MV3 config. Targets `https://*.atlassian.net/*`.                     |
| `background.js` | Jira `/transitions` request hook. **UNVERIFIED — see notes in file.**|
| `script.js`     | Renders the overlay; shows `PLACEHOLDER` text; plays the sound.      |
| `style.css`     | Overlay styling + `@font-face` (OptimusPrinceps).                    |
| `sound.mp3`     | Identical to the reference extension's SFX.                          |
| `OptimusPrinceps.ttf` | Identical font.                                                |
| `icon.png`      | Toolbar/store icon.                                                  |

## Status / TODO

- [ ] **Verify the Jira hook.** Confirm the real request URL, body format, and the
      field carrying the status on a live board (background service-worker console
      + DevTools Network tab). See the warning block in `background.js`.
- [ ] Decide the trigger condition (any transition? only "Done"?).
- [ ] Replace `PLACEHOLDER` in `script.js` with real text (and pass `"red"` as the
      second arg to `showOverlay` for the red variant).
- [ ] Optional: add a MutationObserver fallback that watches the status button.
- [ ] Optional: add a popup/options page for volume (pattern exists in the reference).

## Notes

- This is a personal build. The sound, font, and Dark Souls aesthetic are
  third-party IP — fine locally, not for redistribution/publishing.
- Overlay text is injected via `textContent`, so page-derived strings can't inject
  markup. Keep it that way if you ever show the real Jira status.
