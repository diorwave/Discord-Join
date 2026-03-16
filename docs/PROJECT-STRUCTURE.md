# Project Structure

This document explains the organization of the Discord Link Extractor extension.

## 📁 Directory Structure

```
discord-link-extractor/
│
├── manifest.json                 # Extension configuration and metadata
├── README.md                     # Quick start guide and overview
├── .gitignore                    # Git ignore rules
│
├── src/                          # Source code directory
│   │
│   ├── popup/                    # Popup mode (compact, quick actions)
│   │   ├── popup.html           # Popup HTML structure
│   │   └── popup.js             # Popup bootstrap and initialization
│   │
│   ├── sidepanel/               # Side panel mode (persistent workspace)
│   │   ├── sidepanel.html       # Side panel HTML structure
│   │   ├── sidepanel.js         # Side panel bootstrap and initialization
│   │   └── sidepanel.css        # Side panel specific styles
│   │
│   ├── shared/                  # Shared code used by both modes
│   │   ├── app-core.js          # Core business logic and state management
│   │   └── popup.css            # Base styles shared by both modes
│   │
│   └── background/              # Background service worker
│       └── background.js        # Side panel management and commands
│
├── icons/                       # Extension icons (SVG format)
│   ├── icon-16.svg              # 16x16 toolbar icon
│   ├── icon-32.svg              # 32x32 toolbar icon
│   ├── icon-48.svg              # 48x48 extension management icon
│   ├── icon-128.svg             # 128x128 Chrome Web Store icon
│   └── icon.svg                 # Master icon file
│
└── docs/                        # Documentation
    ├── README.md                # Full documentation and feature guide
    ├── TESTING.md               # Testing instructions and checklist
    ├── RESPONSIVE.md            # Responsive design technical details
    ├── RESPONSIVE-GUIDE.md      # Visual responsive design guide
    ├── RESPONSIVE-SUMMARY.md    # Quick responsive design reference
    ├── ARCHITECTURE.md          # Architecture and design patterns
    └── PROJECT-STRUCTURE.md     # This file
```

## 📂 Directory Purposes

### Root Level

**`manifest.json`**
- Extension configuration file
- Defines permissions, icons, entry points
- Configures popup, side panel, and background worker
- Sets up keyboard shortcuts

**`README.md`**
- Quick start guide
- Installation instructions
- Basic usage examples
- Links to detailed documentation

**`.gitignore`**
- Specifies files to ignore in version control
- Excludes OS files, editor configs, build artifacts

### `src/` - Source Code

All application source code is organized here by feature/mode.

#### `src/popup/`
Popup mode implementation (compact, quick actions).

**`popup.html`**
- HTML structure for popup mode
- Includes header, textarea, controls, list
- Links to shared CSS and app-core.js
- Viewport meta tag for responsive design

**`popup.js`**
- Bootstrap file for popup mode
- Initializes DiscordLinkExtractor with 'popup' mode
- Gathers DOM elements
- Adds mode-switch button handler

#### `src/sidepanel/`
Side panel mode implementation (persistent workspace).

**`sidepanel.html`**
- HTML structure for side panel mode
- Includes mode badge, tips, footer
- Links to shared CSS and side panel CSS
- Viewport meta tag for responsive design

**`sidepanel.js`**
- Bootstrap file for side panel mode
- Initializes DiscordLinkExtractor with 'sidepanel' mode
- Gathers DOM elements
- Listens for messages from other extension parts

**`sidepanel.css`**
- Side panel specific styles
- Extends base styles from popup.css
- Larger spacing and typography
- Responsive breakpoints for side panel

#### `src/shared/`
Code shared between popup and side panel modes.

**`app-core.js`**
- Core business logic (DiscordLinkExtractor class)
- Link extraction and validation
- State management
- UI rendering
- Storage persistence
- Mode detection and responsive handling
- Used by both popup and side panel

**`popup.css`**
- Base styles for both modes
- Typography, colors, layout
- Responsive design with clamp() and media queries
- Component styles (buttons, list items, etc.)
- Shared by both popup and side panel

#### `src/background/`
Background service worker for extension-wide functionality.

**`background.js`**
- Manages side panel behavior
- Handles keyboard shortcuts
- Creates context menu items
- Runs in background, always available

### `icons/` - Extension Icons

All extension icons in SVG format for crisp rendering.

**Icon Sizes:**
- `icon-16.svg` - Toolbar icon (small displays)
- `icon-32.svg` - Toolbar icon (standard)
- `icon-48.svg` - Extension management page
- `icon-128.svg` - Chrome Web Store listing
- `icon.svg` - Master file (same as 128)

**Design:**
- Discord-inspired theme
- Blue gradient background
- Friendly character with link symbol
- Sort/extract indicator

### `docs/` - Documentation

All documentation files organized in one place.

**`README.md`**
- Complete feature documentation
- Architecture overview
- File structure explanation
- Testing instructions
- Browser compatibility

**`TESTING.md`**
- Quick start testing guide
- Feature checklist
- Known limitations
- Debugging tips
- Real Discord links for testing

**`RESPONSIVE.md`**
- Technical responsive implementation
- CSS techniques used
- JavaScript resize handler
- Breakpoint definitions
- Accessibility considerations

**`RESPONSIVE-GUIDE.md`**
- Visual responsive design guide
- Layout examples at different sizes
- Component scaling tables
- Responsive behavior matrix
- Testing checklist

**`RESPONSIVE-SUMMARY.md`**
- Quick responsive design reference
- Key changes summary
- Common values used
- Media query templates

**`ARCHITECTURE.md`**
- Code architecture details
- Design patterns used
- Mode detection system
- State management
- File dependencies

**`PROJECT-STRUCTURE.md`**
- This file
- Directory organization
- File purposes
- Dependency graph

## 🔗 File Dependencies

### Dependency Graph

```
manifest.json
    ├── src/popup/popup.html
    │   ├── src/shared/popup.css
    │   ├── src/shared/app-core.js
    │   └── src/popup/popup.js
    │
    ├── src/sidepanel/sidepanel.html
    │   ├── src/shared/popup.css
    │   ├── src/sidepanel/sidepanel.css
    │   ├── src/shared/app-core.js
    │   └── src/sidepanel/sidepanel.js
    │
    ├── src/background/background.js
    │
    └── icons/
        ├── icon-16.svg
        ├── icon-32.svg
        ├── icon-48.svg
        └── icon-128.svg
```

### Load Order

**Popup Mode:**
1. `popup.html` loads
2. `popup.css` (base styles)
3. `app-core.js` (core logic)
4. `popup.js` (bootstrap)

**Side Panel Mode:**
1. `sidepanel.html` loads
2. `popup.css` (base styles)
3. `sidepanel.css` (side panel styles)
4. `app-core.js` (core logic)
5. `sidepanel.js` (bootstrap)

**Background:**
- `background.js` loads when extension starts
- Runs independently in background

## 🎯 Design Principles

### 1. Separation of Concerns
- **UI** (HTML) separated from **Logic** (JS) and **Styles** (CSS)
- Each mode has its own bootstrap file
- Shared logic in `app-core.js`

### 2. DRY (Don't Repeat Yourself)
- Common code in `src/shared/`
- Both modes use same core logic
- Base styles shared, mode-specific styles extend

### 3. Modularity
- Each directory has a specific purpose
- Files are small and focused
- Easy to locate and modify code

### 4. Scalability
- Easy to add new modes or features
- Clear structure for new developers
- Documentation co-located with code

### 5. Maintainability
- Logical organization
- Clear naming conventions
- Comprehensive documentation

## 📝 Naming Conventions

### Files
- **HTML**: `[mode].html` (e.g., `popup.html`)
- **JavaScript**: `[mode].js` or `[purpose].js`
- **CSS**: `[mode].css` or `[purpose].css`
- **Icons**: `icon-[size].svg`
- **Docs**: `[TOPIC].md` (uppercase)

### Directories
- **Lowercase**: All directory names
- **Hyphenated**: Multi-word names (e.g., `side-panel`)
- **Descriptive**: Clear purpose (e.g., `shared`, `docs`)

### Code
- **Classes**: PascalCase (e.g., `DiscordLinkExtractor`)
- **Functions**: camelCase (e.g., `extractInviteCode`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `FALLBACK_ICON`)
- **Variables**: camelCase (e.g., `displayMode`)

## 🔄 Adding New Features

### Adding a New Mode
1. Create directory in `src/[mode-name]/`
2. Add HTML, JS, CSS files
3. Update `manifest.json` with entry point
4. Import `app-core.js` and `popup.css`
5. Create bootstrap JS file
6. Update documentation

### Adding Shared Functionality
1. Add to `src/shared/app-core.js`
2. Update both mode HTML files if needed
3. Test in both popup and side panel
4. Update documentation

### Adding Styles
- **Shared styles**: Add to `src/shared/popup.css`
- **Mode-specific**: Add to mode's CSS file
- **Responsive**: Use clamp() and media queries

### Adding Documentation
1. Create markdown file in `docs/`
2. Use uppercase for filename
3. Link from main README.md
4. Update PROJECT-STRUCTURE.md

## 🧪 Testing Structure

When testing, verify:
1. **Popup mode** works independently
2. **Side panel mode** works independently
3. **Shared state** persists between modes
4. **Icons** display correctly
5. **Responsive design** works at all sizes

## 📦 Building/Packaging

To package the extension:
1. Ensure all files are in correct locations
2. Verify manifest.json paths are correct
3. Test in Chrome
4. Zip the entire directory (excluding .git, node_modules)
5. Upload to Chrome Web Store

## 🔍 Troubleshooting

### Common Issues

**Extension won't load:**
- Check manifest.json paths
- Verify all referenced files exist
- Check browser console for errors

**Styles not loading:**
- Verify CSS file paths in HTML
- Check relative paths (../ for parent directory)
- Clear browser cache

**Scripts not running:**
- Check script paths in HTML
- Verify load order (app-core.js before bootstrap)
- Check browser console for errors

**Icons not showing:**
- Verify icon paths in manifest.json
- Check icons/ directory exists
- Ensure SVG files are valid

## 📚 Additional Resources

- [Chrome Extension Documentation](https://developer.chrome.com/docs/extensions/)
- [Manifest V3 Migration Guide](https://developer.chrome.com/docs/extensions/mv3/intro/)
- [Side Panel API](https://developer.chrome.com/docs/extensions/reference/sidePanel/)
- [Discord API Documentation](https://discord.com/developers/docs)

---

**Last Updated**: March 2026  
**Version**: 1.0.0
