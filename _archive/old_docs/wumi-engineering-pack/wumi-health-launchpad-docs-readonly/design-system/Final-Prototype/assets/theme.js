/* Wumi Health — theme boot. Dark is the default (the design was built for it);
   light applies only when the visitor explicitly chose it via the nav toggle. */
(function () {
  var t = null;
  try { t = localStorage.getItem('wumi-theme'); } catch (e) {}
  if (t === 'light') document.documentElement.setAttribute('data-theme', 'light');
})();
