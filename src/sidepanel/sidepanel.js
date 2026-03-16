/**
 * Side Panel Mode Bootstrap
 * Initializes the app in side panel mode (persistent, spacious layout)
 */

// Detect display mode
const displayMode = 'sidepanel';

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

// Side panel specific: Listen for messages from other parts of the extension
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'PASTE_TEXT') {
    // Allow other parts of extension to send text to side panel
    elements.inviteInput.value = message.text;
    app.processInput();
    sendResponse({ success: true });
  }
});

// Log that side panel is ready
console.log('Discord Link Extractor - Side Panel Mode initialized');
