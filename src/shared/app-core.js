/**
 * Shared App Core
 * Contains all business logic, state management, and UI rendering
 * Used by both popup and side panel modes
 */

class DiscordLinkExtractor {
  constructor(displayMode = 'popup') {
    this.displayMode = displayMode; // 'popup' | 'sidepanel'
    this.invites = [];
    this.selectedIndex = -1;
    this.isExpanded = true;
    
    // DOM elements (will be initialized by init())
    this.elements = {};
  }

  /**
   * Initialize the app with DOM elements
   */
  init(elements) {
    this.elements = elements;
    this.attachEventListeners();
    this.restore();
    
    // Apply mode-specific styling
    this.applyModeStyles();
  }

  /**
   * Apply mode-specific styles and behaviors
   */
  applyModeStyles() {
    const container = this.elements.container;
    
    if (this.displayMode === 'sidepanel') {
      container.classList.add('sidepanel-mode');
      // Side panel is more spacious, can show more content
      if (this.elements.inviteList) {
        // Responsive max height based on viewport
        const viewportHeight = window.innerHeight;
        const maxHeight = Math.min(600, viewportHeight * 0.6);
        this.elements.inviteList.style.maxHeight = `${maxHeight}px`;
      }
    } else {
      container.classList.add('popup-mode');
      // Popup is compact
      if (this.elements.inviteList) {
        // Responsive max height based on viewport
        const viewportHeight = window.innerHeight;
        const maxHeight = Math.min(400, viewportHeight * 0.5);
        this.elements.inviteList.style.maxHeight = `${maxHeight}px`;
      }
    }
    
    // Add resize listener for responsive adjustments
    this.handleResize();
    window.addEventListener('resize', () => this.handleResize());
  }

  /**
   * Handle window resize for responsive layout
   */
  handleResize() {
    if (!this.elements.inviteList) return;
    
    const viewportHeight = window.innerHeight;
    const viewportWidth = window.innerWidth;
    
    if (this.displayMode === 'sidepanel') {
      // Adjust side panel based on viewport
      const maxHeight = Math.min(600, viewportHeight * 0.6);
      this.elements.inviteList.style.maxHeight = `${maxHeight}px`;
      
      // Handle narrow side panels
      if (viewportWidth < 400) {
        this.elements.container.style.padding = '12px';
      } else if (viewportWidth < 600) {
        this.elements.container.style.padding = '18px';
      } else {
        this.elements.container.style.padding = '24px';
      }
    } else {
      // Adjust popup based on viewport
      const maxHeight = Math.min(400, viewportHeight * 0.5);
      this.elements.inviteList.style.maxHeight = `${maxHeight}px`;
    }
  }

  /**
   * Attach all event listeners
   */
  attachEventListeners() {
    const { inviteInput, sortBtn, openBtn, toggleBtn } = this.elements;

    inviteInput.addEventListener('input', () => this.processInput());
    sortBtn.addEventListener('click', () => this.processInput());
    openBtn.addEventListener('click', () => this.openAllLinks());
    toggleBtn.addEventListener('click', () => this.toggleList());
  }

  /**
   * Extract invite code from a Discord link
   */
  extractInviteCode(input) {
    const trimmed = input.trim();
    const patterns = [
      /(?:https?:\/\/)?discord\.gg\/([A-Za-z0-9-]+)/i,
      /(?:https?:\/\/)?discord\.com\/invite\/([A-Za-z0-9-]+)/i,
      /discord\.gg\/([A-Za-z0-9-]+)/i
    ];

    for (const pattern of patterns) {
      const match = trimmed.match(pattern);
      if (match) return match[1];
    }
    return null;
  }

  /**
   * Extract all Discord links from text
   */
  extractAllDiscordLinks(text) {
    const patterns = [
      /(?:https?:\/\/)?discord\.gg\/([A-Za-z0-9-]+)/gi,
      /(?:https?:\/\/)?discord\.com\/invite\/([A-Za-z0-9-]+)/gi
    ];

    const found = new Set();
    
    for (const pattern of patterns) {
      const matches = text.matchAll(pattern);
      for (const match of matches) {
        found.add(match[1]);
      }
    }

    return Array.from(found).map(code => this.buildInviteUrl(code));
  }

  /**
   * Build invite URL from code
   */
  buildInviteUrl(code) {
    return `https://discord.gg/${code}`;
  }

  /**
   * Build guild icon URL
   */
  buildGuildIconUrl(guild) {
    const FALLBACK_ICON = "data:image/svg+xml;utf8," +
      encodeURIComponent(`
        <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64">
          <rect width="100%" height="100%" rx="32" fill="#374151"/>
          <text x="50%" y="56%" text-anchor="middle" font-size="30" fill="white" font-family="Arial">!</text>
        </svg>
      `);

    if (!guild || !guild.id || !guild.icon) {
      return FALLBACK_ICON;
    }
    return `https://cdn.discordapp.com/icons/${guild.id}/${guild.icon}.png?size=128`;
  }

  /**
   * Validate a Discord invite
   */
  async validateInvite(rawInput) {
    const code = this.extractInviteCode(rawInput);

    if (!code) return null;

    const apiUrl = `https://discord.com/api/v10/invites/${encodeURIComponent(code)}?with_counts=true`;

    try {
      const response = await fetch(apiUrl);

      if (!response.ok) {
        return {
          raw: rawInput,
          code,
          url: this.buildInviteUrl(code),
          valid: false,
          name: "Invalid Link",
          icon: this.buildGuildIconUrl(null)
        };
      }

      const data = await response.json();
      const guildName = data?.guild?.name || data?.channel?.name || "Unknown Community";

      return {
        raw: rawInput,
        code,
        url: this.buildInviteUrl(code),
        valid: true,
        name: guildName,
        icon: this.buildGuildIconUrl(data.guild)
      };
    } catch (error) {
      return {
        raw: rawInput,
        code,
        url: this.buildInviteUrl(code),
        valid: false,
        name: "Invalid Link",
        icon: this.buildGuildIconUrl(null)
      };
    }
  }

  /**
   * Sort invites (valid first, then alphabetically)
   */
  sortInvites(items) {
    return [...items].sort((a, b) => {
      if (a.valid !== b.valid) {
        return a.valid ? -1 : 1;
      }
      return a.name.localeCompare(b.name);
    });
  }

  /**
   * Escape HTML for safe rendering
   */
  escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (char) => {
      const map = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        "\"": "&quot;",
        "'": "&#039;"
      };
      return map[char];
    });
  }

  /**
   * Process input and extract Discord links
   */
  async processInput() {
    const inputText = this.elements.inviteInput.value;
    const foundLinks = this.extractAllDiscordLinks(inputText);

    if (!foundLinks.length) {
      this.invites = [];
      this.selectedIndex = -1;
      this.renderList();
      this.updateOpenButton();
      this.persist();
      return;
    }

    // Immediately display links with placeholder data
    this.invites = foundLinks.map(url => {
      const code = this.extractInviteCode(url);
      return {
        raw: url,
        code,
        url,
        valid: null,
        name: "Validating...",
        icon: this.buildGuildIconUrl(null)
      };
    });

    this.selectedIndex = -1;
    this.renderList();
    this.updateOpenButton();

    // Validate in the background
    const results = await Promise.all(foundLinks.map(link => this.validateInvite(link)));
    this.invites = this.sortInvites(results.filter(Boolean));
    this.selectedIndex = this.invites.findIndex(item => item.valid);

    this.renderList();
    this.updateOpenButton();
    this.persist();
  }

  /**
   * Render the invite list
   */
  renderList() {
    const { inviteList } = this.elements;
    inviteList.innerHTML = "";

    if (!this.invites.length) {
      this.renderEmptyState("Paste any text to extract Discord invite links.");
      return;
    }

    this.invites.forEach((item, index) => {
      const li = document.createElement("li");
      li.className = `invite-item ${item.valid ? "" : "invalid"} ${this.selectedIndex === index ? "selected" : ""}`;

      li.innerHTML = `
        <img class="invite-icon" src="${item.icon}" alt="icon">
        <div class="invite-content">
          <div class="invite-name">${this.escapeHtml(item.name)}</div>
          <div class="invite-url">${this.escapeHtml(item.url)}</div>
        </div>
        <button class="delete-btn" data-index="${index}" title="Delete">×</button>
      `;

      li.addEventListener("click", (event) => {
        if (event.target.classList.contains("delete-btn")) return;
        this.selectItem(index);
      });

      const deleteBtn = li.querySelector(".delete-btn");
      deleteBtn.addEventListener("click", (event) => {
        event.stopPropagation();
        this.deleteItem(index);
      });

      inviteList.appendChild(li);
    });
  }

  /**
   * Render empty state
   */
  renderEmptyState(message) {
    this.elements.inviteList.innerHTML = `<li class="empty-state">${this.escapeHtml(message)}</li>`;
  }

  /**
   * Select an item
   */
  selectItem(index) {
    this.selectedIndex = index;
    this.renderList();
    this.updateOpenButton();
    this.persist();
  }

  /**
   * Delete an item
   */
  deleteItem(index) {
    this.invites.splice(index, 1);

    if (this.selectedIndex === index) {
      this.selectedIndex = -1;
    } else if (this.selectedIndex > index) {
      this.selectedIndex -= 1;
    }

    if (this.selectedIndex === -1) {
      this.selectedIndex = this.invites.findIndex(item => item.valid);
    }

    this.renderList();
    this.updateOpenButton();
    this.persist();
  }

  /**
   * Update open button state
   */
  updateOpenButton() {
    const { openBtn } = this.elements;
    const hasValidItems = this.invites.some(item => item.valid);

    openBtn.hidden = this.invites.length === 0;
    openBtn.disabled = !hasValidItems;
    
    const validCount = this.invites.filter(item => item.valid).length;
    if (validCount > 0) {
      openBtn.textContent = `Open All (${validCount})`;
    } else {
      openBtn.textContent = 'Open All';
    }
  }

  /**
   * Open all valid links
   */
  async openAllLinks() {
    const validInvites = this.invites.filter(item => item.valid);
    
    if (validInvites.length === 0) return;

    for (const invite of validInvites) {
      await chrome.tabs.create({
        url: invite.url,
        active: false
      });
    }
  }

  /**
   * Toggle list expand/collapse
   */
  toggleList() {
    this.isExpanded = !this.isExpanded;
    this.updateToggleState();
    this.persist();
  }

  /**
   * Update toggle button state
   */
  updateToggleState() {
    const { listContainer, toggleIcon, toggleBtn } = this.elements;
    
    if (this.isExpanded) {
      listContainer.classList.remove("minimized");
      toggleIcon.textContent = "▼";
      toggleBtn.title = "Minimize";
    } else {
      listContainer.classList.add("minimized");
      toggleIcon.textContent = "▶";
      toggleBtn.title = "Expand";
    }
  }

  /**
   * Persist state to storage
   */
  async persist() {
    await chrome.storage.local.set({
      savedInvites: this.invites,
      savedSelectedIndex: this.selectedIndex,
      savedInput: this.elements.inviteInput.value,
      savedIsExpanded: this.isExpanded
    });
  }

  /**
   * Restore state from storage
   */
  async restore() {
    const data = await chrome.storage.local.get([
      "savedInvites",
      "savedSelectedIndex",
      "savedInput",
      "savedIsExpanded"
    ]);

    this.invites = Array.isArray(data.savedInvites) ? data.savedInvites : [];
    this.selectedIndex = typeof data.savedSelectedIndex === "number" ? data.savedSelectedIndex : -1;
    this.elements.inviteInput.value = typeof data.savedInput === "string" ? data.savedInput : "";
    this.isExpanded = typeof data.savedIsExpanded === "boolean" ? data.savedIsExpanded : true;

    this.updateToggleState();

    if (!this.invites.length) {
      this.renderEmptyState("Paste any text to extract Discord invite links.");
    } else {
      this.renderList();
    }

    this.updateOpenButton();
  }
}

// Export for use in both popup and sidepanel
window.DiscordLinkExtractor = DiscordLinkExtractor;
