/**
 * Background Service Worker
 * Manages side panel behavior and extension commands
 */

// Handle extension icon click - toggle between popup and side panel
chrome.action.onClicked.addListener(async (tab) => {
  // This won't fire if default_popup is set, but we keep it for future flexibility
  await chrome.sidePanel.open({ windowId: tab.windowId });
});

// Handle keyboard shortcut to open side panel
chrome.commands.onCommand.addListener(async (command) => {
  if (command === 'open-side-panel') {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    await chrome.sidePanel.open({ windowId: tab.windowId });
  }
});

// Optional: Add context menu to switch modes
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: 'open-side-panel',
    title: 'Open in Side Panel',
    contexts: ['action']
  });
});

chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  if (info.menuItemId === 'open-side-panel') {
    await chrome.sidePanel.open({ windowId: tab.windowId });
  }
});
