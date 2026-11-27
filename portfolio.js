const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

const pathname = window.location.pathname;
const isSubpage = pathname.includes('/cases/') || pathname.includes('/history/');
const rootPrefix = isSubpage ? '../' : '';

// 0. Smooth Awwwards-Style Page Curtain Transitions
const curtain = document.createElement('div');
curtain.className = 'few-page-curtain';
curtain.setAttribute('aria-hidden', 'true');
document.body.appendChild(curtain);

let isNavigating = false;
function navigateWithCurtain(targetUrl) {
  if (!targetUrl || isNavigating) return;
  if (reducedMotion) {
    window.location.href = targetUrl;
    return;
  }
  isNavigating = true;
  curtain.classList.remove('is-leaving');
  curtain.classList.add('is-entering');
  window.setTimeout(() => {
    window.location.href = targetUrl;
  }, 340);
}

window.addEventListener('pageshow', (e) => {
  isNavigating = false;
  curtain.classList.remove('is-entering', 'is-leaving');
  if (e.persisted && document.body.classList.contains('few-menu-active')) {
    document.body.classList.remove('few-menu-active');
  }
});

// Intercept internal multi-page links for smooth curtain transitions
document.addEventListener('click', (e) => {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const link = e.target instanceof Element ? e.target.closest('a[href]') : null;
  if (!link) return;
  const rawHref = link.getAttribute('href');
  if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('mailto:') || rawHref.startsWith('javascript:')) return;
  if (link.target === '_blank' || link.hasAttribute('download')) return;

  let resolved;
  try {
    resolved = new URL(link.href, window.location.href);
  } catch {
    return;
  }
  if (resolved.origin !== window.location.origin) return;
  // Same-page hash navigation stays instant scroll
  if (resolved.pathname === window.location.pathname && resolved.search === window.location.search) return;

  e.preventDefault();
  navigateWithCurtain(resolved.href);
});

// 1. Product / Engineering View Switcher (launches.html)
const viewTabs = [...document.querySelectorAll('[data-role]')];
function setView(tab) {
  const product = tab.dataset.role === 'pm';
  viewTabs.forEach((t) => {
    t.setAttribute('aria-selected', String(t === tab));
    t.tabIndex = t === tab ? 0 : -1;
  });
  const projects = document.getElementById('projects');
  if (projects) projects.setAttribute('aria-labelledby', tab.id);
  const viewNote = document.getElementById('view-note');
  if (viewNote) viewNote.textContent = product ? '用户问题 / 产品方案 / 验证证据' : '架构实现 / 技术选择 / 验证边界';
  document.querySelectorAll('.project-copy').forEach((p) => {
    p.textContent = product ? p.dataset.product : p.dataset.engineering;
  });
}
viewTabs.forEach((tab, i) => {
  tab.addEventListener('click', () => setView(tab));
  tab.addEventListener('keydown', (e) => {
    if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) {
      e.preventDefault();
      const next = viewTabs[e.key === 'Home' ? 0 : e.key === 'End' ? viewTabs.length - 1 : (i + 1) % viewTabs.length];
      setView(next);
      next.focus();
    }
  });
});

// 2. Project Directory Category Filter & Whole-Row Click Navigation (launches.html)
const filterPills = [...document.querySelectorAll('.filter-pill[data-filter]')];
const domainSelect = document.getElementById('few-domain-select');
const projectRows = [...document.querySelectorAll('.few-launch-row[data-category]')];

projectRows.forEach((row) => {
  const arrowLink = row.querySelector('.few-row-arrow');
  if (!arrowLink) return;
  row.style.cursor = 'pointer';
  row.addEventListener('click', (e) => {
    if (e.target instanceof Element && e.target.closest('a, button')) return;
    navigateWithCurtain(arrowLink.href);
  });
});

const applyCategoryFilter = (category) => {
  filterPills.forEach((p) => p.classList.toggle('is-active', p.dataset.filter === category));
  if (domainSelect && domainSelect.value !== category) domainSelect.value = category;
  projectRows.forEach((row) => {
    row.hidden = !(category === 'all' || row.dataset.category === category);
  });
};

filterPills.forEach((pill) => pill.addEventListener('click', () => applyCategoryFilter(pill.dataset.filter)));
if (domainSelect) domainSelect.addEventListener('change', (e) => applyCategoryFilter(e.target.value));

// 3. Interactive Stacked Principle Deck (how-i-work.html — inspired by few.io/what-we-do)
const principleDeck = document.querySelector('.principle-deck');
if (principleDeck) {
  const cards = [...principleDeck.querySelectorAll('.principle-card')];
  const prevBtn = document.querySelector('.stack-btn[data-dir="prev"]');
  const nextBtn = document.querySelector('.stack-btn[data-dir="next"]');
  const counterEl = document.querySelector('.stack-counter');
  let activeIndex = 0;

  const syncDeck = () => {
    const total = cards.length;
    cards.forEach((card, idx) => {
      const pos = (idx - activeIndex + total) % total;
      card.setAttribute('data-pos', String(pos));
      card.setAttribute('aria-hidden', pos === 0 ? 'false' : 'true');
    });
    if (counterEl) {
      counterEl.textContent = `${String(activeIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    }
  };

  const stepDeck = (delta) => {
    activeIndex = (activeIndex + delta + cards.length) % cards.length;
    syncDeck();
  };

  cards.forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target instanceof Element && e.target.closest('a')) return;
      stepDeck(1);
    });
  });
  if (prevBtn) prevBtn.addEventListener('click', () => stepDeck(-1));
  if (nextBtn) nextBtn.addEventListener('click', () => stepDeck(1));
  syncDeck();
}

// 4. Exclusive Single-Open Accordion
const decisionItems = [...document.querySelectorAll('.decision-accordion .decision-item')];
if (decisionItems.length > 1) {
  decisionItems.forEach((item) => {
    item.addEventListener('toggle', () => {
      if (item.open) {
        decisionItems.forEach((other) => {
          if (other !== item && other.open) other.removeAttribute('open');
        });
      }
    });
  });
}

// 5. Sticky Header Scroll State + Active Nav Highlight + Full-Screen Menu Overlay
const headerEl = document.querySelector('header');
if (headerEl) {
  const onHeaderScroll = () => headerEl.classList.toggle('is-scrolled', window.scrollY > 24);
  window.addEventListener('scroll', onHeaderScroll, { passive: true });
  onHeaderScroll();

  // Inject desktop top nav if not present on subpages like cases/*.html
  if (!headerEl.querySelector('.few-top-nav') && headerEl.querySelector('.few-header-actions')) {
    const navEl = document.createElement('nav');
    navEl.className = 'few-top-nav';
    navEl.setAttribute('aria-label', '主导航');
    navEl.innerHTML = `
      <a href="${rootPrefix}index.html" data-nav="index">首页</a>
      <a href="${rootPrefix}casebook.html" data-nav="casebook">精选案例</a>
      <a href="${rootPrefix}launches.html" data-nav="launches">项目目录</a>
      <a href="${rootPrefix}how-i-work.html" data-nav="how-i-work">产品判断</a>
      <a href="${rootPrefix}about.html" data-nav="about">关于我</a>
    `;
    headerEl.insertBefore(navEl, headerEl.querySelector('.few-header-actions'));
  }

  // Highlight active route in desktop top nav
  const pageName = pathname.split('/').pop() || 'index.html';
  headerEl.querySelectorAll('.few-top-nav a').forEach((a) => {
    const navKey = a.dataset.nav;
    const isCaseRoute = pathname.includes('/cases/');
    const active =
      (navKey === 'index' && (pageName === '' || pageName === 'index.html') && !isSubpage) ||
      (navKey === 'casebook' && (pageName === 'casebook.html' || (isCaseRoute && (pageName === 'ecommerce-ai-tools.html' || pageName === 'careerpilot.html')))) ||
      (navKey === 'launches' && (pageName === 'launches.html' || (isCaseRoute && pageName !== 'ecommerce-ai-tools.html' && pageName !== 'careerpilot.html'))) ||
      (navKey === 'how-i-work' && pageName === 'how-i-work.html') ||
      (navKey === 'about' && pageName === 'about.html');
    a.classList.toggle('is-current', active);
    if (active) a.setAttribute('aria-current', 'page');
  });
}

let menuOverlay = document.getElementById('few-fullscreen-menu');
if (!menuOverlay && headerEl) {
  menuOverlay = document.createElement('div');
  menuOverlay.id = 'few-fullscreen-menu';
  menuOverlay.className = 'few-menu-overlay';
  menuOverlay.setAttribute('aria-hidden', 'true');
  menuOverlay.setAttribute('role', 'dialog');
  menuOverlay.setAttribute('aria-modal', 'true');
  menuOverlay.setAttribute('aria-label', '站点主菜单');
  menuOverlay.innerHTML = `
    <div class="few-menu-inner wrap">
      <div class="few-menu-primary">
        <ul class="few-menu-links">
          <li style="--i:0"><a href="${rootPrefix}index.html">HOME <span class="menu-cn">首页门户</span></a></li>
          <li style="--i:1"><a href="${rootPrefix}casebook.html">CASEBOOK <span class="menu-cn">精选案例</span> <span class="menu-rocket" aria-hidden="true">🚀</span></a></li>
          <li style="--i:2"><a href="${rootPrefix}launches.html">ALL LAUNCHES <span class="menu-cn">项目目录</span></a></li>
          <li style="--i:3"><a href="${rootPrefix}how-i-work.html">HOW I WORK <span class="menu-cn">产品判断与开源</span></a></li>
          <li style="--i:4"><a href="${rootPrefix}about.html">ABOUT ME <span class="menu-cn">能力与仓库</span></a></li>
        </ul>
        <div class="few-menu-sublinks">
          <a href="${rootPrefix}cases/ecommerce-ai-tools.html">SEAME CASE</a>
          <a href="${rootPrefix}cases/careerpilot.html">CAREERPILOT</a>
          <a href="${rootPrefix}cases/airi-memory.html">AIRI MEMORY</a>
          <a href="${rootPrefix}projects/gradloop/">GRADLOOP 专题</a>
          <a href="${rootPrefix}history/">VERSION HISTORY</a>
        </div>
      </div>
      <aside class="few-menu-aside" aria-label="个人身份与快速链接">
        <div class="menu-meta-block">
          <span>TARGET ROLE</span>
          <p>AI 产品经理 · Agent 编排<br>大模型应用开发</p>
        </div>
        <div class="menu-meta-block">
          <span>GITHUB</span>
          <p><a href="https://github.com/Iroha-P" target="_blank" rel="noopener">github.com/Iroha-P ↗</a></p>
        </div>
        <div class="menu-meta-block">
          <span>LIVE PLATFORMS</span>
          <p><a href="https://www.seame.ai/zh/" target="_blank" rel="noopener">SeaMe 官方市集 ↗</a><br><a href="${rootPrefix}demo/gradloop/" target="_blank" rel="noopener">GradLoop 公开合成演示 ↗</a></p>
        </div>
      </aside>
    </div>
  `;
  headerEl.insertAdjacentElement('afterend', menuOverlay);
}

const menuToggleBtn = document.querySelector('.few-menu-toggle');
if (menuToggleBtn && menuOverlay) {
  const setMenuOpen = (open) => {
    menuToggleBtn.classList.toggle('is-open', open);
    menuToggleBtn.setAttribute('aria-expanded', String(open));
    menuToggleBtn.setAttribute('aria-label', open ? '关闭全屏主菜单' : '打开全屏主菜单');
    menuOverlay.classList.toggle('is-open', open);
    menuOverlay.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('few-menu-active', open);
  };
  menuToggleBtn.addEventListener('click', () => setMenuOpen(!menuOverlay.classList.contains('is-open')));
  menuOverlay.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenuOpen(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuOverlay.classList.contains('is-open')) {
      setMenuOpen(false);
      menuToggleBtn.focus();
    }
  });
}

// 6. Case Study Sticky TOC Scroll-Spy
const tocLinks = [...document.querySelectorAll('.few-case-rail .rail-toc-group a[href^="#"]')];
if (tocLinks.length) {
  const sections = tocLinks
    .map((link) => ({ link, el: document.getElementById(link.getAttribute('href').slice(1)) }))
    .filter((item) => item.el);

  const updateActiveToc = () => {
    const triggerY = window.innerHeight * 0.3;
    let active = sections[0];
    for (const item of sections) {
      if (item.el.getBoundingClientRect().top <= triggerY) active = item;
    }
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
      active = sections[sections.length - 1];
    }
    sections.forEach(({ link }) => {
      const isCurrent = active && link === active.link;
      link.classList.toggle('is-active', Boolean(isCurrent));
      if (isCurrent) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };
  window.addEventListener('scroll', updateActiveToc, { passive: true });
  updateActiveToc();
}

// 7. Lightweight GPU-Composited Cursor Badge (only over card media / blank areas, never over text)
if (finePointer && !reducedMotion) {
  const badge = document.createElement('div');
  badge.className = 'few-cursor-badge';
  badge.setAttribute('aria-hidden', 'true');
  badge.innerHTML = '<span>VIEW WORK</span>';
  document.body.appendChild(badge);
  const badgeText = badge.querySelector('span');
  const textSelector = 'p, small, li, code, td, th, blockquote, h1, h2, h3, a:not(.project-media):not(.few-row-arrow), button, summary, .tags span';

  document.querySelectorAll('[data-cursor-label]').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const overText = e.target instanceof Element && Boolean(e.target.closest(textSelector));
      if (overText) {
        badge.classList.remove('is-visible');
        return;
      }
      badgeText.textContent = card.dataset.cursorLabel || 'VIEW WORK';
      badge.style.transform = `translate3d(${e.clientX - 48}px, ${e.clientY - 48}px, 0) scale(1)`;
      badge.classList.add('is-visible');
    }, { passive: true });
    card.addEventListener('mouseleave', () => badge.classList.remove('is-visible'));
  });
}

// 8. Inject Floating AIRI Badge across Pages
if (!document.querySelector('.few-airi-float')) {
  const floatEl = document.createElement('a');
  floatEl.className = 'few-airi-float';
  floatEl.href = `${rootPrefix}cases/airi-memory.html`;
  floatEl.setAttribute('aria-label', '探索 AIRI 陪伴与长期记忆 Agent');
  floatEl.innerHTML = `
    <span class="airi-float-bubble" aria-hidden="true">Ciallo~(∠・ω&lt; )⌒☆</span>
    <svg class="airi-float-ring" viewBox="0 0 108 108" aria-hidden="true">
      <defs><path id="airi-ring-path" d="M 54,54 m -41,0 a 41,41 0 1,1 82,0 a 41,41 0 1,1 -82,0" /></defs>
      <text><textPath href="#airi-ring-path" startOffset="0%">• AIRI AGENT • LET'S CHAT &amp; EXPLORE </textPath></text>
    </svg>
    <span class="airi-float-avatar" aria-hidden="true">
      <img src="${rootPrefix}assets/hero-airi-character-original.png" alt="" width="72" height="72" loading="lazy" decoding="async">
    </span>
  `;
  document.body.appendChild(floatEl);
}
