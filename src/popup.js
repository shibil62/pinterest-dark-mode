const t = document.getElementById("toggle");
chrome.storage.local.get({ enabled: true }, ({ enabled }) => { t.checked = enabled; });
t.addEventListener("change", () => chrome.storage.local.set({ enabled: t.checked }));
