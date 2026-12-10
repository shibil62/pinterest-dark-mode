# Pinterest Dark Mode

A lightweight Chrome extension that adds a clean dark mode to Pinterest. Pins, photos and videos keep their true colors while the interface turns dark.
Unofficial extension, not affiliated with or endorsed by Pinterest.

![Manifest V3](https://img.shields.io/badge/Manifest-V3-blue)
![License: MIT](https://img.shields.io/badge/License-MIT-green)
![Version](https://img.shields.io/badge/version-1.0.0-e60023)

<!-- Add a screenshot to docs/ and uncomment:
![Preview](docs/preview.png)
-->

## Features

- Dark interface across Pinterest (home feed, search, pin pages, boards, profiles)
- Images, videos and avatars are shown in their original colors
- One-click on/off toggle from the toolbar popup
- Setting syncs across all open Pinterest tabs
- Applied before the page paints, so there is no white flash
- Works on regional domains (`.in`, `.co.uk`, `.de`, `.fr`, `.ca`, `.com.au`)
- No tracking, no network requests, no external dependencies

## Installation

### From source (Developer mode)

1. Clone or download this repository.
2. Open `chrome://extensions` in Chrome (or any Chromium browser such as Edge or Brave).
3. Enable **Developer mode**.
4. Click **Load unpacked** and select the `src/` folder.
5. Open [pinterest.com](https://www.pinterest.com). Click the extension icon to toggle dark mode.

## How it works

Pinterest uses hashed, frequently changing class names, so restyling individual elements breaks often. This extension instead:

1. Inverts the whole page with a CSS filter (`invert(1) hue-rotate(180deg)`), which turns light surfaces dark.
2. Applies the same filter again to `img`, `video`, `canvas` and background-image elements, which cancels the inversion for media.

That keeps the extension working across Pinterest redesigns with minimal maintenance.

## Project structure

```
pinterest-dark-mode/
├── src/
│   ├── manifest.json   # Extension manifest (MV3)
│   ├── dark.css        # Dark mode styles
│   ├── content.js      # Applies/removes the dark class, syncs state
│   ├── popup.html      # Toolbar popup UI
│   ├── popup.js        # Popup toggle logic
│   └── icons/
├── scripts/package.sh  # Builds a release zip
├── docs/               # Screenshots
├── CHANGELOG.md
├── CONTRIBUTING.md
├── PRIVACY.md
└── LICENSE
```

## Permissions

| Permission | Why |
| --- | --- |
| `storage` | Remember whether dark mode is on or off |
| Pinterest host matches | Inject the dark styles on Pinterest pages only |

## Building a release

```bash
./scripts/package.sh
```

This creates `dist/pinterest-dark-mode-v<version>.zip`, ready for upload to the Chrome Web Store.

## Known limitations

- The background is near-black rather than dark gray.
- Pinterest's red may shift very slightly in shade.
- A slow-loading pin may briefly show a light placeholder.

## Roadmap

- [ ] Soft (dark gray) theme option
- [ ] Keyboard shortcut to toggle
- [ ] Follow system theme automatically
- [ ] Chrome Web Store release

## Contributing

Contributions are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Privacy

This extension collects no data. See [PRIVACY.md](PRIVACY.md).

## License

[MIT](LICENSE) © Shibil P A
