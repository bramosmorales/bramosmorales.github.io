
/* =========================================================
   HANDMADE WORLD HOMEPAGE — 2026 REBUILD
========================================================= */

(() => {
  const home = document.getElementById('handmade-home');
  if (!home) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  const desktop = window.matchMedia('(min-width: 851px)').matches;

  const root = document.documentElement;
  const worldImage = home.querySelector('.handmade-world__image');
  const depthItems = home.querySelectorAll('[data-depth]');

  let mouseX = window.innerWidth * 0.38;
  let mouseY = window.innerHeight * 0.42;
  let targetX = mouseX;
  let targetY = mouseY;
  let previousTargetX = targetX;
  let previousTargetY = targetY;
  let velocityX = 0;
  let velocityY = 0;

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function setWorldParallax(x, y) {
    const nx = (x / window.innerWidth) - 0.5;
    const ny = (y / window.innerHeight) - 0.5;

    root.style.setProperty('--world-x', String(nx * -18) + 'px');
    root.style.setProperty('--world-y', String(ny * -12) + 'px');

    depthItems.forEach((item) => {
      const depth = Number(item.dataset.depth || 0.3);
      item.style.translate = String(nx * 32 * depth) + 'px ' + String(ny * 24 * depth) + 'px';
    });
  }

  if (!prefersReducedMotion) {
    window.addEventListener('pointermove', (event) => {
      if (event.pointerType === 'touch') return;
      targetX = event.clientX;
      targetY = event.clientY;
      setWorldParallax(targetX, targetY);
    }, { passive: true });
  }

  /* ---------------------------------------------------------
     CUSTOM GEOGRAPHIC PROBE CURSOR
  --------------------------------------------------------- */

  const probe = document.getElementById('geo-probe');
  const probeImage = document.getElementById('geo-probe-image');
  const threadSvg = document.getElementById('cursor-thread');
  const threadPath = document.getElementById('cursor-thread-path');

  const cursorAssets = {
    neutral: '/assets/art/cursor-neutral.png',
    left: '/assets/art/cursor-left.png',
    right: '/assets/art/cursor-right.png'
  };

  const trailPoints = Array.from({ length: 13 }, () => ({ x: targetX, y: targetY }));
  let cursorVisible = false;
  let currentCursorState = 'neutral';
  let idleTimer = 0;

  function setCursorState(state) {
    if (!probeImage || state === currentCursorState) return;
    currentCursorState = state;
    probeImage.src = cursorAssets[state];
  }

  function drawThread() {
    if (!threadPath || trailPoints.length < 2) return;

    const w = Math.max(window.innerWidth, 1);
    const h = Math.max(window.innerHeight, 1);
    let d = '';

    for (let i = trailPoints.length - 1; i >= 0; i -= 1) {
      const p = trailPoints[i];
      const x = (p.x / w) * 100;
      const y = (p.y / h) * 100;

      if (i === trailPoints.length - 1) {
        d += 'M ' + x.toFixed(2) + ' ' + y.toFixed(2) + ' ';
      } else {
        const next = trailPoints[i + 1];
        const nx = (next.x / w) * 100;
        const ny = (next.y / h) * 100;
        const cx = ((x + nx) / 2).toFixed(2);
        const cy = ((y + ny) / 2).toFixed(2);
        d += 'Q ' + nx.toFixed(2) + ' ' + ny.toFixed(2) + ' ' + cx + ' ' + cy + ' ';
      }
    }

    threadPath.setAttribute('d', d.trim());
  }

  function animateProbe() {
    if (!(probe && finePointer && desktop && !prefersReducedMotion)) return;

    mouseX += (targetX - mouseX) * 0.32;
    mouseY += (targetY - mouseY) * 0.32;

    velocityX = targetX - previousTargetX;
    velocityY = targetY - previousTargetY;
    previousTargetX = targetX;
    previousTargetY = targetY;

    const speed = Math.hypot(velocityX, velocityY);
    const tilt = clamp(velocityY * 0.7, -18, 18);
    const bankThreshold = 2.1;

    if (velocityX > bankThreshold) setCursorState('right');
    else if (velocityX < -bankThreshold) setCursorState('left');
    else if (speed < 1.4) setCursorState('neutral');

    probe.style.transform = 'translate3d(' + mouseX + 'px,' + mouseY + 'px,0) translate(-38%,-44%)';
    probe.style.setProperty('--probe-tilt', String(tilt) + 'deg');
    probe.style.setProperty('--probe-scale', String(1 + clamp(speed / 220, 0, 0.12)));

    trailPoints[0].x += (mouseX - trailPoints[0].x) * 0.42;
    trailPoints[0].y += (mouseY - trailPoints[0].y) * 0.42;

    for (let i = 1; i < trailPoints.length; i += 1) {
      const lead = trailPoints[i - 1];
      const point = trailPoints[i];
      const drag = 0.25 - (i * 0.008);
      point.x += (lead.x - point.x) * Math.max(drag, 0.1);
      point.y += (lead.y - point.y) * Math.max(drag, 0.1);
      point.y += i * 0.015;
    }

    drawThread();
    requestAnimationFrame(animateProbe);
  }

  if (probe && finePointer && desktop && !prefersReducedMotion) {
    window.addEventListener('pointermove', (event) => {
      if (event.pointerType === 'touch') return;

      targetX = event.clientX;
      targetY = event.clientY;

      if (!cursorVisible) {
        cursorVisible = true;
        probe.classList.add('is-visible');
        if (threadSvg) threadSvg.classList.add('is-visible');
      }

      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => setCursorState('neutral'), 150);
    }, { passive: true });

    window.addEventListener('pointerdown', () => probe.classList.add('is-pressed'));
    window.addEventListener('pointerup', () => probe.classList.remove('is-pressed'));
    window.addEventListener('blur', () => {
      probe.classList.remove('is-visible');
      if (threadSvg) threadSvg.classList.remove('is-visible');
      cursorVisible = false;
    });

    home.querySelectorAll('a, button, [data-reveal-card], [data-material-card]').forEach((element) => {
      element.addEventListener('pointerenter', () => probe.classList.add('is-hot'));
      element.addEventListener('pointerleave', () => probe.classList.remove('is-hot'));
    });

    animateProbe();
  }

  /* ---------------------------------------------------------
     GHOST RIVERS PHYSICAL REVEAL
  --------------------------------------------------------- */

  const revealCard = home.querySelector('[data-reveal-card]');
  const revealFlap = home.querySelector('[data-reveal-flap]');

  if (revealCard && revealFlap && !prefersReducedMotion) {
    revealCard.addEventListener('pointermove', (event) => {
      if (event.pointerType === 'touch') return;

      const rect = revealCard.getBoundingClientRect();
      const px = clamp((event.clientX - rect.left) / rect.width, 0, 1);
      const py = clamp((event.clientY - rect.top) / rect.height, 0, 1);

      const nearFlap = px > 0.46 && py < 0.62;
      const flapY = nearFlap ? (-16 - ((px - 0.46) * 24)) : -6;
      const flapX = nearFlap ? (8 + ((0.52 - py) * 18)) : 3;
      const flapTX = nearFlap ? ((px - 0.65) * 18) : 0;
      const flapTY = nearFlap ? -10 : -3;

      revealCard.style.setProperty('--flap-y', String(flapY) + 'deg');
      revealCard.style.setProperty('--flap-x', String(flapX) + 'deg');
      revealCard.style.setProperty('--flap-tx', String(flapTX) + 'px');
      revealCard.style.setProperty('--flap-ty', String(flapTY) + 'px');
      revealCard.style.setProperty('--poster-lift', nearFlap ? '-12px' : '-4px');
      revealCard.style.setProperty('--river-x', String((px - 0.5) * 9) + 'px');
      revealCard.style.setProperty('--river-y', String((py - 0.5) * 5) + 'px');
      revealCard.style.setProperty('--detail-x', String((px - 0.5) * -7) + 'px');
      revealCard.style.setProperty('--detail-y', String((py - 0.5) * -5) + 'px');
    });

    revealCard.addEventListener('pointerleave', () => {
      revealCard.style.setProperty('--flap-y', '0deg');
      revealCard.style.setProperty('--flap-x', '0deg');
      revealCard.style.setProperty('--flap-tx', '0px');
      revealCard.style.setProperty('--flap-ty', '0px');
      revealCard.style.setProperty('--poster-lift', '0px');
      revealCard.style.setProperty('--river-x', '0px');
      revealCard.style.setProperty('--river-y', '0px');
      revealCard.style.setProperty('--detail-x', '0px');
      revealCard.style.setProperty('--detail-y', '0px');
    });
  }

  /* ---------------------------------------------------------
     SECONDARY FRAME DEPTH
  --------------------------------------------------------- */

  if (!prefersReducedMotion) {
    home.querySelectorAll('[data-material-card]').forEach((card, index) => {
      card.addEventListener('pointermove', (event) => {
        if (event.pointerType === 'touch') return;

        const rect = card.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width) - 0.5;
        const y = ((event.clientY - rect.top) / rect.height) - 0.5;

        card.style.setProperty('--card-x', String(x * 10) + 'px');
        card.style.setProperty('--card-y', String(y * 8) + 'px');
        card.style.setProperty('--card-r', String((x * 1.2) + (index ? 0.4 : -0.4)) + 'deg');
        card.style.transform = 'perspective(1300px) rotateX(' + String(y * -2.3) + 'deg) rotateY(' + String(x * 3.1) + 'deg) translateY(-4px)';
      });

      card.addEventListener('pointerleave', () => {
        card.style.removeProperty('--card-x');
        card.style.removeProperty('--card-y');
        card.style.removeProperty('--card-r');
        card.style.transform = '';
      });
    });
  }

  /* ---------------------------------------------------------
     GEOGRAPHIC SEAM + BEETLE
  --------------------------------------------------------- */

  const seam = document.getElementById('geographic-seam');
  const seamBeetle = seam ? seam.querySelector('.seam-beetle') : null;

  function updateSeam() {
    if (!seam || prefersReducedMotion) return;

    const rect = seam.getBoundingClientRect();
    const center = rect.top + (rect.height / 2);
    const viewportCenter = window.innerHeight / 2;
    const distance = Math.abs(center - viewportCenter);
    const proximity = clamp(1 - (distance / (window.innerHeight * 0.85)), 0, 1);

    seam.style.setProperty('--seam-y', String((0.5 - proximity) * 8) + 'px');
    seam.style.setProperty('--seam-scale', String(0.985 + (proximity * 0.035)));

    if (seamBeetle) {
      seam.style.setProperty('--beetle-x', String(18 + (proximity * 46)) + '%');
      seam.style.setProperty('--beetle-r', String(-12 + (proximity * 20)) + 'deg');
    }
  }

  updateSeam();
  window.addEventListener('scroll', updateSeam, { passive: true });
  window.addEventListener('resize', updateSeam);

  /* ---------------------------------------------------------
     SMALL AMBIENT REACTIONS
  --------------------------------------------------------- */

  const dragonfly = home.querySelector('.ambient--dragonfly');
  const moth = home.querySelector('.ambient--moth');

  if (!prefersReducedMotion && dragonfly) {
    dragonfly.addEventListener('pointerenter', () => {
      dragonfly.style.transform = 'translate3d(-80px,-24px,0) rotate(-16deg)';
    });
  }

  if (!prefersReducedMotion && moth && revealCard) {
    revealCard.addEventListener('pointerenter', () => {
      moth.style.opacity = '.68';
    });
    revealCard.addEventListener('pointerleave', () => {
      moth.style.opacity = '.4';
    });
  }

  /* ---------------------------------------------------------
     KEEP BACKGROUND CORRECT AFTER RESIZE
  --------------------------------------------------------- */

  window.addEventListener('resize', () => setWorldParallax(targetX, targetY));
  setWorldParallax(targetX, targetY);
})();
