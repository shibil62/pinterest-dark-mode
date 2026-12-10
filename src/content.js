(() => {
  const CLS = "pdm-on";
  const root = document.documentElement;
  const apply = (on) => root.classList.toggle(CLS, !!on);

  // Instant apply from cache (avoids a white flash), default ON
  let cached = null;
  try { cached = localStorage.getItem("pdm-enabled"); } catch (e) {}
  apply(cached === null ? true : cached === "1");

  // Source of truth: extension storage
  chrome.storage.local.get({ enabled: true }, ({ enabled }) => {
    apply(enabled);
    try { localStorage.setItem("pdm-enabled", enabled ? "1" : "0"); } catch (e) {}
  });

  chrome.storage.onChanged.addListener((changes) => {
    if (changes.enabled) {
      apply(changes.enabled.newValue);
      try { localStorage.setItem("pdm-enabled", changes.enabled.newValue ? "1" : "0"); } catch (e) {}
    }
  });

  // Pinterest is an SPA and may reset <html> classes; keep ours.
  new MutationObserver(() => {
    chrome.storage.local.get({ enabled: true }, ({ enabled }) => {
      if (enabled !== root.classList.contains(CLS)) apply(enabled);
    });
  }).observe(root, { attributes: true, attributeFilter: ["class"] });
})();
