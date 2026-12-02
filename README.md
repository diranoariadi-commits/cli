{
  "manifest_version": 3,
  "name": "Tab Locker",
  "version": "1.0",
  "description": "Kunci tab browser dengan PIN/Password.",
  "permissions": ["tabs", "storage", "scripting", "activeTab"],
  "host_permissions": ["<all_urls>"],
  "action": {
    "default_popup": "popup.html"
  },
  "background": {
    "service_worker": "background.js"
  }
}
