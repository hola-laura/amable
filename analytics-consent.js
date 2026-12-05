(() => {
  const ID = "GTM-M9D8PJB7";
  const KEY = "amable-analytics-consent";
  // Versión 2 (diciembre de 2026): «Vale» también permite medir si los anuncios de Google Ads funcionan.
  // Quien aceptó la versión 1 (solo analítica) vuelve a ver el aviso una vez.
  const VKEY = "amable-consent-version";
  const VERSION = "2";
  const isEnglish = document.documentElement.lang.toLowerCase().startsWith("en");
  const text = isEnglish
    ? { body: "We use cookies to improve the site and to see whether our ads work, only if you say yes.", privacy: "Privacy information", reject: "No thanks", accept: "OK" }
    : { body: "Usamos cookies para mejorar la web y saber si nuestros anuncios funcionan, solo si aceptas.", privacy: "Información de privacidad", reject: "No, gracias", accept: "Vale" };

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    wait_for_update: 500
  });

  let loaded = false;
  // ads: medir conversiones de Google Ads. ad_personalization sigue denegado siempre: sin remarketing ni anuncios personalizados.
  function updateConsent(granted, ads) {
    window.gtag("consent", "update", {
      analytics_storage: granted ? "granted" : "denied",
      ad_storage: granted && ads ? "granted" : "denied",
      ad_user_data: granted && ads ? "granted" : "denied",
      ad_personalization: "denied"
    });
  }
  function loadTagManager() {
    if (loaded) return;
    loaded = true;
    window.gtag("js", new Date());
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtm.js?id=" + encodeURIComponent(ID);
    document.head.appendChild(script);
  }
  function saveChoice(granted) {
    try { localStorage.setItem(KEY, granted ? "granted" : "denied"); localStorage.setItem(VKEY, VERSION); } catch (_) {}
    updateConsent(granted, true);
    if (granted) loadTagManager();
    const banner = document.getElementById("amable-consent-banner");
    if (banner) banner.remove();
    ensureLauncher();
  }
  function openBanner() {
    if (document.getElementById("amable-consent-banner")) return;
    const banner = document.createElement("section");
    banner.id = "amable-consent-banner";
    banner.setAttribute("role", "region");
    banner.setAttribute("aria-labelledby", "amable-consent-title");
    banner.innerHTML =
      '<p class="amable-consent-body" id="amable-consent-title"><span></span> <a class="amable-consent-privacy" href="' +
      (isEnglish ? "/en/privacy" : "/privacidad") +
      '"></a></p><div class="amable-consent-actions"><button type="button" class="amable-consent-reject"></button><button type="button" class="amable-consent-accept"></button></div>';
    banner.querySelector(".amable-consent-body span").textContent = text.body;
    banner.querySelector(".amable-consent-privacy").textContent = text.privacy;
    banner.querySelector(".amable-consent-reject").textContent = text.reject;
    banner.querySelector(".amable-consent-accept").textContent = text.accept;
    banner.querySelector(".amable-consent-reject").addEventListener("click", () => saveChoice(false));
    banner.querySelector(".amable-consent-accept").addEventListener("click", () => saveChoice(true));
    document.body.appendChild(banner);
  }
  function ensureLauncher() {
    return;
    if (document.getElementById("amable-consent-launcher")) return;
    const launcher = document.createElement("button");
    launcher.id = "amable-consent-launcher";
    launcher.type = "button";
    launcher.textContent = text.manage;
    launcher.addEventListener("click", openBanner);
    document.body.appendChild(launcher);
  }
  function init() {
    const read = (k) => { try { return localStorage.getItem(k); } catch (_) { return null; } };
    const choice = read(KEY);
    const current = read(VKEY) === VERSION;
    if (choice === "granted") {
      updateConsent(true, current);
      loadTagManager();
      if (!current) openBanner();
    } else if (choice !== "denied") {
      openBanner();
    }
    ensureLauncher();
    document.querySelectorAll("[data-amable-open-consent]").forEach((button) => button.addEventListener("click", openBanner));
  }

  // Conversiones: se dejan en dataLayer para que Tag Manager las envíe a GA4 (solo si hay consentimiento).
  function track(name, params) {
    let consent = null;
    try { consent = localStorage.getItem(KEY); } catch (_) {}
    if (consent !== "granted") return;
    window.dataLayer.push(Object.assign({ event: name, page_language: isEnglish ? "en" : "es" }, params || {}));
  }
  document.addEventListener("click", (event) => {
    const link = event.target && event.target.closest ? event.target.closest("a[href]") : null;
    if (!link) return;
    const href = link.getAttribute("href") || "";
    let method = "";
    if (/^https:\/\/wa\.me\//.test(href)) method = "whatsapp";
    else if (/^https:\/\/calendar\.app\.google\//.test(href)) method = "booking";
    else if (/^mailto:/.test(href)) method = "email";
    else if (/^tel:/.test(href)) method = "phone";
    if (method) track("contact_click", { contact_method: method });
  }, true);
  function watchForm() {
    const form = document.getElementById("f");
    if (!form || !("MutationObserver" in window)) return;
    const observer = new MutationObserver(() => {
      if (form.querySelector(".gracias")) { observer.disconnect(); track("generate_lead", { form_id: "contacto" }); }
    });
    observer.observe(form, { childList: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", watchForm, { once: true });
  else watchForm();

  const style = document.createElement("style");
  style.textContent = `
    #amable-consent-banner{position:fixed;z-index:2147483000;left:16px;bottom:16px;width:min(380px,calc(100% - 32px));padding:16px 18px;background:#fff;color:#111;border:1px solid rgba(17,17,17,.12);border-radius:16px;box-shadow:0 12px 36px rgba(0,0,0,.18);font:14.5px/1.45 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
    #amable-consent-banner p{margin:0 0 12px}
    #amable-consent-banner a{color:#004833;text-underline-offset:3px;white-space:nowrap}
    .amable-consent-actions{display:flex;gap:8px}.amable-consent-actions button{flex:1}
    .amable-consent-actions button,#amable-consent-launcher{font:600 14px/1.2 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;cursor:pointer}
    .amable-consent-actions button{min-height:42px;padding:9px 14px;border:1px solid #004833;border-radius:999px;background:#fff;color:#004833}
    .amable-consent-actions .amable-consent-accept{background:#004833;color:#fff}
    #amable-consent-launcher{position:fixed;z-index:2147482999;right:16px;bottom:16px;min-height:42px;padding:10px 14px;border:1px solid rgba(0,72,51,.35);border-radius:999px;background:#fff;color:#004833;box-shadow:0 4px 16px rgba(0,0,0,.12)}
    #amable-consent-banner button:focus-visible,#amable-consent-launcher:focus-visible{outline:3px solid #A8C8F8;outline-offset:2px}
    [data-amable-open-consent]{border:0;background:none;color:#004833;text-decoration:underline;font:inherit;cursor:pointer;padding:0}
    @media(max-width:700px){#amable-consent-banner{left:10px;right:10px;bottom:10px;width:auto}}
  `;
  document.head.appendChild(style);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();