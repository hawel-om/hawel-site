/* داخل متصفح إنستقرام وفيسبوك لا تنقل روابط wa.me إلى تطبيق واتساب.
   هنا فقط يُستبدل الرابط لحظة الضغط بالطريقة المجرّبة في /s/. المتصفحات العادية لا يتغير فيها شيء. */
(function () {
  var ua = navigator.userAgent || '';
  if (!/Instagram|FBAN|FBAV|FB_IAB/i.test(ua)) return;
  var isAndroid = /Android/i.test(ua), box;
  function help(web, phone) {
    if (!box) {
      box = document.createElement('div');
      box.dir = 'rtl';
      box.setAttribute('role', 'status');
      box.style.cssText = 'position:fixed;inset:auto 12px 16px;z-index:9999;background:#fff;color:#2b2f33;border:1px solid #d9dce0;border-radius:14px;padding:14px 16px;box-shadow:0 8px 30px rgba(0,0,0,.25);font:500 15px/1.8 Alexandria,sans-serif;text-align:center';
      document.body.appendChild(box);
    }
    box.innerHTML = '<b>لم يُفتح واتساب؟</b><br>راسلنا على الرقم <bdi dir="ltr" style="user-select:all;-webkit-user-select:all"></bdi><br><a style="color:#1a6b3c;text-decoration:underline">جرّب رابطاً آخر</a>';
    box.querySelector('bdi').textContent = '+' + phone;
    box.querySelector('a').href = web;
    box.hidden = false;
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="https://wa.me/"]');
    if (!a) return;
    var old = a.href, target = a.getAttribute('target');
    var u = new URL(old), phone = u.pathname.replace(/\D/g, '');
    if (!phone) return;
    var q = 'phone=' + phone + '&text=' + encodeURIComponent(u.searchParams.get('text') || '');
    var web = 'https://api.whatsapp.com/send?' + q;
    a.href = isAndroid
      ? 'intent://send/?' + q + '#Intent;scheme=whatsapp;S.browser_fallback_url=' + encodeURIComponent(web) + ';end'
      : 'whatsapp://send?' + q;
    a.removeAttribute('target');
    setTimeout(function () { a.href = old; if (target) a.setAttribute('target', target); }, 500);
    setTimeout(function () { if (document.visibilityState === 'visible') help(web, phone); }, 1800);
  }, true);
})();
