# Dark Souls Notification (scaffold)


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


- This is a personal build. The sound, font, and Dark Souls aesthetic are
  third-party IP - fine locally, not for redistribution/publishing.
- Overlay text is injected via `textContent`, so page-derived strings can't inject
  markup. Keep it that way if you ever show the real Jira status.
