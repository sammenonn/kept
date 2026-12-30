// Kept: shows notifications. It does not cache the app, so updates arrive as usual.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("push", e => {
  let d = {};
  try { d = e.data.json(); } catch (x) {}
  e.waitUntil(self.registration.showNotification(d.title || "Kept", {
    body: d.body || "New message", icon: "icon.png", badge: "icon.png",
    tag: d.chat || "kept", renotify: true, data: { chat: d.chat || "" }
  }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const chat = e.notification.data && e.notification.data.chat, home = self.registration.scope;
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(list => {
    const open = list.find(c => c.url.startsWith(home));
    if (open) { if (chat) open.postMessage({ chat }); return open.focus(); }
    return self.clients.openWindow(chat ? home + "?chat=" + encodeURIComponent(chat) : home);
  }));
});
