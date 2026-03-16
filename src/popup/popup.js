/**
 * Popup Mode Bootstrap
 * Initializes the app in popup mode (compact, quick actions)
 */

// Detect display mode
const displayMode = 'popup';

// Initialize the shared app core
const app = new DiscordLinkExtractor(displayMode);

// Gather DOM elements
const elements = {
  container: document.getElementById('appContainer'),
  inviteInput: document.getElementById('inviteInput'),
  sortBtn: document.getElementById('sortBtn'),
  openBtn: document.getElementById('openBtn'),
  inviteList: document.getElementById('inviteList'),
  toggleBtn: document.getElementById('toggleBtn'),
  toggleIcon: document.getElementById('toggleIcon'),
  listContainer: document.getElementById('listContainer')
};

// Initialize the app
app.init(elements);

// Add popup-specific behavior: button to switch to side panel
const openSidePanelBtn = document.getElementById('openSidePanelBtn');
if (openSidePanelBtn) {
  openSidePanelBtn.addEventListener('click', async () => {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    await chrome.sidePanel.open({ windowId: tab.windowId });
    // Close popup after opening side panel
    window.close();
  });
}
