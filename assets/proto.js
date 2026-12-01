/* Opens the clickable prototypes (cue-*.html, ro-1..6) over the case study in a phone frame, with a Quit button. */
(function () {
  var PROTO = /(^|\/)(cue-[a-z]+|ro-\d-[a-z]+)\.html$/;
  var css = '' +
    '.pov{position:fixed;inset:0;z-index:200;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:16px;background:rgba(14,10,20,.82);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);animation:povin .25s ease-out}' +
    '@keyframes povin{from{opacity:0}to{opacity:1}}' +
    '.pov-bar{display:flex;align-items:center;justify-content:space-between;gap:16px;font-family:Lexend,system-ui,sans-serif;color:#F6F5F0}' +
    '.pov-bar b{font-size:13px;font-weight:600;letter-spacing:.14em}' +
    '.pov-quit{appearance:none;border:0;border-radius:999px;min-height:44px;padding:0 20px;background:#F6F5F0;color:#211A2A;font:700 14px Lexend,system-ui,sans-serif;letter-spacing:.06em;cursor:pointer;display:inline-flex;align-items:center;gap:8px}' +
    '.pov-quit:focus-visible{outline:3px solid #F5AD0B;outline-offset:3px}' +
    '.pov-ph{position:relative;flex:none;border-radius:44px;background:#0d0d0f;padding:10px;box-shadow:0 40px 90px -30px rgba(0,0,0,.8),0 0 0 1px rgba(255,255,255,.08)}' +
    '.pov-ph iframe{display:block;border:0;border-radius:34px;background:#000;transform-origin:0 0}' +
    '.pov-clip{overflow:hidden;border-radius:34px}' +
    '@media (max-width:600px){.pov{padding:0;gap:0;justify-content:flex-start}.pov-bar{position:absolute;top:max(10px,env(safe-area-inset-top));right:10px;z-index:2}.pov-bar b{display:none}.pov-ph{padding:0;border-radius:0;box-shadow:none;width:100vw;height:100dvh}.pov-clip{border-radius:0;width:100%!important;height:100%!important}.pov-ph iframe{width:100%!important;height:100%!important;transform:none!important;border-radius:0}}' +
    '@media (prefers-reduced-motion:reduce){.pov{animation:none}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var ov = null, opener = null;
  function fit() {
    if (!ov || innerWidth <= 600) return;
    var s = Math.min(1, (innerHeight - 110) / 844, (innerWidth - 60) / 390);
    var clip = ov.querySelector('.pov-clip'), f = ov.querySelector('iframe');
    clip.style.width = Math.round(390 * s) + 'px'; clip.style.height = Math.round(844 * s) + 'px';
    f.style.width = '390px'; f.style.height = '844px'; f.style.transform = 'scale(' + s + ')';
  }
  function close() {
    if (!ov) return;
    ov.remove(); ov = null;
    document.documentElement.style.overflow = '';
    removeEventListener('resize', fit);
    if (opener && opener.focus) opener.focus();
  }
  function open(href, title) {
    close();
    try { if (window.__qau && !window.__qau.paused) { window.__qau.pause(); if (window.__dc) window.__dc.setState({ playing: false }); } } catch (e) {}
    ov = document.createElement('div');
    ov.className = 'pov';
    ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', title);
    ov.innerHTML = '<div class="pov-bar"><b></b><button type="button" class="pov-quit">Quit prototype <span aria-hidden="true">✕</span></button></div>' +
      '<div class="pov-ph"><div class="pov-clip"><iframe title="" src=""></iframe></div></div>';
    ov.querySelector('b').textContent = title.toUpperCase();
    var f = ov.querySelector('iframe'); f.title = title; f.src = href;
    ov.querySelector('.pov-quit').addEventListener('click', close);
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    document.body.appendChild(ov);
    document.documentElement.style.overflow = 'hidden';
    addEventListener('resize', fit); fit();
    ov.querySelector('.pov-quit').focus();
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    var href = a.getAttribute('href');
    if (!PROTO.test(href)) return;
    e.preventDefault();
    opener = a;
    open(href, /^cue-/.test(href) ? 'Cue prototype, sound on' : 'Recruit Ops prototype');
  }, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && ov) close(); });
})();
