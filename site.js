(function () {
  'use strict';
  var KEY = 'cc-consent-v1', choice = null;
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  choice = get();
  // Anything that sets cookies (analytics, ads) must be loaded only inside this function.
  function onConsent() {
    window.ccConsent = true;
    document.dispatchEvent(new Event('cc-consent-granted'));
  }
  if (choice === 'all') onConsent();

  function show() {
    if (document.getElementById('cc-banner')) return;
    var b = document.createElement('div');
    b.id = 'cc-banner'; b.setAttribute('role', 'dialog'); b.setAttribute('aria-label', 'Cookie consent');
    b.innerHTML = '<p>We use only essential storage to remember your last inputs. With your permission we may also use analytics and advertising cookies in future. Read our <a href="privacy-policy.html">privacy policy</a>.</p>' +
      '<div class="cc-actions"><button type="button" class="cc-btn" id="cc-accept">Accept</button><button type="button" class="cc-btn" id="cc-decline">Decline</button></div>';
    document.body.appendChild(b);
    document.getElementById('cc-accept').addEventListener('click', function () { set('all'); b.remove(); onConsent(); });
    document.getElementById('cc-decline').addEventListener('click', function () { set('essential'); b.remove(); });
  }
  function init() {
    if (!choice) show();
    var cs = document.getElementById('cookie-settings');
    if (cs) cs.addEventListener('click', function (e) { e.preventDefault(); show(); });
    // email is assembled in the browser so address-harvesting bots do not find it in the HTML
    var m = document.getElementById('mail');
    if (m) m.addEventListener('click', function (e) {
      if (m.getAttribute('data-shown')) return;
      e.preventDefault();
      var a = m.getAttribute('data-u') + '@' + m.getAttribute('data-d');
      m.textContent = a; m.href = 'mailto:' + a; m.setAttribute('data-shown', '1');
    });
    var y = document.getElementById('yr'); if (y) y.textContent = new Date().getFullYear();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
