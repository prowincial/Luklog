/*
 * Falling snow for the holiday mode (task 056, used by js/holiday.js from 057).
 *
 *   LuklogSnow.start([options])  -> true if snow is (now) falling, false if not
 *                                   allowed (prefers-reduced-motion: reduce,
 *                                   no canvas support, not in a browser).
 *   LuklogSnow.stop([options])   -> fades the snow out, then removes the canvas
 *                                   and every listener. { immediate: true }
 *                                   removes everything at once.
 *   LuklogSnow.isRunning()       -> true between start() and stop().
 *   LuklogSnow.isAllowed()       -> false if start() would refuse to run.
 *
 * start() options (all optional): zIndex (default 1025), maxFlakes (default 160).
 * Calling start() twice, or stop() when stopped, does nothing. start() during
 * the fade-out of stop() fades the same snow back in.
 *
 * One fixed <canvas> over the page: pointer-events: none, aria-hidden="true".
 * z-index 1025 is above the page content and below the header drop-down menus
 * (z-index 1030 in css/header.css) and the cookie banner (9999).
 * If "reduce motion" is switched on while the snow is falling, it stops at once.
 */
(function () {
  'use strict';

  var Z_INDEX = 1025;
  var MAX_FLAKES = 160;
  var MIN_FLAKES = 40;
  var AREA_PER_FLAKE = 10000;  // CSS px^2 of viewport per flake
  var NEAR_SHARE = 0.06;       // share of large, slow, soft foreground flakes
  var MAX_DPR = 2;
  var FADE_IN_MS = 1200;
  var FADE_OUT_MS = 800;
  var RESIZE_DELAY_MS = 150;
  var MIN_FRAME_MS = 1000 / 65; // draw at most ~60 frames per second
  var MAX_STEP_S = 0.05;        // longer gaps (lag, paused tab) are not "caught up"
  var SPRITE_RADII = [1.1, 1.6, 2.2, 2.9, 3.6];
  var NEAR_RADII = [4.8, 6.2];
  var CLASS_NAME = 'luklog-snow';

  var win = typeof window !== 'undefined' ? window : null;
  var doc = win && win.document;
  var reduceQuery = win && win.matchMedia ? win.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var canvasSupport = null;

  // State. Everything below is created by start() and released by teardown().
  var running = false;
  var canvas = null;
  var ctx = null;
  var printStyle = null;
  var sprites = [];       // pre-rendered flakes: [{ img, half }]
  var frameId = 0;
  var showId = 0;         // the one frame that starts the fade-in
  var fadeTimer = 0;
  var resizeTimer = 0;
  var lastTime = 0;
  var lastDraw = 0;
  var clock = 0;          // seconds of animation, drives the wind
  var width = 0;          // viewport in CSS px
  var height = 0;
  var dpr = 1;
  var count = 0;
  var zIndex = Z_INDEX;
  var maxFlakes = MAX_FLAKES;

  // Flakes as parallel typed arrays: no objects or allocation per frame.
  var fx, fy, fspeed, fsway, fphase, ffreq, falpha, fdepth, fsprite;

  function isAllowed() {
    if (!win || !doc || !doc.createElement) { return false; }
    if (reduceQuery && reduceQuery.matches) { return false; }
    if (canvasSupport === null) {
      var test = doc.createElement('canvas');
      canvasSupport = !!(test.getContext && test.getContext('2d'));
    }
    return canvasSupport;
  }

  // ---------- flakes ----------

  // A round white flake with a soft blue-grey shadow slightly below it: on
  // white sections the shadow outlines the flake (it looks raised, not like a
  // grey ring), on navy (#003366) sections the white body does the work.
  function makeSprite(radius, soft) {
    var r = radius * dpr;
    var off = r * 0.35;
    var blur = Math.max(r * 0.9, dpr * 1.5);
    var size = Math.ceil((r + blur) * 2 + off * 2) + 2;
    var c = doc.createElement('canvas');
    c.width = size;
    c.height = size;
    var g = c.getContext('2d');
    var mid = size / 2;

    var shadow = g.createRadialGradient(mid, mid + off, r * 0.4, mid, mid + off, r + blur);
    shadow.addColorStop(0, soft ? 'rgba(30, 60, 100, 0.16)' : 'rgba(30, 60, 100, 0.3)');
    shadow.addColorStop(1, 'rgba(30, 60, 100, 0)');
    g.fillStyle = shadow;
    g.fillRect(0, 0, size, size);

    var body = g.createRadialGradient(mid, mid, 0, mid, mid, r);
    if (soft) {
      body.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
      body.addColorStop(0.45, 'rgba(255, 255, 255, 0.85)');
      body.addColorStop(0.8, 'rgba(236, 242, 250, 0.5)');
      body.addColorStop(1, 'rgba(225, 235, 248, 0)');
    } else {
      body.addColorStop(0, 'rgba(255, 255, 255, 1)');
      body.addColorStop(0.6, 'rgba(255, 255, 255, 1)');
      body.addColorStop(0.85, 'rgba(236, 242, 250, 0.9)');
      body.addColorStop(1, 'rgba(225, 235, 248, 0)');
    }
    g.fillStyle = body;
    g.beginPath();
    g.arc(mid, mid, r, 0, Math.PI * 2);
    g.fill();

    return { img: c, half: size / 2 / dpr };
  }

  function buildSprites() {
    var i;
    sprites = [];
    for (i = 0; i < SPRITE_RADII.length; i++) { sprites.push(makeSprite(SPRITE_RADII[i], false)); }
    for (i = 0; i < NEAR_RADII.length; i++) { sprites.push(makeSprite(NEAR_RADII[i], true)); }
  }

  function flakeCount() {
    var n = Math.round(width * height / AREA_PER_FLAKE);
    return Math.max(Math.min(MIN_FLAKES, maxFlakes), Math.min(maxFlakes, n));
  }

  function allocate(n) {
    count = n;
    fx = new Float32Array(n);
    fy = new Float32Array(n);
    fspeed = new Float32Array(n);
    fsway = new Float32Array(n);
    fphase = new Float32Array(n);
    ffreq = new Float32Array(n);
    falpha = new Float32Array(n);
    fdepth = new Float32Array(n);
    fsprite = new Uint8Array(n);
  }

  // Gives flake i a new random look; y is anywhere on screen or just above it.
  function resetFlake(i, anywhere) {
    var near = Math.random() < NEAR_SHARE;
    var d, s;
    if (near) {
      d = 1;
      s = SPRITE_RADII.length + (Math.random() < 0.5 ? 0 : 1);
      fspeed[i] = 34 + Math.random() * 22;      // big but slow: closer to the eye
      fsway[i] = 18 + Math.random() * 16;
      ffreq[i] = 0.35 + Math.random() * 0.3;
      falpha[i] = 0.55 + Math.random() * 0.25;
    } else {
      d = Math.pow(Math.random(), 1.4);         // more small, distant flakes
      s = Math.min(SPRITE_RADII.length - 1, Math.floor(d * SPRITE_RADII.length));
      fspeed[i] = 22 + d * 48 + Math.random() * 10;
      fsway[i] = 5 + d * 14 + Math.random() * 6;
      ffreq[i] = 0.5 + Math.random() * 0.9;
      falpha[i] = 0.5 + d * 0.45;
    }
    fdepth[i] = d;
    fsprite[i] = s;
    fphase[i] = Math.random() * Math.PI * 2;
    fx[i] = Math.random() * (width + 40) - 20;
    fy[i] = anywhere ? Math.random() * height : -sprites[s].half - Math.random() * 40;
  }

  // ---------- canvas ----------

  function sizeCanvas() {
    width = win.innerWidth || doc.documentElement.clientWidth || 1;
    height = win.innerHeight || doc.documentElement.clientHeight || 1;
    dpr = Math.min(MAX_DPR, win.devicePixelRatio || 1);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function createCanvas() {
    canvas = doc.createElement('canvas');
    canvas.className = CLASS_NAME;
    canvas.setAttribute('aria-hidden', 'true');
    canvas.setAttribute('role', 'presentation');
    var st = canvas.style;
    st.position = 'fixed';
    st.top = '0';
    st.left = '0';
    st.width = '100%';
    st.height = '100%';
    st.pointerEvents = 'none';
    st.zIndex = String(zIndex);
    st.opacity = '0';
    st.transition = 'opacity ' + FADE_IN_MS + 'ms ease-out';
    ctx = canvas.getContext('2d');

    printStyle = doc.createElement('style');
    printStyle.textContent = '@media print{.' + CLASS_NAME + '{display:none!important}}';
    (doc.head || doc.documentElement).appendChild(printStyle);
    doc.body.appendChild(canvas);
  }

  // ---------- animation ----------

  function draw() {
    var w = width;
    var h = height;
    var wind = Math.sin(clock * 0.11) * 14 + Math.sin(clock * 0.37 + 1.3) * 6; // px/s
    var i, sp, x;
    ctx.clearRect(0, 0, w, h);
    for (i = 0; i < count; i++) {
      sp = sprites[fsprite[i]];
      x = fx[i] + Math.sin(fphase[i]) * fsway[i];
      ctx.globalAlpha = falpha[i];
      ctx.drawImage(sp.img, x - sp.half, fy[i] - sp.half, sp.half * 2, sp.half * 2);
    }
    ctx.globalAlpha = 1;
    return wind;
  }

  function step(dt, wind) {
    var w = width;
    var h = height;
    var i, half;
    for (i = 0; i < count; i++) {
      half = sprites[fsprite[i]].half;
      fy[i] += fspeed[i] * dt;
      fx[i] += wind * (0.4 + fdepth[i] * 0.6) * dt;
      fphase[i] += ffreq[i] * dt;
      if (fy[i] - half > h) {
        resetFlake(i, false);
      } else if (fx[i] < -60) {
        fx[i] += w + 120;
      } else if (fx[i] > w + 60) {
        fx[i] -= w + 120;
      }
    }
  }

  function frame(now) {
    frameId = win.requestAnimationFrame(frame);
    if (now - lastDraw < MIN_FRAME_MS) { return; }
    // Moved to a screen with another pixel density (no resize event for that).
    if (!resizeTimer && Math.min(MAX_DPR, win.devicePixelRatio || 1) !== dpr) { onResize(); }
    var dt = lastTime ? (now - lastTime) / 1000 : 0;
    if (dt > MAX_STEP_S) { dt = MAX_STEP_S; }
    lastTime = now;
    lastDraw = now;
    clock += dt;
    step(dt, draw());
  }

  function play() {
    if (frameId || !canvas) { return; }
    lastTime = 0;
    lastDraw = 0;
    frameId = win.requestAnimationFrame(frame);
  }

  function pause() {
    if (frameId) { win.cancelAnimationFrame(frameId); }
    frameId = 0;
  }

  // ---------- events ----------

  function onVisibility() {
    if (doc.hidden) {
      pause();
      if (!running) { teardown(); } // a fade-out cannot finish in a hidden tab
    } else {
      play();
    }
  }

  function onResize() {
    if (resizeTimer) { win.clearTimeout(resizeTimer); }
    resizeTimer = win.setTimeout(applyResize, RESIZE_DELAY_MS);
  }

  function applyResize() {
    resizeTimer = 0;
    if (!canvas) { return; }
    var oldW = width;
    var oldH = height;
    var oldDpr = dpr;
    sizeCanvas();
    if (dpr !== oldDpr) { buildSprites(); }
    var n = flakeCount();
    var i;
    if (n !== count) {
      allocate(n);
      for (i = 0; i < n; i++) { resetFlake(i, true); }
    } else {
      for (i = 0; i < count; i++) {
        fx[i] = fx[i] * width / oldW;
        fy[i] = fy[i] * height / oldH;
      }
    }
    if (!frameId) { draw(); } // keep the picture while paused
  }

  function onReduceChange() {
    if (reduceQuery.matches) { stop({ immediate: true }); }
  }

  function listen(on) {
    var m = on ? 'addEventListener' : 'removeEventListener';
    doc[m]('visibilitychange', onVisibility, false);
    win[m]('resize', onResize, false);
    win[m]('orientationchange', onResize, false);
    if (reduceQuery) {
      if (reduceQuery[m]) {
        reduceQuery[m]('change', onReduceChange);
      } else if (on && reduceQuery.addListener) {
        reduceQuery.addListener(onReduceChange);
      } else if (!on && reduceQuery.removeListener) {
        reduceQuery.removeListener(onReduceChange);
      }
    }
  }

  // ---------- public ----------

  function teardown() {
    pause();
    if (showId) { win.cancelAnimationFrame(showId); showId = 0; }
    if (fadeTimer) { win.clearTimeout(fadeTimer); fadeTimer = 0; }
    if (resizeTimer) { win.clearTimeout(resizeTimer); resizeTimer = 0; }
    if (!canvas) { return; }
    listen(false);
    if (canvas.parentNode) { canvas.parentNode.removeChild(canvas); }
    if (printStyle && printStyle.parentNode) { printStyle.parentNode.removeChild(printStyle); }
    canvas.width = 0;
    canvas.height = 0;
    canvas = null;
    ctx = null;
    printStyle = null;
    sprites = [];
    fx = fy = fspeed = fsway = fphase = ffreq = falpha = fdepth = fsprite = null;
    count = 0;
    clock = 0;
  }

  function start(options) {
    if (running) { return true; }
    if (!isAllowed()) { return false; }
    if (!doc.body) {
      // Called from <head>: begin as soon as <body> exists.
      running = true;
      doc.addEventListener('DOMContentLoaded', function () {
        if (running && !canvas) { running = false; start(options); }
      }, false);
      return true;
    }
    running = true;

    if (canvas) {
      // stop() was fading the snow out: bring the same snow back.
      if (fadeTimer) { win.clearTimeout(fadeTimer); fadeTimer = 0; }
      canvas.style.transition = 'opacity ' + FADE_IN_MS + 'ms ease-out';
      canvas.style.opacity = '1';
      return true;
    }

    var o = options || {};
    zIndex = typeof o.zIndex === 'number' ? o.zIndex : Z_INDEX;
    maxFlakes = typeof o.maxFlakes === 'number' && o.maxFlakes > 0 ? Math.floor(o.maxFlakes) : MAX_FLAKES;

    createCanvas();
    sizeCanvas();
    buildSprites();
    allocate(flakeCount());
    for (var i = 0; i < count; i++) { resetFlake(i, true); }
    listen(true);
    draw();
    // Next frame, so the browser sees opacity 0 first and runs the transition.
    showId = win.requestAnimationFrame(show);
    if (!doc.hidden) { play(); }
    return true;
  }

  function show() {
    showId = 0;
    if (running && canvas) { canvas.style.opacity = '1'; }
  }

  function stop(options) {
    var immediate = !!(options && options.immediate);
    if (!running && !canvas) { return; }
    running = false;
    if (!canvas) { return; } // stopped before <body> existed
    if (immediate || doc.hidden) {
      teardown();
      return;
    }
    if (fadeTimer) { return; }
    canvas.style.transition = 'opacity ' + FADE_OUT_MS + 'ms ease-in';
    canvas.style.opacity = '0';
    fadeTimer = win.setTimeout(teardown, FADE_OUT_MS + 50);
  }

  if (win) {
    win.LuklogSnow = {
      start: start,
      stop: stop,
      isRunning: function () { return running; },
      isAllowed: isAllowed
    };
  }
})();
