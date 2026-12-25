/**
 * Tushar Nakaskar - Developer Portfolio
 * Advanced Minimalist Canvas Background & Client Interactions
 */

document.addEventListener('DOMContentLoaded', () => {
  initAdvancedCanvas();
  initBgVideo();
  initHeaderScroll();
  initPageTransitions();
  initMobileNav();
  initScrollspy();
  initCopyEmail();
  initContactForm();
  initResumeDownload();
  initCurrentYear();
  initCenteredNavScroll();
  initParallax();
  initHeroSignature();
});

/* ==========================================================================
   1. Advanced Subtle Tech Canvas Background
      Clean, non-distracting constellation mesh with cursor illumination.
      Professional, calm, and recruiter-focused (no gaming arcade glyphs).
   ========================================================================== */
function initAdvancedCanvas() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;

  // Dot line animation is removed from the main page only; remains active on subpages
  const isMainPage = Boolean(document.querySelector('.main-home') || document.getElementById('home'));
  if (isMainPage) return;

  const ctx = canvas.getContext('2d');
  let W = window.innerWidth;
  let H = window.innerHeight;
  canvas.width = W;
  canvas.height = H;

  // Smooth mouse coordinates tracking with lerp
  const mouse = { x: -1000, y: -1000, currentX: -1000, currentY: -1000, radius: 150 };

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = -1000;
    mouse.y = -1000;
  });

  window.addEventListener('resize', () => {
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = W;
    canvas.height = H;
    createNodes();
  });

  let nodes = [];

  class TechNode {
    constructor() {
      this.x = Math.random() * W;
      this.y = Math.random() * H;
      this.vx = (Math.random() - 0.5) * 0.28;
      this.vy = (Math.random() - 0.5) * 0.28;
      this.radius = Math.random() * 1.3 + 0.9;
      
      // Aesthetic multi-color distribution: Faded Slate/White, Ruby Red, and Warm Gold
      const rand = Math.random();
      if (rand < 0.50) {
        this.color = { r: 160, g: 168, b: 180 }; // Faded Slate Grey / White
        this.alpha = Math.random() * 0.22 + 0.12;
      } else if (rand < 0.80) {
        this.color = { r: 225, g: 29, b: 72 };   // Aesthetic Ruby Red
        this.alpha = Math.random() * 0.28 + 0.18;
      } else {
        this.color = { r: 245, g: 158, b: 11 };  // Warm Gold
        this.alpha = Math.random() * 0.25 + 0.16;
      }
    }

    update() {
      // Soft repulsion from cursor
      const dx = this.x - mouse.x;
      const dy = this.y - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < mouse.radius) {
        const force = (mouse.radius - dist) / mouse.radius;
        this.vx += (dx / dist) * force * 0.025;
        this.vy += (dy / dist) * force * 0.025;
      }

      // Gentle damping
      this.vx *= 0.99;
      this.vy *= 0.99;

      this.x += this.vx;
      this.y += this.vy;

      // Wrap around viewport edges
      if (this.x < -10) this.x = W + 10;
      if (this.x > W + 10) this.x = -10;
      if (this.y < -10) this.y = H + 10;
      if (this.y > H + 10) this.y = -10;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, ${this.alpha})`;
      ctx.fill();
    }
  }

  function createNodes() {
    nodes = [];
    const count = Math.min(70, Math.floor((W * H) / 17000));
    for (let i = 0; i < count; i++) {
      nodes.push(new TechNode());
    }
  }

  createNodes();

  // Animation Loop
  function animate() {
    ctx.clearRect(0, 0, W, H);

    // 1. Soft subtle radial glow around mouse cursor (Red & Gold aura)
    if (mouse.x > 0 && mouse.y > 0) {
      const gradient = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 190);
      gradient.addColorStop(0, 'rgba(225, 29, 72, 0.04)');
      gradient.addColorStop(0.5, 'rgba(245, 158, 11, 0.015)');
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, W, H);
    }

    // 2. Connecting faint lines between nearby nodes
    const maxLinkDist = 135;
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const n1 = nodes[i];
        const n2 = nodes[j];

        const dx = n1.x - n2.x;
        const dy = n1.y - n2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < maxLinkDist) {
          const lineAlpha = (1 - dist / maxLinkDist) * 0.12;
          ctx.beginPath();
          ctx.moveTo(n1.x, n1.y);
          ctx.lineTo(n2.x, n2.y);
          ctx.strokeStyle = `rgba(${n1.color.r}, ${n1.color.g}, ${n1.color.b}, ${lineAlpha})`;
          ctx.lineWidth = 0.65;
          ctx.stroke();
        }
      }
    }

    // 3. Draw nodes
    for (let i = 0; i < nodes.length; i++) {
      nodes[i].update();
      nodes[i].draw();
    }

    requestAnimationFrame(animate);
  }

  animate();
}

/* ==========================================================================
   1b. Interactive Programmer Video Background State Machine
       SLEEPING -> WAKING -> CODING <-> RELAXING
   ========================================================================== */
function initBgVideo() {
  const wrapper = document.getElementById('video-bg-wrapper');
  if (!wrapper) return;

  const videos = {
    sleep: document.getElementById('vid-sleep'),
    wake: document.getElementById('vid-wake'),
    code: document.getElementById('vid-code'),
    relaxEnter: document.getElementById('vid-relax-enter'),
    relaxIdle: document.getElementById('vid-relax-idle'),
    relaxExit: document.getElementById('vid-relax-exit')
  };

  // Graceful fallback for legacy single video element
  if (!videos.sleep) {
    const single = document.getElementById('bg-video') || document.getElementById('bg-video-a');
    if (single) single.play().catch(() => {});
    return;
  }

  const State = {
    SLEEPING: 'SLEEPING',
    WAKING: 'WAKING',
    CODING: 'CODING',
    RELAX_ENTER: 'RELAX_ENTER',
    RELAX_IDLE: 'RELAX_IDLE',
    RELAX_EXIT: 'RELAX_EXIT'
  };

  let currentState = State.SLEEPING;
  let hasAwoken = false;
  let currentVideo = videos.sleep;
  let transitionTimer = null;
  let idleTimer = null;
  const IDLE_DELAY_MS = 2500; // 2.5s inactivity threshold before relaxing

  // Transition smoothly from current video to target video with instant play
  function transitionTo(targetVideo, newState, onEnded = null, crossfadeMs = 600) {
    if (!targetVideo) return;
    if (currentVideo === targetVideo && targetVideo.classList.contains('active')) return;

    if (transitionTimer) {
      clearTimeout(transitionTimer);
      transitionTimer = null;
    }

    const previousVideo = currentVideo;
    currentVideo = targetVideo;
    currentState = newState;

    // Reset playback position and set onended listener
    targetVideo.currentTime = 0;
    targetVideo.onended = onEnded;

    // Start playback immediately (video is already preloaded in DOM)
    const playPromise = targetVideo.play();
    if (playPromise !== undefined) {
      playPromise.then(() => {
        targetVideo.classList.add('active');
        if (previousVideo && previousVideo !== targetVideo) {
          previousVideo.classList.remove('active');
          transitionTimer = setTimeout(() => {
            previousVideo.pause();
            transitionTimer = null;
          }, crossfadeMs);
        }
      }).catch(err => {
        console.warn('Playback notice:', err);
      });
    }
  }

  // Trigger waking sequence on first interaction
  function triggerWake() {
    if (hasAwoken || currentState !== State.SLEEPING) return;
    hasAwoken = true;
    removeWakeListeners();

    // Waking clip: stirs, lifts head, opens eyes, sits up, hands to keyboard
    // Smooth 750ms fade transition so sleeping softly dissolves into waking
    transitionTo(videos.wake, State.WAKING, () => {
      startCoding();
    }, 750);
  }

  // Enter continuous coding state
  function startCoding() {
    transitionTo(videos.code, State.CODING, null, 500);
    resetIdleTimer();
  }

  // Settle into relaxing state after inactivity timeout
  function startRelaxing() {
    if (currentState !== State.CODING) return;

    transitionTo(videos.relaxEnter, State.RELAX_ENTER, () => {
      if (currentState === State.RELAX_ENTER) {
        transitionTo(videos.relaxIdle, State.RELAX_IDLE, null, 400);
      }
    }, 500);
  }

  // Resume coding from relaxing when visitor interacts
  function resumeCoding() {
    if (currentState === State.RELAX_ENTER || currentState === State.RELAX_IDLE) {
      if (idleTimer) clearTimeout(idleTimer);

      // Smooth, natural-paced transition: hands move down onto keyboard
      transitionTo(videos.relaxExit, State.RELAX_EXIT, () => {
        startCoding();
      }, 400);
    } else if (currentState === State.CODING) {
      resetIdleTimer();
    }
  }

  // Reset inactivity timer
  function resetIdleTimer() {
    if (idleTimer) clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
      startRelaxing();
    }, IDLE_DELAY_MS);
  }

  // Centralized interaction dispatcher
  function onUserActivity() {
    if (!hasAwoken) {
      triggerWake();
      return;
    }

    if (currentState === State.CODING) {
      resetIdleTimer();
    } else if (currentState === State.RELAX_ENTER || currentState === State.RELAX_IDLE) {
      resumeCoding();
    }
  }

  // First wake interaction listeners
  const wakeEvents = ['scroll', 'wheel', 'touchstart', 'keydown'];
  function onFirstWakeEvent(e) {
    if (e.type === 'keydown') {
      const keys = ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Space', 'Tab', 'Home', 'End'];
      if (!keys.includes(e.code) && !keys.includes(e.key)) return;
    }
    triggerWake();
  }

  function addWakeListeners() {
    wakeEvents.forEach(evt => {
      window.addEventListener(evt, onFirstWakeEvent, { passive: true, once: true });
    });
    document.addEventListener('click', onFirstWakeEvent, { once: true });
  }

  function removeWakeListeners() {
    wakeEvents.forEach(evt => {
      window.removeEventListener(evt, onFirstWakeEvent);
    });
    document.removeEventListener('click', onFirstWakeEvent);
  }

  // Throttled activity listener (100ms) for ongoing activity
  let lastActivity = 0;
  function handleActivity() {
    const now = Date.now();
    if (now - lastActivity > 100) {
      lastActivity = now;
      onUserActivity();
    }
  }

  window.addEventListener('scroll', handleActivity, { passive: true });
  window.addEventListener('wheel', handleActivity, { passive: true });
  window.addEventListener('touchmove', handleActivity, { passive: true });
  document.addEventListener('click', handleActivity, { passive: true });
  document.addEventListener('keydown', (e) => {
    const keys = ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Space', 'Tab'];
    if (keys.includes(e.code) || keys.includes(e.key)) {
      handleActivity();
    }
  }, { passive: true });

  // Tab visibility: pause active video when hidden, resume when visible
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (currentVideo && !currentVideo.paused) currentVideo.pause();
    } else {
      if (currentVideo && currentVideo.paused) {
        currentVideo.play().catch(() => {});
      }
    }
  });

  // Respect prefers-reduced-motion
  const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (mediaQuery.matches) {
    Object.values(videos).forEach(v => {
      if (v) v.playbackRate = 0.5;
    });
  }

  // Initial playback of sleep clip
  videos.sleep.play().catch(() => {});
  addWakeListeners();
}

/* ==========================================================================
   2. Mobile Drawer Navigation Toggle
   ========================================================================== */
function initMobileNav() {
  const toggleBtn = document.getElementById('mobile-toggle');
  const drawer = document.getElementById('mobile-drawer');

  if (!toggleBtn || !drawer) return;

  toggleBtn.addEventListener('click', () => {
    const isOpen = drawer.classList.toggle('open');
    toggleBtn.setAttribute('aria-expanded', isOpen.toString());
  });

  // Close drawer when any mobile link is clicked
  drawer.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      drawer.classList.remove('open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) {
      drawer.classList.remove('open');
      toggleBtn.setAttribute('aria-expanded', 'false');
      toggleBtn.focus();
    }
  });
}

/* Helper: Compute true unscaled document offset top */
function getElementDocTop(el) {
  let top = 0;
  let curr = el;
  while (curr) {
    top += curr.offsetTop;
    curr = curr.offsetParent;
  }
  return top;
}

/* ==========================================================================
   Scrollspy Navigation Indicator
   Dynamically shifts active shade between section links on scroll
   ========================================================================== */
function initScrollspy() {
  const sectionIds = ['projects', 'achievements', 'contact'];
  const sections = sectionIds
    .map(id => document.getElementById(id))
    .filter(Boolean);

  if (sections.length === 0) return;

  const desktopLinks = document.querySelectorAll('.nav-desktop .nav-link');
  const mobileLinks = document.querySelectorAll('.mobile-drawer .mobile-link');

  let cachedTops = [];
  let cachedWindowHeight = window.innerHeight;
  let cachedDocHeight = document.documentElement.scrollHeight;
  let lastActiveId = undefined;

  function measure() {
    cachedWindowHeight = window.innerHeight;
    cachedDocHeight = document.documentElement.scrollHeight;
    cachedTops = sections.map(sec => ({ id: sec.id, top: getElementDocTop(sec) }));
  }

  function updateActive() {
    const scrollPos = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;

    // Check if near bottom of document - activate About button (contact section)
    if (scrollPos + cachedWindowHeight >= cachedDocHeight - 50) {
      setActive('contact');
      return;
    }

    // Responsive trigger line (around 32% of viewport height, bounded between 180px and 280px)
    const triggerOffset = Math.min(Math.max(cachedWindowHeight * 0.32, 180), 280);
    const triggerLine = scrollPos + triggerOffset;

    let currentId = null; // Stays null when in the hero section above projects

    for (let i = 0; i < cachedTops.length; i++) {
      if (triggerLine >= cachedTops[i].top) {
        currentId = cachedTops[i].id;
      }
    }

    setActive(currentId);
  }

  function setActive(id) {
    if (id === lastActiveId) return;
    lastActiveId = id;

    desktopLinks.forEach(link => {
      const href = link.getAttribute('href') || '';
      const text = link.textContent.trim().toLowerCase();
      const isMatch = !!id && (
        href === `#${id}` ||
        href.endsWith(`#${id}`) ||
        (id === 'contact' && (href === '#contact' || href.endsWith('#contact') || text === 'about'))
      );
      link.classList.toggle('active', isMatch);
    });

    mobileLinks.forEach(link => {
      const href = link.getAttribute('href') || '';
      const text = link.textContent.trim().toLowerCase();
      const isMatch = !!id && (
        href === `#${id}` ||
        href.endsWith(`#${id}`) ||
        (id === 'contact' && (href === '#contact' || href.endsWith('#contact') || text === 'about'))
      );
      link.classList.toggle('active', isMatch);
    });
  }

  // Smooth rAF throttling with cached layout metrics (zero scroll-frame reflows)
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        updateActive();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  window.addEventListener('resize', () => {
    measure();
    updateActive();
  }, { passive: true });
  window.addEventListener('load', () => {
    measure();
    updateActive();
  }, { passive: true });

  measure();
  updateActive();
}

/* ==========================================================================
   3. Toast Notification
   ========================================================================== */
function showToast(message) {
  let toast = document.getElementById('site-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'site-toast';
    toast.className = 'toast-msg';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3200);
}

/* ==========================================================================
   4. Copy Email to Clipboard
   ========================================================================== */
function initCopyEmail() {
  const copyBtns = document.querySelectorAll('[data-copy-email]');
  const email = 'tusharnakaskarp@gmail.com';

  copyBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();

      const markSuccess = () => {
        showToast('Mail Copied : ' + email);
        btn.classList.add('copied');
        setTimeout(() => btn.classList.remove('copied'), 2200);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email)
          .then(markSuccess)
          .catch(() => {
            try {
              const tempInput = document.createElement('input');
              tempInput.value = email;
              document.body.appendChild(tempInput);
              tempInput.select();
              document.execCommand('copy');
              document.body.removeChild(tempInput);
              markSuccess();
            } catch (err) {
              window.location.href = 'mailto:' + email;
            }
          });
      } else {
        try {
          const tempInput = document.createElement('input');
          tempInput.value = email;
          document.body.appendChild(tempInput);
          tempInput.select();
          document.execCommand('copy');
          document.body.removeChild(tempInput);
          markSuccess();
        } catch (err) {
          window.location.href = 'mailto:' + email;
        }
      }
    });
  });
}

/* ==========================================================================
   5. Contact Form → Mailto Composer
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name    = document.getElementById('name')?.value.trim() || '';
    const subject = document.getElementById('subject')?.value.trim() || 'Opportunity / Inquiry';
    const message = document.getElementById('message')?.value.trim() || '';

    const body = `Hi Tushar,\n\n${message}\n\nBest regards,\n${name}`;
    const href = `mailto:tusharnakaskarp@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = href;
    showToast('Redirecting to email compose...');
  });
}

/* ==========================================================================
   6. Resume PDF Fallback
   ========================================================================== */
function initResumeDownload() {
  const resumeLinks = document.querySelectorAll('[data-resume-link]');
  resumeLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      fetch('assets/resume.pdf', { method: 'HEAD' })
        .then(res => {
          if (!res.ok) {
            e.preventDefault();
            showToast('Resume PDF will be available soon. Please feel free to email me directly!');
          }
        })
        .catch(() => {
          // Local/offline test
        });
    });
  });
}

/* ==========================================================================
   7. Dynamic Copyright Year
   ========================================================================== */
function initCurrentYear() {
  const el = document.getElementById('current-year');
  if (el) el.textContent = new Date().getFullYear();
}

/* ==========================================================================
   8. Header Scroll Elevation
   Refines translucent glass depth smoothly as user scrolls past hero
   ========================================================================== */
function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  let isScrolled = null;
  function onScroll() {
    const scrollPos = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
    const next = scrollPos > 15;
    if (next !== isScrolled) {
      isScrolled = next;
      header.classList.toggle('scrolled', next);
    }
  }

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        onScroll();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  onScroll();
}

/* ==========================================================================
   9. Page Transitions (Dual-Screen Black Shutters with Clean White Seam)
      Smooth closing (720ms) and opening (750ms).
      When navigating between portfolio pages (and returning), two black screens
      close inward with a solid white seam, and part smoothly on arrival.
   ========================================================================== */
function initPageTransitions() {
  // Ensure overlay DOM exists
  let overlay = document.getElementById('screen-split-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'screen-split-overlay';
    overlay.className = 'screen-split-overlay';
    overlay.setAttribute('aria-hidden', 'true');
    overlay.innerHTML = `
      <div class="split-curtain split-curtain-left"></div>
      <div class="split-curtain split-curtain-right"></div>
    `;
    document.body.prepend(overlay);
  }

  // Check if this page load is arriving from a portfolio page redirect transition
  let wasTransition = false;
  try {
    wasTransition = sessionStorage.getItem('portfolio_page_transition') === '1';
    if (wasTransition) {
      sessionStorage.removeItem('portfolio_page_transition');
    }
  } catch (err) {}

  try {
    if (window.location.search.indexOf('transition=1') !== -1) {
      wasTransition = true;
      const cleanUrl = new URL(window.location.href);
      cleanUrl.searchParams.delete('transition');
      window.history.replaceState({}, '', cleanUrl.pathname + cleanUrl.search + cleanUrl.hash);
    }
  } catch (err) {}

  if (wasTransition || document.documentElement.classList.contains('split-transition-active')) {
    overlay.classList.add('is-held-closed');

    // Prevent browser auto-scroll race conditions
    if ('scrollRestoration' in history) {
      try { history.scrollRestoration = 'manual'; } catch (e) {}
    }

    // Determine target section to restore on index.html
    let targetSectionId = window.location.hash ? window.location.hash.substring(1) : '';
    try {
      const savedSection = sessionStorage.getItem('portfolio_return_section');
      if (savedSection && !targetSectionId) {
        targetSectionId = savedSection;
      }
      if (savedSection) {
        sessionStorage.removeItem('portfolio_return_section');
      }
    } catch (e) {}

    // Position behind closed curtains instantly
    if (targetSectionId) {
      const targetEl = document.getElementById(targetSectionId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'instant', block: 'start' });
      }
    }

    requestAnimationFrame(() => {
      // Re-affirm position in case layout rendered
      if (targetSectionId) {
        const targetEl = document.getElementById(targetSectionId);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'instant', block: 'start' });
        }
      }

      requestAnimationFrame(() => {
        if (targetSectionId) {
          const targetEl = document.getElementById(targetSectionId);
          if (targetEl) {
            targetEl.scrollIntoView({ behavior: 'instant', block: 'start' });
          }
        }

        document.documentElement.classList.remove('split-transition-active');
        overlay.classList.remove('is-held-closed');
        overlay.classList.remove('is-closing');
        overlay.classList.add('is-opening');

        setTimeout(() => {
          overlay.classList.remove('is-opening');
        }, 760);
      });
    });
  } else {
    document.documentElement.classList.remove('split-transition-active');
    overlay.classList.remove('is-closing', 'is-opening', 'is-held-closed');
  }

  // Handle browser back/forward cache (pageshow)
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) {
      document.documentElement.classList.remove('split-transition-active');
      overlay.classList.remove('is-closing', 'is-opening', 'is-held-closed');
    }
  });

  // Support Browser Back Button with identical smooth closing transition
  const currentFileName = window.location.pathname.split('/').pop() || 'index.html';
  const isSubpage = ['projects.html', 'certificates.html', 'research.html'].includes(currentFileName);

  if (isSubpage && window.history && window.history.pushState) {
    try {
      if (!window.history.state || !window.history.state.isTransitionSubpage) {
        window.history.replaceState({ isTransitionSubpage: true, isBase: true }, '', window.location.href);
        window.history.pushState({ isTransitionSubpage: true, isTop: true }, '', window.location.href);
      }
    } catch (e) {}

    let isPoppingBack = false;
    window.addEventListener('popstate', () => {
      if (isPoppingBack) return;
      isPoppingBack = true;

      try {
        sessionStorage.setItem('portfolio_page_transition', '1');
      } catch (err) {}

      overlay.classList.remove('is-opening', 'is-held-closed');
      overlay.classList.add('is-closing');

      let returnSection = '';
      try {
        returnSection = sessionStorage.getItem('portfolio_return_section');
      } catch (e) {}
      if (!returnSection) {
        if (currentFileName === 'projects.html') returnSection = 'projects';
        else if (currentFileName === 'certificates.html' || currentFileName === 'research.html') returnSection = 'achievements';
      }

      let destination = 'index.html' + (returnSection ? '#' + returnSection : '');
      try {
        const u = new URL(destination, window.location.href);
        u.searchParams.set('transition', '1');
        if (returnSection) u.hash = '#' + returnSection;
        destination = u.toString();
      } catch (e) {}

      setTimeout(() => {
        window.location.href = destination;
      }, 700);
    });
  }

  // Delegated click handler for navigation and transitions
  document.addEventListener('click', (e) => {
    const anchor = e.target.closest('a');
    if (!anchor) return;

    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || (e.button && e.button !== 0)) {
      return;
    }

    if (anchor.target && anchor.target !== '_self') return;
    if (anchor.hasAttribute('download')) return;

    const rawHref = anchor.getAttribute('href');
    if (!rawHref || rawHref.startsWith('javascript:') || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:')) {
      return;
    }

    // In-page hash jumps on the same page (e.g., #projects, #achievements, #contact)
    if (rawHref.startsWith('#')) {
      anchor.classList.add('btn-clicked');
      setTimeout(() => anchor.classList.remove('btn-clicked'), 300);
      return;
    }

    // Redirection between different pages within the portfolio
    let targetUrl;
    try {
      targetUrl = new URL(anchor.href, window.location.href);
    } catch (err) {
      return;
    }

    if (targetUrl.origin !== window.location.origin) return;

    // Check if redirecting to a different page
    if (targetUrl.pathname === window.location.pathname && targetUrl.search === window.location.search) {
      return;
    }

    const portfolioPages = [
      '',
      '/',
      'index.html',
      'projects.html',
      'certificates.html',
      'research.html',
      'about.html',
      'contact.html'
    ];

    const targetFile = targetUrl.pathname.split('/').pop();
    const isTargetPortfolioPage = portfolioPages.includes(targetFile) || targetUrl.pathname.endsWith('/');

    if (!isTargetPortfolioPage) return;

    // Trigger smooth closing transition and navigate
    e.preventDefault();
    anchor.classList.add('btn-clicked');

    // If navigating away from index.html, remember which section the visitor was on
    const isLeavingIndex = currentFileName === 'index.html' || currentFileName === '';
    if (isLeavingIndex) {
      let originSection = anchor.closest('section[id]')?.id || '';
      if (!originSection) {
        if (targetFile === 'projects.html') originSection = 'projects';
        else if (targetFile === 'certificates.html' || targetFile === 'research.html') originSection = 'achievements';
      }
      if (originSection) {
        try {
          sessionStorage.setItem('portfolio_return_section', originSection);
        } catch (err) {}
      }
    }

    try {
      sessionStorage.setItem('portfolio_page_transition', '1');
    } catch (err) {}

    overlay.classList.remove('is-opening', 'is-held-closed');
    overlay.classList.add('is-closing');

    // If navigating back to index.html from a subpage, ensure target section hash is included
    let destinationUrl = anchor.href;
    try {
      const u = new URL(anchor.href, window.location.href);
      const isTargetIndex = u.pathname.endsWith('index.html') || u.pathname.endsWith('/');
      if (isTargetIndex && !u.hash) {
        let returnSection = '';
        try {
          returnSection = sessionStorage.getItem('portfolio_return_section');
        } catch (e) {}
        if (!returnSection) {
          if (currentFileName === 'projects.html') returnSection = 'projects';
          else if (currentFileName === 'certificates.html' || currentFileName === 'research.html') returnSection = 'achievements';
        }
        if (returnSection) {
          u.hash = '#' + returnSection;
        }
      }
      u.searchParams.set('transition', '1');
      destinationUrl = u.toString();
    } catch (e) {}

    setTimeout(() => {
      window.location.href = destinationUrl;
    }, 700);

    setTimeout(() => {
      overlay.classList.remove('is-closing');
    }, 3000);
  });
}

/* ==========================================================================
   4. Proper Center-Screen Smooth Navigation Scrolling
      Centers targeted sections (Projects, Achievements, About) directly in the
      middle of the viewport upon clicking navigation buttons.
   ========================================================================== */
function scrollToSectionMiddle(targetEl) {
  if (!targetEl) return;
  const vh = window.innerHeight;
  const header = document.querySelector('.site-header');
  const headerHeight = header ? header.offsetHeight : 72;
  const visualMiddle = headerHeight + (vh - headerHeight) / 2;
  const availableHeight = vh - headerHeight;

  const elTop = getElementDocTop(targetEl);
  const elHeight = targetEl.offsetHeight;

  let targetScrollY;
  if (elHeight <= availableHeight) {
    targetScrollY = Math.round((elTop + elHeight / 2) - visualMiddle);
  } else {
    targetScrollY = Math.round(elTop - headerHeight - 16);
  }

  const maxScroll = Math.max(0, document.documentElement.scrollHeight - vh);
  targetScrollY = Math.max(0, Math.min(maxScroll, targetScrollY));

  window.scrollTo({
    top: targetScrollY,
    behavior: 'smooth'
  });
}

function initCenteredNavScroll() {
  // Capture all navigation and in-page anchor links
  document.querySelectorAll('a[href^="#"], a[href*="index.html#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const rawHref = link.getAttribute('href');
      if (!rawHref) return;

      const hashIndex = rawHref.indexOf('#');
      if (hashIndex === -1) return;
      const hash = rawHref.slice(hashIndex);
      if (!hash || hash === '#' || hash === '#main') return;

      const targetId = hash.slice(1);
      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;

      e.preventDefault();
      scrollToSectionMiddle(targetEl);

      try {
        history.pushState(null, '', hash);
      } catch (err) {}
    });
  });

  // Handle initial page load with a hash (e.g. index.html#achievements)
  if (window.location.hash) {
    const hash = window.location.hash;
    const initialTarget = document.getElementById(hash.slice(1));
    if (initialTarget) {
      setTimeout(() => {
        scrollToSectionMiddle(initialTarget);
      }, 150);
    }
  }

  // Smooth scroll to top when clicking brand logo on home page
  const brandLogo = document.querySelector('.brand-logo');
  if (brandLogo) {
    brandLogo.addEventListener('click', (e) => {
      const href = brandLogo.getAttribute('href') || '';
      const isHomePage = window.location.pathname.endsWith('index.html') || window.location.pathname.endsWith('/') || window.location.pathname === '';
      if (isHomePage && (href === 'index.html' || href === '/' || href.startsWith('#'))) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        try {
          history.pushState(null, '', window.location.pathname);
        } catch (err) {}
      }
    });
  }
}

/* ==========================================================================
   5. Continuous Middle-Aligned Parallax (Foreground Interfaces Only)
      Kinetic damped lerp for buttery lag-free 60fps/120fps smoothness.
      Sections expand to 1.0 scale and 100% opacity in middle of screen,
      and shrink/fade when moving up or down away from middle.
      All cards and section boxes stay level in the same horizontal line.
      Background canvas (#bg-canvas) and video layer (#video-bg-wrapper)
      remain completely fixed, isolated, and undisturbed.
   ========================================================================== */
function initParallax() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  // Parallax effect is active ONLY on the main home page (index.html).
  // Subpages / other pages (e.g. projects.html "View More", certificates.html "Show", research.html, about.html, contact.html)
  // use clean, standard native scrolling without any scaling or fading parallax.
  const isMainPage = Boolean(document.querySelector('.main-home') && document.getElementById('home'));
  if (!isMainPage) {
    return;
  }

  // 1. Hero Section cached elements
  const heroSection = document.getElementById('home');
  const heroPill = heroSection ? heroSection.querySelector('.hero-status-pill') : null;
  const heroName = heroSection ? heroSection.querySelector('.hero-name-center') : null;
  const heroRole = heroSection ? heroSection.querySelector('.hero-role-center') : null;
  const heroBio = heroSection ? heroSection.querySelector('.hero-bio-center') : null;
  const heroSkills = heroSection ? heroSection.querySelector('.quick-skills-strip') : null;

  // 2. Sections cached elements (Projects, Achievements, About)
  const sectionIds = ['projects', 'achievements', 'contact'];
  const sections = sectionIds.map(id => document.getElementById(id)).filter(Boolean);

  const sectionData = sections.map(sec => ({
    sec,
    top: 0,
    height: 0
  }));

  // Pre-measure section coordinates to eliminate layout thrashing during scroll
  const headerEl = document.querySelector('.site-header');
  let cachedVh = window.innerHeight;
  let cachedHeaderHeight = headerEl ? headerEl.offsetHeight : 72;

  function measureLayout() {
    cachedVh = window.innerHeight;
    cachedHeaderHeight = headerEl ? headerEl.offsetHeight : 72;
    sectionData.forEach(item => {
      item.top = getElementDocTop(item.sec);
      item.height = item.sec.offsetHeight;
    });
  }

  // Dirty-checking helper so style properties are only mutated when changed
  const lastVars = new WeakMap();
  function setVar(el, prop, value) {
    if (!el) return;
    let map = lastVars.get(el);
    if (!map) {
      map = Object.create(null);
      lastVars.set(el, map);
    }
    if (map[prop] !== value) {
      map[prop] = value;
      el.style.setProperty(prop, value);
    }
  }

  measureLayout();

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function render(scrollY) {
    const vh = cachedVh;
    const headerHeight = cachedHeaderHeight;
    const availableHeight = vh - headerHeight;
    const visualMiddle = headerHeight + availableHeight / 2;
    const viewportCenter = scrollY + visualMiddle;

    // A. Hero Section 3D Recede & Name Shrinking (synced 1:1 with scroll)
    if (heroSection) {
      let rawP = 0;
      if (scrollY > 20) {
        rawP = Math.min(1.0, (scrollY - 20) / (vh * 0.6));
      }
      const p = easeOutCubic(rawP);

      const nameScale = (1.0 - p * 0.45).toFixed(3);
      const nameY = (p * 36).toFixed(1);
      const nameOpacity = Math.max(0, 1.0 - rawP * 1.2).toFixed(3);

      setVar(heroName, '--name-scale', nameScale);
      setVar(heroName, '--name-y', `${nameY}px`);
      setVar(heroName, '--name-opacity', nameOpacity);

      const roleScale = (1.0 + p * 0.02).toFixed(3);
      const roleY = (p * 42).toFixed(1);
      const roleOpacity = Math.max(0, 1.0 - rawP * 1.15).toFixed(3);

      setVar(heroRole, '--role-scale', roleScale);
      setVar(heroRole, '--role-y', `${roleY}px`);
      setVar(heroRole, '--role-opacity', roleOpacity);

      setVar(heroBio, '--role-scale', roleScale);
      setVar(heroBio, '--role-y', `${roleY}px`);
      setVar(heroBio, '--role-opacity', roleOpacity);

      setVar(heroSkills, '--role-scale', roleScale);
      setVar(heroSkills, '--role-y', `${(p * 38).toFixed(1)}px`);
      setVar(heroSkills, '--role-opacity', roleOpacity);

      if (heroPill) {
        const pillOpacity = Math.max(0, 1.0 - rawP * 1.3).toFixed(3);
        const pillTransform = `translate3d(0, ${(p * 20).toFixed(1)}px, 0)`;
        if (heroPill.style.transform !== pillTransform) heroPill.style.transform = pillTransform;
        if (heroPill.style.opacity !== pillOpacity) heroPill.style.opacity = pillOpacity;
      }

      setVar(heroSection, '--section-opacity', Math.max(0, 1.0 - rawP * 1.15).toFixed(3));
    }

    // B. Sections Middle-Aligned Parallax (clamped smoothly with zero off-screen stale state)
    for (let i = 0; i < sectionData.length; i++) {
      const item = sectionData[i];
      let dist = 0;

      if (item.height <= availableHeight) {
        const secCenter = item.top + item.height / 2;
        dist = secCenter - viewportCenter;
      } else {
        const centerTop = item.top + availableHeight / 2;
        const centerBottom = item.top + item.height - availableHeight / 2;
        if (viewportCenter < centerTop) {
          dist = centerTop - viewportCenter;
        } else if (viewportCenter > centerBottom) {
          dist = centerBottom - viewportCenter;
        } else {
          dist = 0;
        }
      }

      const absDist = Math.abs(dist);
      let secScale = '1';
      let secOpacity = '1';

      if (absDist > 25) {
        const rawNorm = Math.min(1.0, (absDist - 25) / (availableHeight * 0.65));
        const norm = easeOutCubic(rawNorm);
        secScale = (1.0 - norm * 0.08).toFixed(3);
        secOpacity = Math.max(0.28, 1.0 - norm * 0.72).toFixed(3);
      }

      setVar(item.sec, '--section-scale', secScale);
      setVar(item.sec, '--section-opacity', secOpacity);
    }
  }

  // Direct frame-synced rAF throttling (eliminates rubber-band lag & fluctuation during fast scroll)
  let rafPending = false;
  function onScroll() {
    if (!rafPending) {
      rafPending = true;
      requestAnimationFrame(() => {
        const y = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
        render(y);
        rafPending = false;
      });
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => {
    measureLayout();
    onScroll();
  }, { passive: true });
  window.addEventListener('load', () => {
    measureLayout();
    onScroll();
  }, { passive: true });

  render(window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0);
}

/* ==========================================================================
   10. Hero Neon Ink Signature Animation
   ========================================================================== */
function initHeroSignature() {
  const canvases = document.querySelectorAll('[data-signature-canvas]');
  if (!canvases.length) return;

  const sampleCubic = (p0, p1, p2, p3, t) => {
    const u = 1 - t;
    return {
      x: u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x,
      y: u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y
    };
  };

  // Refined pixel-accurate Bezier trace of "Tushar N" + sweeping underline
  const rawSegments = [
    // T crossbar
    { move: true,  pts: [{ x: 8.0, y: 12.0 }, { x: 17.0, y: 10.2 }, { x: 27.0, y: 8.8 }, { x: 36.8, y: 8.2 }] },
    // T stem
    { move: true,  pts: [{ x: 24.8, y: 9.6 }, { x: 22.0, y: 18.2 }, { x: 17.8, y: 28.8 }, { x: 14.4, y: 37.8 }] },
    // u
    { move: true,  pts: [{ x: 26.2, y: 20.8 }, { x: 22.0, y: 30.8 }, { x: 26.8, y: 32.8 }, { x: 33.2, y: 20.8 }] },
    { move: false, pts: [{ x: 33.2, y: 20.8 }, { x: 30.8, y: 26.8 }, { x: 30.2, y: 31.2 }, { x: 33.6, y: 29.8 }] },
    // s
    { move: false, pts: [{ x: 33.6, y: 29.8 }, { x: 36.8, y: 27.0 }, { x: 40.2, y: 22.8 }, { x: 42.2, y: 19.6 }] },
    { move: false, pts: [{ x: 42.2, y: 19.6 }, { x: 39.8, y: 20.0 }, { x: 38.2, y: 22.4 }, { x: 40.2, y: 24.4 }] },
    { move: false, pts: [{ x: 40.2, y: 24.4 }, { x: 42.4, y: 26.2 }, { x: 41.2, y: 30.6 }, { x: 37.0, y: 29.4 }] },
    // h
    { move: true,  pts: [{ x: 44.4, y: 27.6 }, { x: 49.4, y: 21.8 }, { x: 56.2, y: 13.4 }, { x: 54.6, y: 8.4 }] },
    { move: false, pts: [{ x: 54.6, y: 8.4 }, { x: 53.2, y: 6.8 }, { x: 49.8, y: 11.4 }, { x: 46.8, y: 22.2 }] },
    { move: false, pts: [{ x: 46.8, y: 22.2 }, { x: 45.8, y: 25.6 }, { x: 45.0, y: 28.6 }, { x: 45.2, y: 29.6 }] },
    { move: false, pts: [{ x: 45.2, y: 29.6 }, { x: 48.2, y: 22.2 }, { x: 52.6, y: 18.8 }, { x: 54.2, y: 21.6 }] },
    { move: false, pts: [{ x: 54.2, y: 21.6 }, { x: 54.4, y: 24.8 }, { x: 51.6, y: 29.4 }, { x: 55.2, y: 29.2 }] },
    // a
    { move: false, pts: [{ x: 55.2, y: 29.2 }, { x: 58.8, y: 27.4 }, { x: 64.2, y: 19.8 }, { x: 66.2, y: 21.0 }] },
    { move: false, pts: [{ x: 66.2, y: 21.0 }, { x: 62.2, y: 18.8 }, { x: 56.6, y: 23.6 }, { x: 57.2, y: 28.4 }] },
    { move: false, pts: [{ x: 57.2, y: 28.4 }, { x: 58.0, y: 31.2 }, { x: 62.6, y: 28.8 }, { x: 66.4, y: 21.2 }] },
    { move: false, pts: [{ x: 66.4, y: 21.2 }, { x: 64.8, y: 26.2 }, { x: 63.8, y: 30.2 }, { x: 67.0, y: 28.8 }] },
    // r
    { move: false, pts: [{ x: 67.0, y: 28.8 }, { x: 69.6, y: 26.2 }, { x: 72.6, y: 21.6 }, { x: 73.8, y: 20.0 }] },
    { move: false, pts: [{ x: 73.8, y: 20.0 }, { x: 72.4, y: 23.8 }, { x: 71.0, y: 27.2 }, { x: 70.4, y: 29.4 }] },
    { move: true,  pts: [{ x: 72.4, y: 23.0 }, { x: 75.0, y: 19.8 }, { x: 78.4, y: 19.6 }, { x: 81.2, y: 21.2 }] },
    // N
    { move: true,  pts: [{ x: 92.0, y: 29.6 }, { x: 95.0, y: 19.6 }, { x: 98.0, y: 10.6 }, { x: 100.2, y: 9.0 }] },
    { move: false, pts: [{ x: 100.2, y: 9.0 }, { x: 102.4, y: 11.4 }, { x: 104.8, y: 23.2 }, { x: 108.0, y: 28.0 }] },
    { move: false, pts: [{ x: 108.0, y: 28.0 }, { x: 110.2, y: 29.8 }, { x: 112.4, y: 26.6 }, { x: 114.2, y: 18.8 }] },
    { move: false, pts: [{ x: 114.2, y: 18.8 }, { x: 115.6, y: 13.0 }, { x: 116.4, y: 9.6 }, { x: 116.8, y: 8.2 }] },
    // Underline
    { move: true,  pts: [{ x: 42.6, y: 47.2 }, { x: 68.0, y: 40.6 }, { x: 103.5, y: 37.4 }, { x: 131.2, y: 40.2 }] }
  ];

  const sigPoints = [];
  rawSegments.forEach(seg => {
    const p = seg.pts;
    const steps = 40;
    for (let i = 0; i <= steps; i++) {
      const pt = sampleCubic(p[0], p[1], p[2], p[3], i / steps);
      pt.move = i === 0 && seg.move;
      sigPoints.push(pt);
    }
  });

  const DRAW_MS = 2800;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  canvases.forEach(canvas => {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let currentProgress = 0;
    let startTime = null;
    let rafId = null;
    let hasTriggered = false;

    function drawSignature(progress) {
      currentProgress = progress;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;

      ctx.clearRect(0, 0, w, h);

      const scale = Math.min(w / 146, h / 56);
      const count = Math.floor(progress * sigPoints.length);
      if (count < 2) return;

      ctx.save();
      ctx.translate(w / 2, h / 2 + 1);
      ctx.scale(scale, scale);
      ctx.translate(-69.6, -27.4);

      const lineGrad = ctx.createLinearGradient(8, 0, 131, 0);
      lineGrad.addColorStop(0, '#ffffff');
      lineGrad.addColorStop(0.5, '#faf1dc');
      lineGrad.addColorStop(1, '#ffffff');
      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;

      ctx.strokeStyle = lineGrad;
      ctx.lineWidth = 1.82;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';

      ctx.beginPath();
      for (let i = 0; i < count; i++) {
        const pt = sigPoints[i];
        if (pt.move || i === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();

      if (progress < 1) {
        const tip = sigPoints[count - 1];
        ctx.shadowColor = 'transparent';
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(tip.x, tip.y, 2.0, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }

    function resize() {
      const dpr = Math.min(Math.max(window.devicePixelRatio || 1, 3), 4);
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(canvas.width / rect.width, 0, 0, canvas.height / rect.height, 0, 0);
      if (currentProgress > 0) {
        drawSignature(currentProgress);
      }
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });

    if (prefersReduced) {
      drawSignature(1);
      return;
    }

    function animate(now) {
      const elapsed = now - startTime;
      const drawProgress = Math.min(elapsed / DRAW_MS, 1);
      drawSignature(drawProgress);
      if (drawProgress < 1) {
        rafId = requestAnimationFrame(animate);
      } else {
        rafId = null;
      }
    }

    function startDraw() {
      hasTriggered = true;
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      startTime = performance.now();
      rafId = requestAnimationFrame(animate);
    }

    const wrap = canvas.parentElement;
    const isNavSignature = Boolean(canvas.closest('.brand-logo'));
    if (wrap && !isNavSignature) {
      wrap.addEventListener('click', startDraw);
    }

    if (isNavSignature) {
      startDraw();
      return;
    }

    const observeTarget = canvas.closest('#contact') || wrap || canvas;
    if ('IntersectionObserver' in window && observeTarget) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !hasTriggered) {
            startDraw();
            observer.disconnect();
          }
        });
      }, { threshold: 0.25 });
      observer.observe(observeTarget);
    } else {
      startDraw();
    }
  });
}







