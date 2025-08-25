// background.js

// Create context menu on extension install
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "decryptMasked",
    title: "Decrypt Masked Text",
    contexts: ["editable"],
  });
  console.log("Context menu 'Decrypt Masked Text' created.");
});

// Handle context menu clicks
chrome.contextMenus.onClicked.addListener((info, tab) => {
  console.log("Context menu clicked:", info.menuItemId, "on tab:", tab.id);

  if (info.menuItemId === "decryptMasked" && tab.id) {
    chrome.tabs.sendMessage(tab.id, { action: "decrypt" });
  }
});
