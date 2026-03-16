# Discord Link Extractor

A Chrome extension that extracts and validates Discord invite links from any text. Supports both popup mode (quick actions) and side panel mode (persistent workspace).

## 📁 Project Structure

```
discord-link-extractor/
├── manifest.json              # Extension configuration
├── README.md                  # This file
│
├── src/                       # Source code
│   ├── popup/                 # Popup mode
│   │   ├── popup.html
│   │   └── popup.js
│   │
│   ├── sidepanel/            # Side panel mode
│   │   ├── sidepanel.html
│   │   ├── sidepanel.js
│   │   └── sidepanel.css
│   │
│   ├── shared/               # Shared code
│   │   ├── app-core.js       # Core business logic
│   │   └── popup.css         # Base styles
│   │
│   └── background/           # Background service worker
│       └── background.js
│
├── icons/                    # Extension icons
│   ├── icon-16.svg
│   ├── icon-32.svg
│   ├── icon-48.svg
│   └── icon-128.svg
│
└── docs/                     # Documentation
    ├── README.md             # Full documentation
    ├── TESTING.md            # Testing guide
    ├── RESPONSIVE.md         # Responsive design docs
    ├── RESPONSIVE-GUIDE.md   # Visual responsive guide
    ├── RESPONSIVE-SUMMARY.md # Quick responsive reference
    └── ARCHITECTURE.md       # Architecture details
```

## 🚀 Quick Start

### Installation

1. Clone or download this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable "Developer mode" (toggle in top-right)
4. Click "Load unpacked"
5. Select the extension directory

### Usage

**Popup Mode:**
- Click the extension icon in the toolbar
- Paste text containing Discord links
- Links are automatically extracted and validated

**Side Panel Mode:**
- Right-click extension icon → "Open in Side Panel"
- OR press `Ctrl+Shift+D` (Windows/Linux) or `Cmd+Shift+D` (Mac)
- OR click "⇄ Side Panel" button in popup

## ✨ Features

- 🔍 **Automatic Link Extraction**: Paste any text and Discord links are instantly extracted
- ✅ **Link Validation**: Validates links against Discord API and shows server names/icons
- 📋 **Dual Display Modes**: Popup (compact) and Side Panel (persistent)
- 📱 **Fully Responsive**: Adapts to any screen size (640px - unlimited)
- 🚀 **Bulk Actions**: Open all valid links at once
- 💾 **State Persistence**: Your links and settings are saved across sessions
- 🎨 **Modern UI**: Clean, dark-themed interface with smooth animations
- ♿ **Accessible**: WCAG 2.1 compliant with keyboard navigation

## 📖 Documentation

For detailed documentation, see the [docs](./docs) folder:

- **[Full Documentation](./docs/README.md)** - Complete feature guide and architecture
- **[Testing Guide](./docs/TESTING.md)** - How to test the extension
- **[Responsive Design](./docs/RESPONSIVE.md)** - Technical responsive implementation
- **[Responsive Guide](./docs/RESPONSIVE-GUIDE.md)** - Visual examples and breakpoints
- **[Architecture](./docs/ARCHITECTURE.md)** - Code structure and design patterns

## 🛠️ Development

### File Organization

- **`src/popup/`** - Popup mode UI and bootstrap
- **`src/sidepanel/`** - Side panel mode UI and bootstrap
- **`src/shared/`** - Shared business logic and styles
- **`src/background/`** - Background service worker
- **`icons/`** - Extension icons (SVG format)
- **`docs/`** - All documentation files

### Key Files

- **`manifest.json`** - Extension configuration and permissions
- **`src/shared/app-core.js`** - Core business logic (shared by both modes)
- **`src/shared/popup.css`** - Base styles (shared by both modes)
- **`src/popup/popup.js`** - Popup mode bootstrap
- **`src/sidepanel/sidepanel.js`** - Side panel mode bootstrap
- **`src/background/background.js`** - Background service worker

## 🧪 Testing

```bash
# Load extension in Chrome
1. Open chrome://extensions/
2. Enable Developer mode
3. Click "Load unpacked"
4. Select the extension directory

# Test popup mode
- Click extension icon
- Paste Discord links
- Verify extraction and validation

# Test side panel mode
- Right-click icon → "Open in Side Panel"
- OR press Ctrl+Shift+D
- Verify persistent behavior
```

See [TESTING.md](./docs/TESTING.md) for detailed testing instructions.

## 📱 Responsive Design

The extension features a fully responsive layout:

- **Popup**: 640px - 900px width
- **Side Panel**: Adapts to any width
- **Breakpoints**: 680px, 760px
- **Typography**: Fluid scaling with `clamp()`
- **Touch-friendly**: 44px minimum tap targets

See [RESPONSIVE.md](./docs/RESPONSIVE.md) for technical details.

## 🎨 Icons

Custom Discord-themed icons in multiple sizes:
- 16x16px (toolbar, small displays)
- 32x32px (toolbar, standard)
- 48x48px (extension management)
- 128x128px (Chrome Web Store)

All icons are SVG format for crisp rendering at any size.

## 🔧 Technologies

- **Manifest V3** - Latest Chrome extension format
- **Vanilla JavaScript** - No frameworks, pure JS
- **CSS3** - Modern responsive design with clamp(), flexbox
- **Chrome APIs** - Storage, Side Panel, Tabs
- **Discord API** - Link validation and server info

## 📄 License

This project is open source and available for personal and commercial use.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit issues or pull requests.

## 📞 Support

For issues, questions, or feature requests, please open an issue on the repository.

---

**Version**: 1.0.0  
**Last Updated**: March 2026  
**Browser Support**: Chrome 114+, Edge 114+
