# Discord Link Extractor - Dual Mode Extension

A Chrome extension that extracts and validates Discord invite links from any text. Supports both **popup mode** (quick actions) and **side panel mode** (persistent workspace).

## Features

- 🔍 **Automatic Link Extraction**: Paste any text and Discord links are instantly extracted
- ✅ **Link Validation**: Validates links against Discord API and shows server names/icons
- 📋 **Dual Display Modes**: 
  - **Popup Mode**: Compact, quick access from toolbar
  - **Side Panel Mode**: Persistent panel that stays open while browsing
- 📱 **Fully Responsive**: Adapts to any screen size (320px - unlimited)
- 🚀 **Bulk Actions**: Open all valid links at once
- 💾 **State Persistence**: Your links and settings are saved across sessions
- 🎨 **Modern UI**: Clean, dark-themed interface with smooth animations
- ♿ **Accessible**: WCAG 2.1 compliant with keyboard navigation and screen reader support

## Architecture

### Display Modes

#### 1. Popup Mode
- **Trigger**: Click extension icon in toolbar
- **Behavior**: Opens as a standard popup (closes when focus is lost)
- **Use Case**: Quick link extraction and validation
- **Layout**: Compact (450px width, optimized for short tasks)

#### 2. Side Panel Mode
- **Trigger**: 
  - Right-click extension icon → "Open in Side Panel"
  - Keyboard shortcut: `Ctrl+Shift+D` (Windows/Linux) or `Cmd+Shift+D` (Mac)
  - Click "⇄ Side Panel" button in popup
- **Behavior**: Opens as a persistent right-side panel
- **Use Case**: Multi-step workflows, continuous link collection while browsing
- **Layout**: Spacious (fixed width, stays open across tabs)

### File Structure

```
discord-link-extractor/
├── manifest.json           # Extension configuration (supports both modes)
├── background.js           # Service worker (manages side panel)
├── app-core.js            # Shared business logic (used by both modes)
│
├── popup.html             # Popup mode HTML
├── popup.js               # Popup mode bootstrap
├── popup.css              # Shared base styles
│
├── sidepanel.html         # Side panel mode HTML
├── sidepanel.js           # Side panel mode bootstrap
├── sidepanel.css          # Side panel specific styles
│
└── README.md              # This file
```

### Code Architecture

```
┌─────────────────────────────────────────────────┐
│                  manifest.json                   │
│  - Defines both popup and sidepanel entrypoints │
│  - Declares permissions and commands            │
└─────────────────────────────────────────────────┘
                        │
        ┌───────────────┴───────────────┐
        │                               │
        ▼                               ▼
┌──────────────┐              ┌──────────────────┐
│ background.js│              │   app-core.js    │
│              │              │                  │
│ - Manages    │              │ - Shared logic   │
│   side panel │              │ - State mgmt     │
│ - Commands   │              │ - API calls      │
│ - Context    │              │ - UI rendering   │
│   menu       │              │ - Mode detection │
└──────────────┘              └──────────────────┘
                                       │
                        ┌──────────────┴──────────────┐
                        │                             │
                        ▼                             ▼
              ┌──────────────────┐        ┌──────────────────┐
              │   Popup Mode     │        │ Side Panel Mode  │
              │                  │        │                  │
              │ popup.html       │        │ sidepanel.html   │
              │ popup.js         │        │ sidepanel.js     │
              │ popup.css        │        │ sidepanel.css    │
              │                  │        │                  │
              │ - Compact layout │        │ - Spacious       │
              │ - Quick actions  │        │ - Persistent     │
              │ - Auto-closes    │        │ - Multi-step     │
              └──────────────────┘        └──────────────────┘
```

## Implementation Details

### Mode Detection

The `displayMode` is determined at bootstrap time:

```javascript
// In popup.js
const displayMode = 'popup';
const app = new DiscordLinkExtractor(displayMode);

// In sidepanel.js
const displayMode = 'sidepanel';
const app = new DiscordLinkExtractor(displayMode);
```

### Shared Core (`app-core.js`)

The `DiscordLinkExtractor` class contains all business logic:

- **State Management**: `invites`, `selectedIndex`, `isExpanded`
- **Link Extraction**: Regex-based Discord link detection
- **API Integration**: Discord API validation
- **UI Rendering**: DOM manipulation for list display
- **Persistence**: Chrome storage API integration
- **Mode Awareness**: Applies mode-specific styles via `applyModeStyles()`

### Mode-Specific Behavior

**Popup Mode** (`popup.js`):
- Initializes app with `displayMode = 'popup'`
- Adds button to switch to side panel
- Closes after opening side panel

**Side Panel Mode** (`sidepanel.js`):
- Initializes app with `displayMode = 'sidepanel'`
- Listens for messages from other extension parts
- Provides persistent workspace

### State Persistence

Both modes share the same Chrome storage keys:
- `savedInvites`: Array of validated invite objects
- `savedSelectedIndex`: Currently selected item
- `savedInput`: Textarea content
- `savedIsExpanded`: List expand/collapse state

This ensures seamless state sharing between modes.

## Testing Locally

### 1. Load the Extension

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable "Developer mode" (toggle in top-right)
3. Click "Load unpacked"
4. Select the extension directory

### 2. Test Popup Mode

1. Click the extension icon in the toolbar
2. Paste text containing Discord links (e.g., `discord.gg/example`)
3. Links should appear immediately and validate in background
4. Test features:
   - Link extraction from messy text
   - Validation (valid/invalid indicators)
   - Selection (click items)
   - Deletion (× button)
   - Open All button
   - Expand/collapse toggle

### 3. Test Side Panel Mode

**Method 1: Context Menu**
1. Right-click the extension icon
2. Select "Open in Side Panel"
3. Panel should open on the right side

**Method 2: Keyboard Shortcut**
1. Press `Ctrl+Shift+D` (Windows/Linux) or `Cmd+Shift+D` (Mac)
2. Panel should toggle open/closed

**Method 3: From Popup**
1. Open popup mode
2. Click "⇄ Side Panel" button in top-right
3. Popup should close and side panel should open

### 4. Test Mode Switching

1. Add links in popup mode
2. Switch to side panel mode
3. Verify links persist
4. Add more links in side panel
5. Close side panel and reopen popup
6. Verify all links are still present

### 5. Test Persistence

1. Add several Discord links
2. Close the extension (popup or side panel)
3. Reopen in either mode
4. Verify links, selection, and expand state are restored

## Sample Test Data

Paste this text to test link extraction:

```
Check out these Discord servers:
https://discord.gg/example1
Join us at discord.com/invite/example2
Also: discord.gg/example3

Some random text with links embedded:
Visit https://discord.gg/example4 for more info
```

## Customization

### Changing Side Panel Width

Edit `sidepanel.css`:

```css
.sidepanel-container {
  width: 500px; /* Adjust as needed */
}
```

### Changing Popup Size

Edit `popup.css`:

```css
body {
  width: 450px; /* Adjust as needed */
}
```

### Adding New Features

To add features that work in both modes:

1. Add logic to `app-core.js` in the `DiscordLinkExtractor` class
2. Add UI elements to both `popup.html` and `sidepanel.html`
3. Reference elements in bootstrap files (`popup.js`, `sidepanel.js`)
4. No duplication needed - core logic is shared!

## Browser Compatibility

- ✅ Chrome 114+ (Side Panel API support)
- ✅ Edge 114+ (Chromium-based)
- ❌ Firefox (Side Panel API not yet supported)
- ❌ Safari (Extension Manifest V3 limited support)

## Permissions

- `storage`: Save links and settings
- `sidePanel`: Enable side panel mode
- `https://discord.com/*`: Validate invite links
- `https://cdn.discordapp.com/*`: Load server icons

## Summary of Changes

### Files Added
- `background.js` - Service worker for side panel management
- `app-core.js` - Shared business logic and state management with responsive resize handler
- `sidepanel.html` - Side panel mode HTML with viewport meta tag
- `sidepanel.js` - Side panel mode bootstrap
- `sidepanel.css` - Side panel specific styles with responsive design
- `README.md` - Documentation
- `TESTING.md` - Testing guide
- `RESPONSIVE.md` - Comprehensive responsive design documentation

### Files Modified
- `manifest.json` - Added side panel support, permissions, commands
- `popup.html` - Added mode switch button, loads shared core, viewport meta tag
- `popup.js` - Refactored to bootstrap shared core
- `popup.css` - Added mode switch button styles, responsive design with clamp() and media queries
- `sidepanel.css` - Added responsive breakpoints and fluid scaling
- `app-core.js` - Added dynamic resize handler for responsive behavior

### Key Design Decisions

1. **Shared Core Pattern**: All business logic in `app-core.js` prevents duplication
2. **Mode Detection**: Simple string-based detection (`'popup'` | `'sidepanel'`)
3. **Bootstrap Files**: Thin wrappers that initialize the shared core
4. **State Persistence**: Single source of truth in Chrome storage
5. **CSS Inheritance**: `sidepanel.css` extends `popup.css` for consistency
6. **No Heavy Abstractions**: Simple, maintainable code over complex frameworks
7. **Responsive Design**: Fluid typography with `clamp()`, flexible layouts, and media queries
8. **Dynamic Resizing**: JavaScript resize handler for optimal viewport adaptation
9. **Mobile-First**: Minimum width 320px, scales up to any size
10. **Touch-Optimized**: 44px minimum tap targets, adequate spacing

## Future Enhancements

- [ ] Add content script to extract links from current page
- [ ] Add batch import/export functionality
- [ ] Add link categorization and tagging
- [ ] Add search/filter for large link collections
- [ ] Add analytics (link click tracking)
- [ ] Add dark/light theme toggle
