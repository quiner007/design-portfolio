/* Opens the clickable prototypes (cue-*.html, ro-1..6) over the case study in a phone frame,
   with a Quit button. Recruit Ops also gets a step-by-step coach next to the phone.
   Supporting boards (ro-journey, ro-economy) open in a big sheet over the page the same way. */
(function () {
  var PROTO = /(^|\/)(cue-[a-z]+|ro-\d-[a-z]+)\.html(\?.*)?$/;
  var SHEET = /(^|\/)(ro-journey|ro-economy)\.html(#.*)?$/;

  // Recruit Ops walkthrough: one entry per screen, in order.
  var STEPS = [
    { k: 'ro-1-base', t: 'Base camp', d: 'You are a brand-new recruit with 0 points. Tap the orange card to tap in at Mission: BREAKOUT!' },
    { k: 'ro-2-tapin', t: 'Tap in', d: 'Your MagicBand just read at the ride entrance. That is +50 for your first tap today. Tap Start quest 01.' },
    { k: 'ro-3-mission', t: 'Play the line', d: 'Three quests, each one in a different part of the real queue. Pick an answer, then lock it.' },
    { k: 'ro-4-debrief', t: 'Debrief', d: 'You rode. 350 points banked. Tap See rewards.' },
    { k: 'ro-5-rewards', t: 'Spend', d: 'Pins start at 600, so they are locked for now. Pick anything in Field gear, then redeem it.' },
    { k: 'ro-6-redeem', t: 'Unlocked', d: 'That is the whole loop. Play it again, or quit.' }
  ];
  var QUEST = [
    'Quest 1 of 3, in the Collector’s lobby. Find Cosmo’s case, pick an answer, then tap Lock answer.',
    'Quest 2 of 3, in the Collector’s office. Rocket comes in through the vent. Pick, then lock.',
    'Quest 3 of 3, on the stairs down to the Gantry Lift. Pick, then lock.'
  ];

  var css = '' +
    '.pov{position:fixed;inset:0;z-index:200;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:16px;background:rgba(14,10,20,.93);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);animation:povin .25s ease-out;font-family:Lexend,system-ui,sans-serif;color:#F6F5F0}' +
    '.pov:focus{outline:none}' +
    '@keyframes povin{from{opacity:0}to{opacity:1}}' +
    '.pov-bar{display:flex;align-items:center;justify-content:space-between;gap:16px}' +
    '.pov-bar b{font-size:13px;font-weight:600;letter-spacing:.14em}' +
    '.pov-quit{appearance:none;border:0;border-radius:999px;min-height:44px;padding:0 20px;background:#F6F5F0;color:#211A2A;font:700 14px Lexend,system-ui,sans-serif;letter-spacing:.06em;cursor:pointer;display:inline-flex;align-items:center;gap:8px;flex:none}' +
    '.pov-quit:focus-visible,.pov-re:focus-visible{outline:3px solid #F5AD0B;outline-offset:3px}' +
    '.pov-row{display:flex;align-items:center;justify-content:center;gap:40px}' +
    '.pov-ph{position:relative;flex:none;border-radius:44px;background:#0d0d0f;padding:10px;box-shadow:0 40px 90px -30px rgba(0,0,0,.8),0 0 0 1px rgba(255,255,255,.08)}' +
    '.pov-ph iframe{display:block;border:0;border-radius:34px;background:#0B0D12;transform-origin:0 0}' +
    '.pov-clip{overflow:hidden;border-radius:34px;background:#0B0D12}' +
    '.pov-co{width:300px;display:flex;flex-direction:column;gap:18px}' +
    '.pov-co>span{font-size:12px;font-weight:600;letter-spacing:.16em;color:#F5AD0B}' +
    '.pov-co ol{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:4px}' +
    '.pov-co li{display:flex;align-items:center;gap:12px;padding:8px 10px;border-radius:12px;font-size:15px;color:rgba(246,245,240,.55);transition:background .25s,color .25s}' +
    '.pov-co li i{font-style:normal;width:26px;height:26px;flex:none;border-radius:50%;border:1.5px solid currentColor;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700}' +
    '.pov-co li.done{color:rgba(246,245,240,.8)}.pov-co li.done i{background:#5DB83A;border-color:#5DB83A;color:#16210f}' +
    '.pov-co li.now{background:rgba(255,82,52,.16);color:#fff;font-weight:600}.pov-co li.now i{background:#FF5234;border-color:#FF5234;color:#fff}' +
    '.pov-now{margin:0;min-height:96px;padding:16px 18px;border-radius:16px;background:#F6F5F0;color:#211A2A;font-size:15px;line-height:1.5;animation:povtip .35s cubic-bezier(.2,.8,.2,1)}' +
    '.pov-now b{display:block;font-size:12px;letter-spacing:.14em;color:#C93A1E;margin-bottom:4px}' +
    '@keyframes povtip{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}' +
    '.pov-re{appearance:none;align-self:flex-start;background:transparent;border:0;color:rgba(246,245,240,.75);font:500 14px Lexend,system-ui,sans-serif;text-decoration:underline;text-underline-offset:4px;cursor:pointer;min-height:40px;padding:0}' +
    '.pov-mini{display:none}' +
    '@media (max-width:899px){.pov-co{display:none}.pov.co .pov-mini{display:block;max-width:420px;margin:0;font-size:14px;line-height:1.45;text-align:center;color:#F6F5F0}.pov-mini b{color:#F5AD0B;font-weight:600;letter-spacing:.08em;font-size:12px;margin-right:6px}}' +
    '@media (max-width:600px){.pov{padding:0;gap:0;justify-content:flex-start}' +
      '.pov-bar{position:absolute;top:max(10px,env(safe-area-inset-top));right:10px;z-index:2}.pov-bar b{display:none}' +
      '.pov.co{display:flex}.pov.co .pov-bar{position:static;width:100%;box-sizing:border-box;padding:max(8px,env(safe-area-inset-top)) 10px 8px 14px;background:#11141A;gap:10px}' +
      '.pov.co .pov-mini{flex:1;text-align:left;font-size:13px;max-width:none}.pov.co .pov-quit{min-height:40px;padding:0 14px;font-size:13px}' +
      '.pov-row{flex:1;min-height:0;width:100%}.pov-ph{padding:0;border-radius:0;box-shadow:none;width:100vw;height:100%}' +
      '.pov-clip{border-radius:0;width:100%!important;height:100%!important}.pov-ph iframe{width:100%!important;height:100%!important;transform:none!important;border-radius:0}' +
      '.pov:not(.co) .pov-row{height:100dvh}}' +
    '.pov.sh .pov-bar{width:min(1100px,100%)}' +
    '.pov-sheet{width:min(1100px,100%);height:calc(100dvh - 96px);border-radius:24px;overflow:hidden;background:#0B0D12;box-shadow:0 40px 90px -30px rgba(0,0,0,.8),0 0 0 1px rgba(255,255,255,.08);animation:povup .35s cubic-bezier(.2,.8,.2,1)}' +
    '.pov-sheet iframe{display:block;width:100%;height:100%;border:0;background:#0B0D12}' +
    '@keyframes povup{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}' +
    '@media (max-width:600px){.pov.sh .pov-bar{position:static;width:100%;box-sizing:border-box;padding:max(8px,env(safe-area-inset-top)) 10px 8px 16px;background:#11141A}.pov.sh .pov-bar b{display:block;font-size:12px}.pov.sh .pov-quit{min-height:40px;padding:0 14px;font-size:13px}.pov-sheet{flex:1;height:auto;min-height:0;border-radius:0;box-shadow:none}}' +
    '@media (prefers-reduced-motion:reduce){.pov,.pov-now,.pov-sheet{animation:none}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var ov = null, opener = null, coach = false, lastKey = '';

  function fit() {
    if (!ov || innerWidth <= 600) return;
    var wide = coach && innerWidth >= 900;
    var extraH = coach && !wide ? 170 : 110;
    var extraW = wide ? 400 : 60;
    var s = Math.min(1, (innerHeight - extraH) / 844, (innerWidth - extraW) / 390);
    var clip = ov.querySelector('.pov-clip'), f = ov.querySelector('iframe');
    clip.style.width = Math.round(390 * s) + 'px'; clip.style.height = Math.round(844 * s) + 'px';
    f.style.width = '390px'; f.style.height = '844px'; f.style.transform = 'scale(' + s + ')';
  }

  function say(title, text) {
    if (!ov) return;
    var box = ov.querySelector('.pov-now');
    if (box) {
      var fresh = box.cloneNode(false);
      fresh.innerHTML = '<b></b><span></span>';
      fresh.querySelector('b').textContent = title.toUpperCase();
      fresh.querySelector('span').textContent = text;
      box.parentNode.replaceChild(fresh, box);
    }
    var mini = ov.querySelector('.pov-mini');
    if (mini) { mini.innerHTML = '<b></b><span></span>'; mini.querySelector('b').textContent = title.toUpperCase(); mini.querySelector('span').textContent = text; }
  }

  function mark(idx) {
    if (!ov) return;
    var lis = ov.querySelectorAll('.pov-co li');
    for (var i = 0; i < lis.length; i++) {
      lis[i].className = i < idx ? 'done' : i === idx ? 'now' : '';
      lis[i].querySelector('i').textContent = i < idx ? '✓' : String(i + 1);
      if (i === idx) lis[i].setAttribute('aria-current', 'step'); else lis[i].removeAttribute('aria-current');
    }
  }

  function onFrame() {
    if (!ov || !coach) return;
    var key = '';
    try { key = (ov.querySelector('iframe').contentWindow.location.pathname.match(/(ro-\d-[a-z]+)\.html/) || [])[1] || ''; } catch (e) {}
    if (!key || key === lastKey) return;
    lastKey = key;
    for (var i = 0; i < STEPS.length; i++) {
      if (STEPS[i].k === key) {
        mark(i);
        say('Step ' + (i + 1) + ' of 6: ' + STEPS[i].t, key === 'ro-3-mission' ? QUEST[0] : STEPS[i].d);
      }
    }
  }

  function onMsg(e) {
    if (!ov || !coach || !e.data || e.data.ro !== 'q') return;
    var d = e.data, txt;
    if (d.board) txt = 'Phones away for the ride. When you are ready, open the debrief.';
    else if (d.ok) txt = d.q === 2 ? 'All three done before boarding. Tap Board the ride.' : 'Nice, +100. Tap Next to walk to the next part of the line.';
    else txt = QUEST[d.q] || QUEST[0];
    say('Step 3 of 6: Play the line', txt);
  }

  function close() {
    if (!ov) return;
    ov.remove(); ov = null; lastKey = '';
    document.documentElement.style.overflow = '';
    removeEventListener('resize', fit);
    removeEventListener('message', onMsg);
    if (opener && opener.focus) opener.focus({ preventScroll: true });
  }

  function open(href, title, withCoach) {
    close();
    coach = withCoach;
    try { if (window.__qau && !window.__qau.paused) { window.__qau.pause(); if (window.__dc) window.__dc.setState({ playing: false }); } } catch (e) {}
    ov = document.createElement('div');
    ov.className = 'pov' + (coach ? ' co' : '');
    ov.tabIndex = -1;
    ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', title);
    var steps = '';
    if (coach) for (var i = 0; i < STEPS.length; i++) steps += '<li><i>' + (i + 1) + '</i>' + STEPS[i].t + '</li>';
    ov.innerHTML = '<div class="pov-bar"><b></b>' + (coach ? '<p class="pov-mini" aria-live="polite"></p>' : '') + '<button type="button" class="pov-quit">Quit prototype <span aria-hidden="true">✕</span></button></div>' +
      '<div class="pov-row">' +
      (coach ? '<aside class="pov-co" aria-label="How to play"><span>HOW TO PLAY AS A NEW GUEST</span><ol>' + steps + '</ol><p class="pov-now" aria-live="polite"></p><button type="button" class="pov-re">Start over from step 1</button></aside>' : '') +
      '<div class="pov-ph"><div class="pov-clip"><iframe title="" src=""></iframe></div></div></div>';
    ov.querySelector('b').textContent = title.toUpperCase();
    var f = ov.querySelector('iframe'); f.title = title; f.src = href;
    f.addEventListener('load', onFrame);
    ov.querySelector('.pov-quit').addEventListener('click', close);
    var re = ov.querySelector('.pov-re'); if (re) re.addEventListener('click', function () { lastKey = ''; f.src = 'ro-1-base.html'; });
    ov.addEventListener('click', function (e) { if (e.target === ov || e.target.classList.contains('pov-row')) close(); });
    document.body.appendChild(ov);
    document.documentElement.style.overflow = 'hidden';
    addEventListener('resize', fit); addEventListener('message', onMsg); fit();
    ov.focus({ preventScroll: true });
  }

  function openSheet(href, title) {
    close();
    coach = false;
    ov = document.createElement('div');
    ov.className = 'pov sh';
    ov.tabIndex = -1;
    ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', title);
    ov.innerHTML = '<div class="pov-bar"><b></b><button type="button" class="pov-quit">Close <span aria-hidden="true">✕</span></button></div>' +
      '<div class="pov-sheet"><iframe title="" src=""></iframe></div>';
    ov.querySelector('b').textContent = title.toUpperCase();
    var f = ov.querySelector('iframe'); f.title = title; f.src = href;
    ov.querySelector('.pov-quit').addEventListener('click', close);
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    document.body.appendChild(ov);
    document.documentElement.style.overflow = 'hidden';
    ov.focus({ preventScroll: true });
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    var href = a.getAttribute('href');
    if (SHEET.test(href)) {
      e.preventDefault(); opener = a;
      openSheet(href, /economy/.test(href) ? 'Recruit Ops: the points' : 'Recruit Ops: one ride, start to finish');
      return;
    }
    if (!PROTO.test(href)) return;
    e.preventDefault();
    opener = a;
    var cue = /^cue-/.test(href);
    open(href, cue ? 'Cue prototype, sound on' : 'Recruit Ops prototype', !cue);
  }, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && ov) close(); });
})();
