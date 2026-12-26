(() => {
  "use strict";

  const containerId = "GTM-NNZZZ7MR";
  if (window.__unquietArchiveGtmLoaded) return;
  window.__unquietArchiveGtmLoaded = true;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });

  const firstScript = document.getElementsByTagName("script")[0];
  const tag = document.createElement("script");
  tag.async = true;
  tag.src = "https://www.googletagmanager.com/gtm.js?id=" + containerId;
  firstScript.parentNode.insertBefore(tag, firstScript);
})();
