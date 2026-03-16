# Quick Start Guide

## 🚀 Installation (30 seconds)

1. Open Chrome → `chrome://extensions/`
2. Enable "Developer mode" (top-right toggle)
3. Click "Load unpacked"
4. Select this folder
5. Done! ✅

## 💡 Usage

### Popup Mode (Quick Actions)
```
Click extension icon → Paste Discord links → Done!
```

### Side Panel Mode (Persistent)
```
Right-click icon → "Open in Side Panel"
OR
Press Ctrl+Shift+D (Cmd+Shift+D on Mac)
```

## 📂 Project Structure

```
src/
├── popup/         → Popup mode files
├── sidepanel/     → Side panel mode files
├── shared/        → Shared code (app-core.js, popup.css)
└── background/    → Background worker

icons/             → Extension icons (SVG)
docs/              → All documentation
```

## 🔧 Key Files

| File | Purpose |
|------|---------|
| `manifest.json` | Extension configuration |
| `src/shared/app-core.js` | Core business logic |
| `src/shared/popup.css` | Base styles |
| `src/popup/popup.js` | Popup bootstrap |
| `src/sidepanel/sidepanel.js` | Side panel bootstrap |

## 📖 Documentation

- **[README.md](./README.md)** - Overview and features
- **[docs/README.md](./docs/README.md)** - Full documentation
- **[docs/TESTING.md](./docs/TESTING.md)** - Testing guide
- **[docs/PROJECT-STRUCTURE.md](./docs/PROJECT-STRUCTURE.md)** - Structure details
- **[ORGANIZATION.md](./ORGANIZATION.md)** - Organization summary

## 🧪 Quick Test

```
1. Click extension icon
2. Paste: discord.gg/test123
3. Link should appear immediately
4. Click "Open in Side Panel" button
5. Verify link persists in side panel
```

## 🛠️ Development

### Making Changes

**Popup mode:**
- Edit `src/popup/popup.html` or `src/popup/popup.js`

**Side panel mode:**
- Edit `src/sidepanel/sidepanel.html` or `src/sidepanel/sidepanel.js`

**Shared logic:**
- Edit `src/shared/app-core.js`

**Styles:**
- Base: `src/shared/popup.css`
- Side panel: `src/sidepanel/sidepanel.css`

### After Changes

1. Go to `chrome://extensions/`
2. Click reload icon on extension card
3. Test your changes

## ❓ Common Issues

**Extension won't load:**
- Check manifest.json for errors
- Verify all file paths are correct

**Styles not working:**
- Clear browser cache
- Check CSS file paths in HTML

**Links not extracting:**
- Check browser console (F12)
- Verify Discord link format

## 📞 Need Help?

- Check [docs/README.md](./docs/README.md) for detailed info
- Check [docs/TESTING.md](./docs/TESTING.md) for testing help
- Check browser console for errors (F12)

---

**Version**: 1.0.0  
**Last Updated**: March 2026
