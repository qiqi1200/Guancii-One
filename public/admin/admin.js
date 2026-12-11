/* ============================================================================
   Guancii Blog Studio — 完整博客打理后台客户端
   支持：GitHub API 真实发布模式 + 本地模拟打理模式
   ============================================================================ */
(() => {
  'use strict';

  const GITHUB_API = 'https://api.github.com';
  const IMG_BASE = 'https://blog.260607.best/images/posts';
  const ADMIN_GATE_HASH = 'qCUBCNaOMBAaArZ39tfIfNpQU5h/cZNofdfLSjdT/cI='; // 默认密码 guancii2026
  const THEME_KEY = 'admin-theme';
  const IMGBED_KEY = 'imgbed-config';
  const DEMO_STORAGE_KEY = 'guancii_studio_demo_v1';
  const DRAFT_PREFIX = 'guancii_editor_draft_';

  const DEFAULT_SITE = {
    title: 'guancii 的小角落',
    shortTitle: '小角落',
    description: '一个大学生的个人博客 · 关于生活、学习、读书、思考',
    author: 'guancii',
    avatar: '/avatar.jpg',
    site: 'https://blog.260607.best',
    links: {
      github: 'https://github.com/qiqi1200',
      email: 'mailto:vivia-qiqi@outlook.com',
      rss: '/rss.xml',
    },
    socials: [
      { id: 'github', label: 'GitHub', url: 'https://github.com/qiqi1200' },
      { id: 'email', label: '邮箱', url: 'mailto:vivia-qiqi@outlook.com' },
      { id: 'rss', label: 'RSS 订阅', url: '/rss.xml' },
    ],
    twikoo: {
      enabled: true,
      envId: 'https://twikoo.260607.best',
      lang: 'zh-CN',
    },
    wallpaper: {
      desktop: 'https://img.260607.best/i/20260822051329_tik6.jpg',
      mobile: 'https://img.260607.best/i/20260915142150_9krd.jpg',
      overlayOpacityLight: 0.08,
      overlayOpacityDark: 0.28,
      veilOpacityLight: 0.85,
      veilOpacityDark: 0.66,
      presets: [
        {
          name: '默认壁纸',
          desktop: 'https://img.260607.best/i/20260822051329_tik6.jpg',
          mobile: 'https://img.260607.best/i/20260915142150_9krd.jpg',
        },
        {
          name: '大美宁河',
          desktop: 'https://img.260607.best/i/20260823033743_jlj2.jpg',
          mobile: 'https://img.260607.best/i/20260822082649_vwh9.jpg',
        },
        {
          name: '天津海河',
          desktop: 'https://img.260607.best/i/20260823033751_i2g0.jpg',
          mobile: 'https://img.260607.best/i/20260822082649_vwh9.jpg',
        },
        {
          name: '姥姥家 · 四平',
          desktop: 'https://img.260607.best/i/20260823033607_xqas.jpg',
          mobile: 'https://img.260607.best/i/20260822082649_vwh9.jpg',
        },
      ],
    },
  };

  function createInitialDemoData() {
    return {
      site: JSON.parse(JSON.stringify(DEFAULT_SITE)),
      posts: [
        {
          slug: 'welcome-to-studio',
          sha: 'demo-1',
          title: '用全新后台打理我的小角落',
          date: '2026-12-06',
          tags: ['博客折腾', '随笔', '设计'],
          draft: false,
          description: '记录一下升级博客后台、随时插图写图注和更换壁纸的新体验。',
          cover: 'https://img.260607.best/i/20260823033751_i2g0.jpg',
          body: `欢迎来到全新的 **guancii 博客工作台**！\n\n现在写作时，你可以随时点击工具栏或上方的「插入图片 / 图注」按钮，或者直接 **Ctrl+V 粘贴截图**、拖入图片，就能自动生成带图下说明的排版：\n\n<figure class="post-figure"><img src="https://img.260607.best/i/20260823033751_i2g0.jpg" alt="天津海河" loading="lazy" /><figcaption>傍晚的<strong>天津海河</strong>，微风正好，点击「文中图片」可以随时修改这段图注。</figcaption></figure>\n\n> 「慢慢来，比较快。」\n`,
        },
        {
          slug: 'study-notes-draft',
          sha: 'demo-2',
          title: '关于 AI 与搜索引擎的一些零碎思考（草稿）',
          date: '2026-12-04',
          tags: ['AI', '思考'],
          draft: true,
          description: '一篇正在整理中的草稿，记录大二这段时间折腾大模型和检索系统的灵感。',
          cover: '',
          body: `## 几个想继续深挖的方向\n\n1. 个人知识库如何结合语义检索与精确关键词搜索\n2. 静态博客如何在轻量和交互体验之间找到平衡\n\n试试点击上方「插入图片 / 图注」，从相册里挑一张照片插到这里吧！`,
        },
      ],
      moments: [
        { file: '2026-12-06.md', sha: 'demo-m1', date: '2026-12-06', text: '把博客后台彻底翻新了一遍，终于可以随心所欲插图写图注、换壁纸了！' },
        { file: '2026-12-01.md', sha: 'demo-m2', date: '2026-12-01', text: '天津入冬的风还是那么大，回宿舍泡杯热茶继续写代码。' },
      ],
      gallery: {
        note: '往 photos 数组添加照片即可',
        photos: [
          { src: 'https://img.260607.best/i/20260822051329_tik6.jpg', alt: '桌面壁纸 · 横版', location: '天津', w: 4096, h: 2306 },
          { src: 'https://img.260607.best/i/20260822082649_vwh9.jpg', alt: '手机壁纸 · 竖版', location: '天津', w: 2307, h: 4096 },
          { src: 'https://img.260607.best/i/20260823033743_jlj2.jpg', alt: '大美宁河', location: '天津', w: 1920, h: 1080 },
          { src: 'https://img.260607.best/i/20260823033607_xqas.jpg', alt: '姥姥家', location: '吉林四平梨树县', w: 4096, h: 3072 },
          { src: 'https://img.260607.best/i/20260823033751_i2g0.jpg', alt: '天津海河', location: '天津', w: 4096, h: 3072 },
        ],
      },
      friends: [
        {
          name: '傥师妹TangShiMei的小空间',
          url: 'https://blog.224418.xyz',
          avatar: 'https://blog.224418.xyz/img/favicon/avatar.png',
          description: '想和你重新认识一次，从你叫什么开始',
          feed: 'https://blog.224418.xyz/rss2.xml',
        },
      ],
    };
  }

  // ---------- Global State ----------
  let isDemo = false;
  let demoDB = null;
  let config = { token: '', owner: 'qiqi1200', repo: 'Guancii-One', branch: 'main' };
  let postsCache = [];
  let momentsCache = [];
  let momentsLoaded = false;
  let editingMomentFile = null;
  let currentSection = 'overview';
  let postFilter = 'all';
  let currentSlug = null;
  let originalFrontmatter = null;
  let originalBody = '';
  let easyMDE = null;
  let deployPollTimer = null;
  let mediaDirCache = null;
  let wpPreviewDark = false;
  let wpUploadTarget = 'desktop'; // 'desktop' | 'mobile' | 'avatar'

  const dataFiles = {
    gallery: { path: 'contents/src/data/gallery.json', label: '相册', loaded: false, sha: null, json: null },
    friends: { path: 'contents/src/data/friends.json', label: '友链', loaded: false, sha: null, json: null },
    site: { path: 'contents/src/site.json', label: '站点与壁纸配置', loaded: false, sha: null, json: null },
  };

  // ---------- DOM Shortcuts ----------
  const $ = (id) => document.getElementById(id);
  const views = {
    gate: $('view-gate'),
    login: $('view-login'),
    dashboard: $('view-dashboard'),
    editor: $('view-editor'),
  };

  const SECTION_TITLES = {
    overview: '概览工作台',
    posts: '文章管理',
    moments: '说说时间轴',
    appearance: '壁纸与外观工坊',
    gallery: '相册管理',
    friends: '友链与朋友圈',
    settings: '图床与系统设置',
  };

  // ---------- Demo DB Persistence ----------
  function loadDemoDB() {
    try {
      const raw = localStorage.getItem(DEMO_STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch { /* ignore */ }
    const fresh = createInitialDemoData();
    saveDemoDB(fresh);
    return fresh;
  }
  function saveDemoDB(db = demoDB) {
    if (!db) return;
    try {
      localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(db));
    } catch {
      toast('本地模拟存储空间已满（图片过大），建议配置图床或使用外链', 'error');
    }
  }

  // ---------- Helpers ----------
  function escHtml(str) {
    if (!str) return '';
    const d = document.createElement('div');
    d.textContent = String(str);
    return d.innerHTML;
  }
  function escAttr(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }
  function formatDate(dateStr) {
    if (!dateStr) return '-';
    const s = String(dateStr).trim();
    if (/^\d{4}-\d{2}-\d{2}/.test(s)) return s.slice(0, 10);
    const d = new Date(s);
    if (isNaN(d.getTime())) return s;
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }
  function todayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  // 纯 JS SHA-256 兜底（防止非 HTTPS / LAN IP 环境下 crypto.subtle 不可用导致无法登录）
  function sha256FallbackBytes(bytes) {
    const K = [
      0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
      0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
      0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
      0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
      0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
      0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
      0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
      0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2,
    ];
    let H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
    const len = bytes.length;
    const bitLen = len * 8;
    const paddedLen = Math.ceil((len + 9) / 64) * 64;
    const msg = new Uint8Array(paddedLen);
    msg.set(bytes);
    msg[len] = 0x80;
    const view = new DataView(msg.buffer);
    view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
    view.setUint32(paddedLen - 4, bitLen >>> 0, false);
    const w = new Uint32Array(64);
    for (let i = 0; i < paddedLen; i += 64) {
      for (let j = 0; j < 16; j++) w[j] = view.getUint32(i + j * 4, false);
      for (let j = 16; j < 64; j++) {
        const s0 = ((w[j - 15] >>> 7) | (w[j - 15] << 25)) ^ ((w[j - 15] >>> 18) | (w[j - 15] << 14)) ^ (w[j - 15] >>> 3);
        const s1 = ((w[j - 2] >>> 17) | (w[j - 2] << 15)) ^ ((w[j - 2] >>> 19) | (w[j - 2] << 13)) ^ (w[j - 2] >>> 10);
        w[j] = (w[j - 16] + s0 + w[j - 7] + s1) >>> 0;
      }
      let [a, b, c, d, e, f, g, h] = H;
      for (let j = 0; j < 64; j++) {
        const S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
        const ch = (e & f) ^ (~e & g);
        const t1 = (h + S1 + ch + K[j] + w[j]) >>> 0;
        const S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const t2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + t1) >>> 0;
        d = c; c = b; b = a; a = (t1 + t2) >>> 0;
      }
      H = [(H[0]+a)>>>0,(H[1]+b)>>>0,(H[2]+c)>>>0,(H[3]+d)>>>0,(H[4]+e)>>>0,(H[5]+f)>>>0,(H[6]+g)>>>0,(H[7]+h)>>>0];
    }
    const out = new Uint8Array(32);
    const ov = new DataView(out.buffer);
    H.forEach((v, idx) => ov.setUint32(idx * 4, v, false));
    return out;
  }

  async function sha256Base64(str) {
    const data = new TextEncoder().encode(str);
    if (window.crypto && window.crypto.subtle) {
      const hash = await crypto.subtle.digest('SHA-256', data);
      return btoa(String.fromCharCode(...new Uint8Array(hash)));
    }
    return btoa(String.fromCharCode(...sha256FallbackBytes(data)));
  }

  function utf8ToB64(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = '';
    const CHUNK = 0x8000;
    for (let i = 0; i < bytes.length; i += CHUNK) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + CHUNK));
    }
    return btoa(bin);
  }
  function b64ToUtf8(b64) {
    const bin = atob(b64.replace(/\n/g, ''));
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }

  function toast(msg, type = 'success') {
    const c = $('toast-container');
    const el = document.createElement('div');
    el.className = `toast toast-${type}`;
    el.textContent = msg;
    c.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(-6px)';
      el.style.transition = 'all .25s ease';
      setTimeout(() => el.remove(), 260);
    }, 3200);
  }

  function showModal(title, msg, confirmLabel = '确认') {
    return new Promise((resolve) => {
      const modal = $('confirm-modal');
      $('modal-title').textContent = title;
      $('modal-message').textContent = msg;
      $('modal-confirm').textContent = confirmLabel;
      modal.classList.add('show');
      const done = (val) => {
        modal.classList.remove('show');
        resolve(val);
      };
      $('modal-cancel').onclick = () => done(false);
      $('modal-confirm').onclick = () => done(true);
      modal.onclick = (e) => { if (e.target === modal) done(false); };
    });
  }

  // ---------- Persistent Auth Storage (localStorage + sessionStorage) ----------
  function saveAuthItem(key, val, persist = true) {
    sessionStorage.setItem(key, val);
    if (persist) localStorage.setItem(key, val);
    else localStorage.removeItem(key);
  }
  function getAuthItem(key) {
    return sessionStorage.getItem(key) || localStorage.getItem(key);
  }
  function clearAuthItems() {
    ['admin_gate', 'admin_config', 'admin_demo'].forEach((k) => {
      sessionStorage.removeItem(k);
      localStorage.removeItem(k);
    });
  }

  let currentViewName = 'gate';
  let isHandlingPopState = false;

  function showView(name, pushHistory = true) {
    stopDeployPoll();
    currentViewName = name;
    Object.values(views).forEach((v) => v.classList.remove('active'));
    if (views[name]) views[name].classList.add('active');
    if (name !== 'dashboard') $('studio-sidebar').classList.remove('open');
    if (pushHistory && !isHandlingPopState && (name === 'dashboard' || name === 'editor')) {
      const targetHash = name === 'editor' ? `#editor/${encodeURIComponent(currentSlug || 'new')}` : `#${currentSection || 'overview'}`;
      if (window.location.hash !== targetHash) {
        try {
          window.history.pushState({ view: name, section: currentSection, slug: currentSlug }, '', targetHash);
        } catch { /* ignore */ }
      }
    }
  }

  window.addEventListener('popstate', (e) => {
    const st = e.state;
    if (!getAuthItem('admin_gate')) return;
    isHandlingPopState = true;
    try {
      if (currentViewName === 'editor') {
        clearTimeout(draftSaveTimer);
        showView('dashboard', false);
        showSection((st && st.section) || currentSection || 'posts', false);
      } else if (st && st.view === 'dashboard' && st.section) {
        showView('dashboard', false);
        showSection(st.section, false);
      } else if (currentViewName === 'dashboard' && currentSection !== 'overview') {
        showSection('overview', false);
      }
    } finally {
      isHandlingPopState = false;
    }
  });

  function applyStudioWallpaper(url) {
    const bg = $('studio-bg');
    if (!bg) return;
    if (url) {
      bg.style.backgroundImage = `url("${url.replace(/"/g, '\\"')}")`;
    } else {
      bg.style.backgroundImage = '';
    }
  }

  // ---------- Theme ----------
  function applyAdminTheme(t) {
    document.documentElement.dataset.theme = t;
    const icon = $('theme-icon');
    if (icon) icon.textContent = t === 'dark' ? 'light_mode' : 'dark_mode';
  }
  applyAdminTheme(localStorage.getItem(THEME_KEY) || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
  $('theme-toggle').addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem(THEME_KEY, next);
    applyAdminTheme(next);
  });

  // ---------- GitHub API ----------
  function apiBaseUrl() {
    return `${GITHUB_API}/repos/${encodeURIComponent(config.owner)}/${encodeURIComponent(config.repo)}`;
  }
  function apiHeaders() {
    return {
      Authorization: `Bearer ${config.token}`,
      Accept: 'application/vnd.github.v3+json',
    };
  }
  async function apiGet(path) {
    const url = path ? `${apiBaseUrl()}/${path}` : apiBaseUrl();
    const resp = await fetch(url, { headers: apiHeaders(), cache: 'no-store' });
    if (!resp.ok) {
      const err = await resp.json().catch(() => ({}));
      const error = new Error(err.message || `HTTP ${resp.status}`);
      error.status = resp.status;
      throw error;
    }
    return resp.json();
  }
  async function apiPut(path, body) {
    const resp = await fetch(`${apiBaseUrl()}/${path}`, {
      method: 'PUT',
      headers: { ...apiHeaders(), 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (!resp.ok) {
      const err = await resp.json().catch(() => ({}));
      throw new Error(err.message || `HTTP ${resp.status}`);
    }
    return resp.json();
  }
  async function apiDelete(path, body) {
    const resp = await fetch(`${apiBaseUrl()}/${path}`, {
      method: 'DELETE',
      headers: { ...apiHeaders(), 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (!resp.ok) {
      const err = await resp.json().catch(() => ({}));
      throw new Error(err.message || `HTTP ${resp.status}`);
    }
    return resp.json();
  }

  // ---------- Deploy Tracker ----------
  function setDeployBannerSafe(state, children) {
    const b = $('deploy-banner');
    b.className = 'deploy-banner ' + state;
    b.textContent = '';
    const list = Array.isArray(children) ? children : [children];
    list.forEach((c) => {
      if (typeof c === 'string') b.appendChild(document.createTextNode(c));
      else if (c instanceof Node) b.appendChild(c);
    });
    b.style.display = 'flex';
  }
  function makeLink(href, text) {
    const a = document.createElement('a');
    a.href = href;
    a.textContent = text;
    a.target = '_blank';
    a.rel = 'noopener';
    return a;
  }
  function makeSpinner() {
    const s = document.createElement('span');
    s.className = 'spinner';
    return s;
  }
  function stopDeployPoll() {
    if (deployPollTimer) { clearTimeout(deployPollTimer); deployPollTimer = null; }
  }
  async function trackDeploy(commitSha) {
    if (isDemo) {
      setDeployBannerSafe('success', '🎮 本地模拟模式：更改已即时保存到本地工作台（连接 GitHub 后将自动触发线上部署）。');
      return;
    }
    stopDeployPoll();
    setDeployBannerSafe('running', [makeSpinner(), '部署已触发，等待 GitHub Actions 启动…']);
    let attempts = 0;
    const tick = async () => {
      try {
        const data = await apiGet('actions/runs?per_page=10');
        const runs = data.workflow_runs || [];
        const run = (commitSha && runs.find((r) => r.head_sha === commitSha)) || runs[0];
        if (!run) {
          if (++attempts > 40) { setDeployBannerSafe('failure', '未找到部署任务（Actions 可能未触发）'); return; }
          deployPollTimer = setTimeout(tick, 4000);
          return;
        }
        if (run.status === 'completed') {
          if (run.conclusion === 'success') {
            setDeployBannerSafe('success', ['✅ 部署成功！博客即将更新。 ', makeLink(run.html_url, '查看运行')]);
          } else {
            setDeployBannerSafe('failure', [`❌ 部署失败（${run.conclusion || 'unknown'}）。 `, makeLink(run.html_url, '查看日志')]);
          }
          return;
        }
        const label = run.status === 'queued' ? '排队中' : '构建中';
        setDeployBannerSafe('running', [makeSpinner(), `部署中…（${label}） `, makeLink(run.html_url, '查看运行')]);
        deployPollTimer = setTimeout(tick, 4000);
      } catch (e) {
        if (++attempts > 40) { setDeployBannerSafe('failure', '部署状态查询失败：' + (e.message || e)); return; }
        deployPollTimer = setTimeout(tick, 4000);
      }
    };
    tick();
  }

  // ---------- Frontmatter (CRLF-safe FIX) ----------
  function parseFrontmatter(rawContent) {
    const content = String(rawContent || '').replace(/\r\n/g, '\n');
    const m = content.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
    if (!m) return { frontmatter: {}, body: content };
    const fm = {};
    const lines = m[1].split('\n');
    let currentKey = null;
    for (const line of lines) {
      const kv = line.match(/^(\w+):\s*(.*)$/);
      if (kv) {
        currentKey = kv[1];
        const raw = kv[2].trim();
        const arrMatch = raw.match(/^\[(.*)\]$/);
        if (arrMatch) {
          fm[currentKey] = arrMatch[1]
            .split(',')
            .map((s) => s.trim().replace(/^['"](.*)['"]$/, '$1'))
            .filter(Boolean);
        } else if (raw === 'true' || raw === 'false') {
          fm[currentKey] = raw === 'true';
        } else {
          fm[currentKey] = raw.replace(/^'(.*)'$/, '$1').replace(/^"(.*)"$/, '$1');
        }
      } else if (currentKey && line.trim().startsWith('- ')) {
        const val = line.trim().slice(2).replace(/^'(.*)'$/, '$1').replace(/^"(.*)"$/, '$1');
        if (Array.isArray(fm[currentKey])) fm[currentKey].push(val);
        else fm[currentKey] = [val];
      }
    }
    return { frontmatter: fm, body: m[2].trim() };
  }

  function buildFrontmatter(fm) {
    let yaml = '---\n';
    for (const [k, v] of Object.entries(fm)) {
      if (v === undefined || v === null || v === '') continue;
      if (Array.isArray(v)) {
        if (v.length > 0) yaml += `${k}: [${v.map((i) => `'${String(i).replace(/'/g, "''")}'`).join(', ')}]\n`;
      } else if (k === 'date' || k === 'updated') {
        yaml += `${k}: ${v}\n`;
      } else if (typeof v === 'boolean') {
        yaml += `${k}: ${v}\n`;
      } else {
        yaml += `${k}: '${String(v).replace(/'/g, "''")}'\n`;
      }
    }
    yaml += '---\n';
    return yaml;
  }

  // ---------- Auth & Startup ----------
  async function enterDashboard() {
    $('demo-badge').classList.toggle('hidden', !isDemo);
    $('btn-reset-demo').classList.toggle('hidden', !isDemo);
    $('mode-dot').classList.toggle('demo', isDemo);
    $('header-user').textContent = isDemo ? '本地模拟工作台' : `@${config.owner}/${config.repo}`;
    $('deploy-banner').style.display = 'none';
    showView('dashboard');
    resetLazyCaches();
    await Promise.all([loadPosts(), loadDataFile('site'), loadMoments(), loadDataFile('gallery'), loadDataFile('friends')]);
    renderOverview();
  }

  function enterDemoMode() {
    isDemo = true;
    demoDB = loadDemoDB();
    saveAuthItem('admin_gate', '1', true);
    saveAuthItem('admin_demo', '1', true);
    toast('已进入本地模拟打理模式，可自由体验全部功能', 'info');
    enterDashboard();
  }

  $('btn-gate-demo').addEventListener('click', enterDemoMode);
  $('btn-enter-demo').addEventListener('click', enterDemoMode);

  $('gate-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const status = $('gate-status');
    const pw = $('admin-password').value;
    if (!pw) {
      status.textContent = '请输入密码';
      status.className = 'login-status error';
      return;
    }
    const hash = await sha256Base64(pw);
    if (hash === ADMIN_GATE_HASH) {
      const persist = $('gate-remember') ? $('gate-remember').checked : true;
      saveAuthItem('admin_gate', '1', persist);
      status.className = 'login-status';
      toast('身份验证通过', 'success');
      if (getAuthItem('admin_config') || getAuthItem('admin_demo') === '1') {
        initSavedSession();
      } else {
        showView('login', false);
      }
    } else {
      status.textContent = '密码错误，请重试（或点击下方进入模拟模式）';
      status.className = 'login-status error';
      $('admin-password').value = '';
    }
  });

  $('login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const status = $('login-status');
    status.className = 'login-status';
    config = {
      token: $('token').value.trim(),
      owner: $('owner').value.trim(),
      repo: $('repo').value.trim(),
      branch: $('branch').value.trim() || 'main',
    };
    if (!config.token || !config.owner || !config.repo) {
      status.textContent = '请填写 Token、仓库所有者和仓库名';
      status.className = 'login-status error';
      return;
    }
    const btn = e.target.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.textContent = '连接验证中...';
    try {
      const repoData = await apiGet('');
      if (!repoData.permissions || repoData.permissions.push !== true) {
        throw new Error('该 Token 缺少写入权限（请勾选 repo 或 Contents: Read and Write）');
      }
      const persist = $('login-remember') ? $('login-remember').checked : true;
      isDemo = false;
      sessionStorage.removeItem('admin_demo');
      localStorage.removeItem('admin_demo');
      saveAuthItem('admin_config', JSON.stringify(config), persist);
      toast(`已连接到 ${config.owner}/${config.repo}`, 'success');
      await enterDashboard();
    } catch (err) {
      status.textContent = `连接失败：${err.message}`;
      status.className = 'login-status error';
      toast('GitHub 连接失败', 'error');
    } finally {
      btn.disabled = false;
      btn.innerHTML = '<span class="ms">hub</span> 连接 GitHub 仓库';
    }
  });

  function initSavedSession() {
    if (getAuthItem('admin_demo') === '1') {
      isDemo = true;
      demoDB = loadDemoDB();
      enterDashboard();
      return;
    }
    const saved = getAuthItem('admin_config');
    if (!saved) {
      showView('login', false);
      return;
    }
    try {
      const c = JSON.parse(saved);
      config = c;
      $('token').value = c.token || '';
      $('owner').value = c.owner || 'qiqi1200';
      $('repo').value = c.repo || 'Guancii-One';
      $('branch').value = c.branch || 'main';
      isDemo = false;
      apiGet('')
        .then((repoData) => {
          if (!repoData.permissions || repoData.permissions.push !== true) {
            toast('当前 Token 无写入权限，请重新登录', 'error');
          }
          enterDashboard();
        })
        .catch((err) => {
          // 仅在 Token 明确失效（401）时清除凭证；网络波动时保留已填信息，避免用户反复重新输入
          if (err && err.status === 401) {
            sessionStorage.removeItem('admin_config');
            localStorage.removeItem('admin_config');
            toast('GitHub Token 已失效，请重新填写', 'error');
            showView('login', false);
          } else {
            toast('GitHub 网络波动，已保留登录凭证进入工作台，可稍后点右上角刷新', 'info');
            enterDashboard();
          }
        });
    } catch {
      showView('login', false);
    }
  }

  $('btn-logout').addEventListener('click', () => {
    clearAuthItems();
    isDemo = false;
    config = { token: '', owner: 'qiqi1200', repo: 'Guancii-One', branch: 'main' };
    if (easyMDE) { easyMDE.toTextArea(); easyMDE = null; }
    resetLazyCaches();
    showView('gate', false);
    toast('已退出后台', 'info');
  });

  $('btn-switch-github').addEventListener('click', () => {
    sessionStorage.removeItem('admin_demo');
    localStorage.removeItem('admin_demo');
    isDemo = false;
    showView('login', false);
  });

  $('btn-reset-demo').addEventListener('click', async () => {
    const ok = await showModal('重置模拟数据？', '将恢复为初始演示文章、说说、壁纸、相册和友链。', '确认重置');
    if (!ok) return;
    localStorage.removeItem(DEMO_STORAGE_KEY);
    demoDB = loadDemoDB();
    await enterDashboard();
    toast('本地模拟数据已重置', 'success');
  });

  // ---------- Navigation ----------
  function showSection(name, pushHistory = true) {
    currentSection = name;
    Object.keys(SECTION_TITLES).forEach((s) => {
      const p = $('panel-' + s);
      if (p) p.classList.toggle('active', s === name);
    });
    document.querySelectorAll('#tab-bar .nav-item').forEach((b) => {
      b.classList.toggle('active', b.dataset.section === name);
    });
    $('topbar-title').textContent = SECTION_TITLES[name] || '工作台';
    $('studio-sidebar').classList.remove('open');

    if (pushHistory && !isHandlingPopState && currentViewName === 'dashboard') {
      const targetHash = `#${name}`;
      if (window.location.hash !== targetHash) {
        try {
          window.history.pushState({ view: 'dashboard', section: name }, '', targetHash);
        } catch { /* ignore */ }
      }
    }

    if (name === 'moments') {
      const md = $('moment-date');
      if (md && !md.value) md.value = todayStr();
      if (!momentsLoaded) loadMoments();
    } else if (name === 'gallery' && !dataFiles.gallery.loaded) {
      loadDataFile('gallery');
    } else if (name === 'friends' && !dataFiles.friends.loaded) {
      loadDataFile('friends');
    } else if (name === 'appearance' && !dataFiles.site.loaded) {
      loadDataFile('site');
    } else if (name === 'overview') {
      renderOverview();
    }
  }

  $('tab-bar').addEventListener('click', (e) => {
    const btn = e.target.closest('.nav-item');
    if (btn && btn.dataset.section) showSection(btn.dataset.section);
  });
  $('btn-mobile-menu').addEventListener('click', () => {
    $('studio-sidebar').classList.toggle('open');
  });
  document.addEventListener('click', (e) => {
    const jump = e.target.closest('[data-jump]');
    if (jump) showSection(jump.dataset.jump);
    const quick = e.target.closest('[data-quick]');
    if (quick) {
      const q = quick.dataset.quick;
      if (q === 'new-post') openEditor(null);
      else if (q === 'go-moments') showSection('moments');
      else if (q === 'go-appearance') showSection('appearance');
      else if (q === 'go-gallery') showSection('gallery');
    }
  });

  $('btn-refresh').addEventListener('click', async () => {
    if (currentSection === 'moments') await loadMoments();
    else if (currentSection === 'gallery') await loadDataFile('gallery');
    else if (currentSection === 'friends') await loadDataFile('friends');
    else if (currentSection === 'appearance') await loadDataFile('site');
    else {
      await Promise.all([loadPosts(), loadMoments(), loadDataFile('gallery'), loadDataFile('friends'), loadDataFile('site')]);
      renderOverview();
    }
    toast('数据已刷新', 'info');
  });

  // ---------- Overview ----------
  function renderOverview() {
    const h = new Date().getHours();
    const greet = h < 6 ? '夜深了' : h < 12 ? '早安' : h < 18 ? '下午好' : '晚上好';
    const site = dataFiles.site.json || DEFAULT_SITE;
    $('greeting-title').textContent = `${greet}，${site.author || 'guancii'}`;
    $('sidebar-site-title').textContent = site.title || 'guancii 的小角落';
    if (site.avatar) $('sidebar-avatar').src = site.avatar;

    const total = postsCache.length;
    const pub = postsCache.filter((p) => !p.draft).length;
    const drafts = total - pub;
    const mCount = momentsCache.length;
    const gCount = (dataFiles.gallery.json?.photos || []).length;
    const fCount = Array.isArray(dataFiles.friends.json) ? dataFiles.friends.json.length : 0;

    $('stat-total').textContent = total;
    $('stat-posts-sub').textContent = `已发布 ${pub} · 草稿 ${drafts}`;
    $('stat-moments').textContent = mCount;
    $('stat-gallery').textContent = gCount;
    $('stat-friends').textContent = fCount;

    $('nav-count-posts').textContent = total;
    $('nav-count-moments').textContent = mCount;
    $('nav-count-gallery').textContent = gCount;
    $('nav-count-friends').textContent = fCount;

    // Recent posts
    const wrap = $('overview-recent-posts');
    const recent = postsCache.slice(0, 5);
    if (!recent.length) {
      wrap.innerHTML = '<div style="font-size:.84rem;color:var(--fg-muted);padding:12px 0;">还没有文章，点击右上角「写文章」开始吧</div>';
    } else {
      wrap.innerHTML = recent
        .map(
          (p) => `
        <div class="mini-item" data-open-post="${escAttr(p.slug)}">
          <div style="min-width:0;">
            <div class="mini-item-title">${escHtml(p.title || p.slug)}</div>
            <div class="mini-item-meta">${formatDate(p.date)} · ${(p.tags || []).slice(0, 2).map((t) => '#' + escHtml(t)).join(' ') || '无标签'}</div>
          </div>
          <span class="badge ${p.draft ? 'badge-draft' : 'badge-published'}">${p.draft ? '草稿' : '已发布'}</span>
        </div>`
        )
        .join('');
    }

    // Overview wallpaper preview
    const wp = site.wallpaper || DEFAULT_SITE.wallpaper;
    const stage = $('overview-wp-stage');
    if (stage && wp.desktop) {
      stage.style.backgroundImage = `url("${wp.desktop.replace(/"/g, '\\"')}")`;
    }
    const ov = $('overview-wp-overlay');
    if (ov) ov.style.background = `rgba(236, 246, 241, ${wp.overlayOpacityLight ?? 0.08})`;
  }

  $('overview-recent-posts').addEventListener('click', (e) => {
    const item = e.target.closest('[data-open-post]');
    if (item) openEditor(item.dataset.openPost);
  });

  // ---------- Posts ----------
  async function loadPosts() {
    if (isDemo) {
      postsCache = [...(demoDB.posts || [])].sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
      renderPosts();
      renderOverview();
      return;
    }
    try {
      let items = [];
      try {
        items = await apiGet(`contents/src/content/posts?ref=${config.branch}`);
      } catch (e) {
        if (!/not found|404/i.test(e.message)) throw e;
      }
      const files = Array.isArray(items) ? items.filter((f) => f.name.endsWith('.md') && f.type === 'file') : [];
      const posts = [];
      for (const file of files) {
        try {
          const data = await apiGet(`contents/src/content/posts/${encodeURIComponent(file.name)}?ref=${config.branch}`);
          const { frontmatter, body } = parseFrontmatter(b64ToUtf8(data.content));
          posts.push({
            slug: file.name.replace(/\.md$/, ''),
            sha: data.sha,
            title: frontmatter.title || file.name,
            date: frontmatter.date || '',
            tags: Array.isArray(frontmatter.tags) ? frontmatter.tags : [],
            draft: frontmatter.draft === true || frontmatter.draft === 'true',
            description: frontmatter.description || '',
            cover: frontmatter.cover || '',
            updated: frontmatter.updated || '',
            body,
            frontmatter,
          });
        } catch { /* skip broken */ }
      }
      posts.sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
      postsCache = posts;
      renderPosts();
      renderOverview();
    } catch (err) {
      toast(`加载文章失败：${err.message}`, 'error');
    }
  }

  function renderPosts() {
    const q = ($('search-input').value || '').toLowerCase().trim();
    let list = postsCache.filter((p) => {
      if (postFilter === 'published' && p.draft) return false;
      if (postFilter === 'draft' && !p.draft) return false;
      if (!q) return true;
      return (
        String(p.title || '').toLowerCase().includes(q) ||
        String(p.slug || '').toLowerCase().includes(q) ||
        (p.tags || []).some((t) => String(t).toLowerCase().includes(q))
      );
    });

    const tbody = $('posts-tbody');
    const empty = $('empty-state');
    if (!list.length) {
      tbody.innerHTML = '';
      empty.classList.remove('hidden');
      return;
    }
    empty.classList.add('hidden');
    tbody.innerHTML = list
      .map(
        (p) => `
      <tr data-slug="${escAttr(p.slug)}">
        <td>
          <div class="post-title-link" data-slug="${escAttr(p.slug)}">${escHtml(p.title || p.slug)}</div>
          ${p.description ? `<div class="post-desc-sub">${escHtml(p.description.slice(0, 65))}${p.description.length > 65 ? '…' : ''}</div>` : ''}
        </td>
        <td style="white-space:nowrap;color:var(--fg-soft);font-size:.82rem;">${formatDate(p.date)}</td>
        <td>
          <div class="post-tags">
            ${(p.tags || []).slice(0, 3).map((t) => `<span class="tag-chip">#${escHtml(t)}</span>`).join('')}
            ${(p.tags || []).length > 3 ? `<span class="tag-chip">+${p.tags.length - 3}</span>` : ''}
          </div>
        </td>
        <td><span class="badge ${p.draft ? 'badge-draft' : 'badge-published'}">${p.draft ? '草稿' : '已发布'}</span></td>
        <td>
          <button class="btn btn-soft btn-xs edit-btn" data-slug="${escAttr(p.slug)}">编辑</button>
        </td>
      </tr>`
      )
      .join('');

    if (currentSlug) {
      const row = tbody.querySelector(`tr[data-slug="${CSS.escape(currentSlug)}"]`);
      if (row) {
        row.classList.add('row-highlight');
        setTimeout(() => row.scrollIntoView({ block: 'center', behavior: 'smooth' }), 80);
      }
    }
  }

  $('post-filter-pills').addEventListener('click', (e) => {
    const btn = e.target.closest('.pill-btn');
    if (!btn) return;
    postFilter = btn.dataset.filter;
    document.querySelectorAll('#post-filter-pills .pill-btn').forEach((b) => b.classList.toggle('active', b === btn));
    renderPosts();
  });
  $('search-input').addEventListener('input', renderPosts);
  $('posts-tbody').addEventListener('click', (e) => {
    const t = e.target.closest('.post-title-link, .edit-btn');
    if (t && t.dataset.slug) openEditor(t.dataset.slug);
  });
  $('btn-new-post').addEventListener('click', () => openEditor(null));
  $('btn-quick-new-post').addEventListener('click', () => openEditor(null));

  // ---------- Editor (支持 EasyMDE + CDN 不可用时的原生大编辑框无缝降级) ----------
  function createFallbackEditor(textarea) {
    const docProxy = {
      getCursor: () => {
        const pos = textarea.selectionStart || 0;
        const before = textarea.value.slice(0, pos).split('\n');
        return { line: before.length - 1, ch: before[before.length - 1].length };
      },
      lastLine: () => Math.max(0, textarea.value.split('\n').length - 1),
      getLine: (n) => (textarea.value.split('\n')[n] || ''),
      replaceRange: (text, from) => {
        const lines = textarea.value.split('\n');
        const line = Math.max(0, Math.min(from.line, lines.length - 1));
        const ch = Math.max(0, Math.min(from.ch, lines[line].length));
        let offset = 0;
        for (let i = 0; i < line; i++) offset += lines[i].length + 1;
        offset += ch;
        textarea.value = textarea.value.slice(0, offset) + text + textarea.value.slice(offset);
        const nextPos = offset + text.length;
        textarea.selectionStart = textarea.selectionEnd = nextPos;
      },
      setCursor: () => {},
    };
    textarea.addEventListener('input', () => {
      updateEditorImageCount();
      scheduleLocalDraftSave();
    });
    return {
      isFallback: true,
      value: (v) => {
        if (v === undefined) return textarea.value;
        textarea.value = v;
        return v;
      },
      toTextArea: () => {},
      codemirror: {
        getDoc: () => docProxy,
        getCursor: () => docProxy.getCursor(),
        getSelection: () => textarea.value.slice(textarea.selectionStart || 0, textarea.selectionEnd || 0),
        getLine: (n) => docProxy.getLine(n),
        lineCount: () => textarea.value.split('\n').length,
        getRange: () => '',
        replaceRange: (text, from) => docProxy.replaceRange(text, from),
        focus: () => textarea.focus(),
        refresh: () => {},
      },
    };
  }

  function ensureEasyMDE() {
    if (easyMDE) return easyMDE;
    if (typeof EasyMDE === 'undefined') {
      toast('编辑器增强脚本加载较慢，已自动启用原生写作框（功能完全正常）', 'info');
      easyMDE = createFallbackEditor($('editor-body-text'));
      return easyMDE;
    }
    easyMDE = new EasyMDE({
      element: $('editor-body-text'),
      autofocus: false,
      spellChecker: false,
      autoDownloadFontAwesome: false, // 已通过 cdnjs 加载 FA 4.7，防止 CSP 拦截
      status: [
        'lines',
        'words',
        {
          className: 'estt-readtime',
          defaultValue: (el) => { el.textContent = '约 1 分钟阅读'; },
          onUpdate: (el) => {
            const raw = easyMDE ? easyMDE.value() : '';
            const text = raw.replace(/\s+/g, '');
            const min = Math.max(1, Math.round(text.length / 400));
            el.textContent = `约 ${min} 分钟阅读`;
          },
        },
      ],
      toolbar: [
        'bold', 'italic', 'heading', '|',
        'quote', 'code', 'unordered-list', 'ordered-list', '|',
        {
          name: 'insert-image',
          action: () => openMediaModal(),
          className: 'fa fa-picture-o',
          title: '插入图片（上传 / 外链 / 相册）',
        },
        {
          name: 'edit-caption',
          action: () => openCaptionForSelection(),
          className: 'fa fa-commenting-o',
          title: '编辑光标所在图片的图下说明（figcaption）',
        },
        'link', '|', 'preview', 'side-by-side', 'fullscreen',
      ],
      renderingConfig: { codeSyntaxHighlighting: true },
    });

    easyMDE.codemirror.on('change', () => {
      updateEditorImageCount();
      scheduleLocalDraftSave();
    });

    // 粘贴截图 → 自动上传并弹出独立图注窗
    easyMDE.codemirror.on('paste', (cm, e) => {
      const items = e.clipboardData && e.clipboardData.items;
      if (!items) return;
      const files = [];
      for (const it of items) {
        if (it.kind === 'file' && /^image\//.test(it.type)) {
          const f = it.getAsFile();
          if (f) files.push(new File([f], f.name || `paste-${Date.now()}.png`, { type: f.type }));
        }
      }
      if (files.length) {
        e.preventDefault();
        openMediaModal();
        handleImageFiles(files);
      }
    });

    // 拖拽图片进编辑器
    const wrap = easyMDE.codemirror.getWrapperElement();
    wrap.addEventListener('dragover', (e) => e.preventDefault());
    wrap.addEventListener('drop', (e) => {
      const files = [...(e.dataTransfer ? e.dataTransfer.files : [])].filter((f) => /^image\//.test(f.type));
      if (files.length) {
        e.preventDefault();
        openMediaModal();
        handleImageFiles(files);
      }
    });

    return easyMDE;
  }

  let draftSaveTimer = null;
  let isHydratingEditor = false;
  function draftStorageKey() {
    return DRAFT_PREFIX + (currentSlug || '__new__');
  }
  function scheduleLocalDraftSave() {
    if (isHydratingEditor) return;
    clearTimeout(draftSaveTimer);
    draftSaveTimer = setTimeout(() => {
      if (isHydratingEditor || !views.editor.classList.contains('active') || !easyMDE) return;
      try {
        localStorage.setItem(
          draftStorageKey(),
          JSON.stringify({
            title: $('editor-title').value,
            slug: $('editor-slug').value,
            date: $('editor-date').value,
            tags: $('editor-tags').value,
            desc: $('editor-desc').value,
            cover: $('editor-cover').value,
            draft: $('editor-draft').checked,
            body: easyMDE.value(),
            ts: Date.now(),
          })
        );
        $('local-draft-hint').textContent = `已自动暂存 ${new Date().toLocaleTimeString('zh-CN', { hour12: false })}`;
      } catch { /* ignore */ }
    }, 800);
  }
  function clearLocalDraft() {
    clearTimeout(draftSaveTimer);
    localStorage.removeItem(draftStorageKey());
  }

  async function openEditor(slug) {
    currentSlug = slug;
    mediaDirCache = null;
    clearTimeout(draftSaveTimer);
    isHydratingEditor = true;
    showView('editor');

    $('editor-title').value = '';
    $('editor-slug').value = '';
    delete $('editor-slug').dataset.userEdited;
    $('editor-date').value = todayStr();
    $('editor-tags').value = '';
    $('editor-desc').value = '';
    $('editor-cover').value = '';
    $('editor-draft').checked = false;
    $('delete-confirm').checked = false;
    $('btn-delete').disabled = true;
    $('cover-preview').classList.remove('show');
    $('local-draft-hint').textContent = '已开启本地防丢失自动暂存';

    const mde = ensureEasyMDE();
    mde.value('');

    if (slug) {
      const post = postsCache.find((p) => p.slug === slug);
      if (!post) {
        isHydratingEditor = false;
        toast('未找到该文章', 'error');
        showView('dashboard');
        return;
      }
      const normBody = String(post.body || '').replace(/\r\n/g, '\n');
      $('editor-title').value = post.title || '';
      $('editor-slug').value = post.slug;
      $('editor-slug').dataset.userEdited = 'true';
      $('editor-date').value = post.date ? formatDate(post.date) : todayStr();
      $('editor-tags').value = (post.tags || []).join(', ');
      $('editor-desc').value = post.description || '';
      $('editor-cover').value = post.cover || '';
      $('editor-draft').checked = !!post.draft;
      mde.value(normBody);
      if (post.cover) {
        $('cover-preview').src = post.cover;
        $('cover-preview').classList.add('show');
      }
      $('save-status').textContent = `编辑中：${post.title || slug}`;
      $('delete-section').style.display = 'flex';
      originalFrontmatter = { ...post };
      originalBody = normBody;
    } else {
      $('save-status').textContent = '新建文章';
      $('delete-section').style.display = 'none';
      originalFrontmatter = null;
      originalBody = '';
    }

    // 检查是否有未保存的本地暂存草稿
    const rawDraft = localStorage.getItem(draftStorageKey());
    if (rawDraft) {
      try {
        const d = JSON.parse(rawDraft);
        if (d.body && d.body.replace(/\r\n/g, '\n') !== originalBody) {
          const restore = await showModal('发现本地暂存草稿', '上次编辑有未提交的内容，是否恢复？', '恢复草稿');
          if (restore) {
            $('editor-title').value = d.title || '';
            $('editor-slug').value = d.slug || '';
            $('editor-date').value = d.date || todayStr();
            $('editor-tags').value = d.tags || '';
            $('editor-desc').value = d.desc || '';
            $('editor-cover').value = d.cover || '';
            $('editor-draft').checked = !!d.draft;
            mde.value(d.body || '');
            toast('已恢复本地草稿', 'info');
          } else {
            clearLocalDraft();
          }
        }
      } catch { /* ignore */ }
    }

    isHydratingEditor = false;
    updateSlugPreview();
    updateEditorImageCount();
    setTimeout(() => mde.codemirror.refresh(), 50);
  }

  function generateSlug(title) {
    return String(title || '')
      .toLowerCase()
      .replace(/[^\w\u4e00-\u9fff\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 80) || 'untitled';
  }
  function updateSlugPreview() {
    $('slug-preview').textContent = `/posts/${$('editor-slug').value.trim() || 'untitled'}`;
  }
  $('editor-title').addEventListener('input', () => {
    if (!$('editor-slug').dataset.userEdited) {
      $('editor-slug').value = generateSlug($('editor-title').value);
      updateSlugPreview();
    }
    scheduleLocalDraftSave();
  });
  $('editor-slug').addEventListener('input', () => {
    $('editor-slug').dataset.userEdited = 'true';
    updateSlugPreview();
    scheduleLocalDraftSave();
  });
  $('editor-cover').addEventListener('input', () => {
    const url = $('editor-cover').value.trim();
    const img = $('cover-preview');
    if (url) { img.src = url; img.classList.add('show'); }
    else img.classList.remove('show');
    scheduleLocalDraftSave();
  });
  ['editor-date', 'editor-tags', 'editor-desc', 'editor-draft'].forEach((id) => {
    $(id).addEventListener('input', scheduleLocalDraftSave);
  });

  // 封面直接上传
  $('btn-upload-cover').addEventListener('click', () => $('cover-file-input').click());
  $('cover-file-input').addEventListener('change', async (e) => {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    try {
      toast('封面上传中...', 'info');
      const url = await uploadSingleSmart(file);
      $('editor-cover').value = url;
      $('cover-preview').src = url;
      $('cover-preview').classList.add('show');
      scheduleLocalDraftSave();
      toast('封面已上传并填入', 'success');
    } catch (err) {
      toast('封面上传失败：' + err.message, 'error');
    }
  });

  // 保存文章
  async function savePost() {
    const title = $('editor-title').value.replace(/\s*\r?\n\s*/g, ' ').trim();
    const rawSlug = $('editor-slug').value.trim().replace(/\.md$/i, '').replace(/[\\/\s]+/g, '-').replace(/^-+|-+$/g, '');
    const slug = rawSlug || generateSlug(title);
    const date = $('editor-date').value || todayStr();
    const tags = $('editor-tags').value.trim()
      ? $('editor-tags').value.split(/[,，]/).map((t) => t.trim()).filter(Boolean)
      : [];
    const description = $('editor-desc').value.replace(/\s*\r?\n\s*/g, ' ').trim();
    const cover = $('editor-cover').value.trim() || undefined;
    const draft = $('editor-draft').checked;
    const body = easyMDE ? easyMDE.value().trim() : '';

    if (!title) { toast('请输入文章标题', 'error'); return; }
    if (!body) { toast('文章正文不能为空', 'error'); return; }

    if (isDemo) {
      const idx = demoDB.posts.findIndex((p) => p.slug === (currentSlug || slug));
      const record = { slug, sha: 'demo-' + Date.now(), title, date, tags, draft, description, cover: cover || '', body };
      if (idx >= 0) demoDB.posts[idx] = record;
      else demoDB.posts.unshift(record);
      saveDemoDB();
      clearLocalDraft();
      currentSlug = slug;
      originalBody = body;
      toast('✅ 文章已保存到本地工作台', 'success');
      await loadPosts();
      showView('dashboard');
      showSection('posts');
      trackDeploy(null);
      return;
    }

    const fm = { title, description, date, tags, cover, draft };
    if (currentSlug && originalFrontmatter?.updated) fm.updated = originalFrontmatter.updated;
    if (!fm.cover) delete fm.cover;
    const fileContent = buildFrontmatter(fm) + body + '\n';
    const path = `contents/src/content/posts/${encodeURIComponent(slug)}.md`;
    const message = currentSlug ? `更新文章: ${title}` : `新增文章: ${title}`;

    if (!currentSlug) {
      try {
        const ex = await apiGet(`${path}?ref=${config.branch}`);
        if (ex && ex.name) { toast(`slug「${slug}」已存在，请更换`, 'error'); return; }
      } catch { /* ok */ }
    }

    let sha = null;
    if (currentSlug) {
      const ex = postsCache.find((p) => p.slug === currentSlug);
      if (ex) sha = ex.sha;
      if (currentSlug !== slug) {
        try {
          await apiDelete(`contents/src/content/posts/${encodeURIComponent(currentSlug)}.md`, {
            message: `重命名删除旧文章: ${currentSlug}`,
            sha,
            branch: config.branch,
          });
        } catch (err) {
          toast(`重命名失败：${err.message}`, 'error');
          return;
        }
        sha = null;
      } else {
        try {
          const fresh = await apiGet(`${path}?ref=${config.branch}`);
          sha = fresh.sha;
        } catch { /* ignore */ }
      }
    }

    const btns = [$('btn-save'), $('btn-save-bottom')];
    btns.forEach((b) => { b.disabled = true; b.textContent = '保存中...'; });
    try {
      const payload = { message, content: utf8ToB64(fileContent), branch: config.branch };
      if (sha) payload.sha = sha;
      const res = await apiPut(path, payload);
      clearLocalDraft();
      const prevSlug = currentSlug;
      currentSlug = slug;
      originalBody = body;
      // 立即更新本地文章缓存，避免 GitHub API 边缘缓存导致新文章暂时看不到
      const savedRecord = {
        slug,
        sha: res.content ? res.content.sha : sha,
        title,
        date,
        tags,
        draft,
        description,
        cover: cover || '',
        updated: fm.updated || '',
        body,
        frontmatter: fm,
      };
      postsCache = postsCache.filter((p) => p.slug !== prevSlug && p.slug !== slug);
      postsCache.unshift(savedRecord);
      postsCache.sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
      renderPosts();
      renderOverview();

      toast(`✅ 文章已保存！${draft ? '（草稿）' : ''}`, 'success');
      showView('dashboard');
      showSection('posts');
      trackDeploy(res.commit ? res.commit.sha : null);
    } catch (err) {
      toast(`保存失败：${err.message}`, 'error');
    } finally {
      btns.forEach((b) => { b.disabled = false; b.innerHTML = '<span class="ms">cloud_upload</span> 保存发布'; });
    }
  }

  $('btn-save').addEventListener('click', savePost);
  $('btn-save-bottom').addEventListener('click', savePost);
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
      if (views.editor.classList.contains('active')) {
        e.preventDefault();
        savePost();
      }
    }
  });

  $('delete-confirm').addEventListener('change', () => {
    $('btn-delete').disabled = !$('delete-confirm').checked;
  });
  $('btn-delete').addEventListener('click', async () => {
    if (!currentSlug) return;
    const ok = await showModal('确认删除文章', `确定要永久删除「${$('editor-title').value || currentSlug}」吗？`, '确认删除');
    if (!ok) return;
    if (isDemo) {
      demoDB.posts = demoDB.posts.filter((p) => p.slug !== currentSlug);
      saveDemoDB();
      clearLocalDraft();
      currentSlug = null;
      toast('文章已删除', 'success');
      await loadPosts();
      showView('dashboard');
      return;
    }
    try {
      const path = `contents/src/content/posts/${encodeURIComponent(currentSlug)}.md`;
      const fresh = await apiGet(`${path}?ref=${config.branch}`);
      await apiDelete(path, { message: `删除文章: ${currentSlug}`, sha: fresh.sha, branch: config.branch });
      clearLocalDraft();
      currentSlug = null;
      toast('文章已删除', 'success');
      await loadPosts();
      showView('dashboard');
      trackDeploy(null);
    } catch (err) {
      toast(`删除失败：${err.message}`, 'error');
    }
  });

  function hasUnsavedChanges() {
    if (!easyMDE) return false;
    if (easyMDE.value().replace(/\r\n/g, '\n') !== originalBody) return true;
    if ($('editor-title').value !== (originalFrontmatter?.title || '')) return true;
    if ($('editor-desc').value !== (originalFrontmatter?.description || '')) return true;
    if ($('editor-cover').value !== (originalFrontmatter?.cover || '')) return true;
    if ($('editor-draft').checked !== !!originalFrontmatter?.draft) return true;
    return false;
  }
  $('editor-back').addEventListener('click', async () => {
    if (hasUnsavedChanges()) {
      const leave = await showModal('离开编辑器？', '当前有未提交的修改（已自动暂存本地），确定返回列表吗？', '返回列表');
      if (!leave) return;
    }
    clearTimeout(draftSaveTimer);
    showView('dashboard');
    showSection('posts');
  });

  // ============================================================================
  // 图片上传 + 独立图注编辑 + 文中全部图片管理（核心亮点）
  // ============================================================================
  function loadImgbedConfig() {
    let c = { host: 'https://img.260607.best', key: '' };
    try {
      const saved = JSON.parse(localStorage.getItem(IMGBED_KEY) || '{}');
      c.host = saved.host || 'https://img.260607.best';
      c.key = saved.key || '';
    } catch { /* ignore */ }
    $('imgbed-host').value = c.host;
    $('imgbed-key').value = c.key;
    $('settings-imgbed-host').value = c.host;
    $('settings-imgbed-key').value = c.key;
  }
  function saveImgbedConfig(fromSettings = false) {
    const host = (fromSettings ? $('settings-imgbed-host').value : $('imgbed-host').value).trim() || 'https://img.260607.best';
    const key = fromSettings ? $('settings-imgbed-key').value : $('imgbed-key').value;
    localStorage.setItem(IMGBED_KEY, JSON.stringify({ host, key }));
    $('imgbed-host').value = host;
    $('imgbed-key').value = key;
    $('settings-imgbed-host').value = host;
    $('settings-imgbed-key').value = key;
  }
  ['input', 'change'].forEach((ev) => {
    $('imgbed-host').addEventListener(ev, () => saveImgbedConfig(false));
    $('imgbed-key').addEventListener(ev, () => saveImgbedConfig(false));
  });
  $('btn-save-imgbed').addEventListener('click', () => {
    saveImgbedConfig(true);
    $('imgbed-save-hint').textContent = '已保存到本机浏览器 ✓';
    toast('图床配置已保存', 'success');
  });
  document.querySelectorAll('input[name="img-target"]').forEach((r) => {
    r.addEventListener('change', () => {
      $('imgbed-config').style.display = imageTarget() === 'imgbed' ? 'block' : 'none';
    });
  });
  function imageTarget() {
    const el = document.querySelector('input[name="img-target"]:checked');
    return el ? el.value : 'imgbed';
  }
  loadImgbedConfig();

  function fileToDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error('读取本地图片失败'));
      reader.readAsDataURL(file);
    });
  }

  async function uploadToImgBed(files) {
    const host = ($('imgbed-host').value.trim() || 'https://img.260607.best').replace(/\/+$/, '');
    const key = $('imgbed-key').value.trim();
    if (!key) throw new Error('请先填写图床密钥（或切换到模拟模式免密钥体验）');
    const fd = new FormData();
    files.forEach((f) => fd.append('file', f));
    const resp = await fetch(host + '/api/upload', {
      method: 'POST',
      headers: { 'X-Auth-Token': key },
      body: fd,
    });
    const data = await resp.json().catch(() => ({}));
    if (!resp.ok) throw new Error(data.error || `HTTP ${resp.status}`);
    if (!Array.isArray(data.results)) throw new Error('图床返回格式异常');
    return data.results;
  }

  async function uploadOneImageToRepo(file, customSubdir = null) {
    if (!/^image\//.test(file.type)) throw new Error('仅支持图片文件');
    if (file.size > 4 * 1024 * 1024) throw new Error('超过 4MB（仓库模式限制）');
    const buf = await file.arrayBuffer();
    const bytes = new Uint8Array(buf);
    let bin = '';
    const CHUNK = 0x8000;
    for (let i = 0; i < bytes.length; i += CHUNK) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + CHUNK));
    }
    const dir = customSubdir || mediaDirName();
    const safeName = (file.name || 'img.png').replace(/[^\w.\-]+/g, '-').replace(/^-+|-+$/g, '') || 'img.png';
    const fname = `${Date.now().toString(36)}-${safeName}`;
    await apiPut(`contents/public/images/posts/${dir}/${fname}`, {
      message: `上传图片: ${safeName}`,
      content: btoa(bin),
      branch: config.branch,
    });
    return `${IMG_BASE}/${dir}/${fname}`;
  }

  async function uploadSingleSmart(file, subdir = null) {
    const hasKey = !!$('imgbed-key').value.trim();
    if (isDemo && !hasKey) {
      return await fileToDataUrl(file);
    }
    if (hasKey) {
      const res = await uploadToImgBed([file]);
      if (res[0] && res[0].url) return res[0].url;
      throw new Error(res[0]?.error || '图床上传失败');
    }
    if (!isDemo) {
      return await uploadOneImageToRepo(file, subdir);
    }
    return await fileToDataUrl(file);
  }

  function mediaDirName() {
    if (mediaDirCache) return mediaDirCache;
    const d = ($('editor-date').value || todayStr()).replaceAll('-', '');
    const slug = ($('editor-slug').value.trim() || generateSlug($('editor-title').value) || 'post')
      .replace(/[^\w-]+/g, '')
      .slice(0, 40) || 'post';
    mediaDirCache = `${d}-${slug}`;
    return mediaDirCache;
  }

  function inlineMdToHtml(text) {
    return escHtml(String(text))
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>')
      .replace(/`([^`]+)`/g, '<code>$1</code>');
  }

  function buildFigureHtml(url, alt, caption) {
    const a = escAttr(alt || caption || '图片');
    const c = inlineMdToHtml(String(caption).replace(/\s*\n\s*/g, ' '));
    return `<figure class="post-figure"><img src="${escAttr(url)}" alt="${a}" loading="lazy" /><figcaption>${c}</figcaption></figure>`;
  }

  function altFromName(name) {
    return String(name || '').replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').trim().slice(0, 60);
  }

  let savedEditorCursor = null;

  function insertAtCursor(text) {
    if (!easyMDE) return;
    const cm = easyMDE.codemirror;
    const doc = cm.getDoc();
    const rawPos = savedEditorCursor || doc.getCursor() || { line: doc.lastLine(), ch: (doc.getLine(doc.lastLine()) || '').length };
    savedEditorCursor = null;
    const lastLine = doc.lastLine();
    const line = Math.max(0, Math.min(rawPos.line, lastLine));
    const lineLen = (doc.getLine(line) || '').length;
    const ch = Math.max(0, Math.min(rawPos.ch, lineLen));
    const pos = { line, ch };
    doc.replaceRange(text, pos, pos);
    const parts = text.split('\n');
    const newLine = line + parts.length - 1;
    const newCh = parts.length === 1 ? ch + text.length : parts[parts.length - 1].length;
    doc.setCursor({ line: newLine, ch: newCh });
    cm.focus();
    cm.refresh();
    updateEditorImageCount();
    scheduleLocalDraftSave();
  }

  // ---------- Insert Media Modal ----------
  let mediaPickMode = 'editor'; // 'editor' | 'wp-desktop' | 'wp-mobile'

  function openMediaModal(mode = 'editor', initialTab = 'upload') {
    mediaPickMode = mode;
    if (mode === 'editor' && easyMDE) {
      const cur = easyMDE.codemirror.getDoc().getCursor();
      savedEditorCursor = cur ? { line: cur.line, ch: cur.ch } : null;
    }
    $('upload-progress').innerHTML = '';
    $('media-url').value = '';
    $('media-alt').value = '';
    $('media-caption').value = '';
    $('url-live-preview').classList.add('hidden');
    $('media-modal').classList.add('show');
    switchMediaTab(initialTab);
  }
  function closeMediaModal() {
    $('media-modal').classList.remove('show');
  }
  function switchMediaTab(tab) {
    document.querySelectorAll('[data-mtab]').forEach((b) => b.classList.toggle('active', b.dataset.mtab === tab));
    $('mtab-upload').classList.toggle('hidden', tab !== 'upload');
    $('mtab-url').classList.toggle('hidden', tab !== 'url');
    $('mtab-gallery').classList.toggle('hidden', tab !== 'gallery');
    if (tab === 'gallery') renderGalleryPicker();
  }
  document.querySelectorAll('[data-mtab]').forEach((b) => b.addEventListener('click', () => switchMediaTab(b.dataset.mtab)));
  $('media-close').addEventListener('click', closeMediaModal);
  $('media-modal').addEventListener('click', (e) => { if (e.target === $('media-modal')) closeMediaModal(); });
  $('btn-editor-insert-img').addEventListener('click', () => openMediaModal('editor', 'upload'));
  $('bar-insert-img').addEventListener('click', () => openMediaModal('editor', 'upload'));

  // URL Tab 实时预览图下说明
  function updateUrlLivePreview() {
    const url = $('media-url').value.trim();
    const cap = $('media-caption').value.trim();
    const box = $('url-live-preview');
    if (!url) { box.classList.add('hidden'); return; }
    box.classList.remove('hidden');
    $('url-preview-img').src = url;
    const capEl = $('url-preview-cap');
    if (cap) {
      capEl.style.display = 'block';
      capEl.innerHTML = inlineMdToHtml(cap);
    } else {
      capEl.style.display = 'none';
    }
  }
  $('media-url').addEventListener('input', updateUrlLivePreview);
  $('media-caption').addEventListener('input', updateUrlLivePreview);

  $('btn-insert-url').addEventListener('click', () => {
    const url = $('media-url').value.trim();
    if (!url) { toast('请先输入图片地址 URL', 'error'); return; }
    if (mediaPickMode === 'wp-desktop' || mediaPickMode === 'wp-mobile') {
      const isDesk = mediaPickMode === 'wp-desktop';
      $(isDesk ? 'wp-desktop-url' : 'wp-mobile-url').value = url;
      updateWallpaperLivePreview();
      renderWallpaperPresets();
      closeMediaModal();
      mediaPickMode = 'editor';
      toast(`已设置${isDesk ? '电脑端' : '手机端'}壁纸，记得保存生效`, 'success');
      return;
    }
    const cap = $('media-caption').value.trim();
    const alt = $('media-alt').value.trim() || cap || '图片';
    const snippet = cap ? `\n${buildFigureHtml(url, alt, cap)}\n` : `\n![${alt}](${url})\n`;
    insertAtCursor(snippet);
    closeMediaModal();
    toast(cap ? '已插入带图下说明的图片' : '已插入图片', 'success');
  });

  // Gallery Picker
  function renderGalleryPicker() {
    const wrap = $('media-gallery-picker');
    const photos = dataFiles.gallery.json?.photos || [];
    if (!photos.length) {
      wrap.innerHTML = '<div style="font-size:.82rem;color:var(--fg-muted);padding:16px 0;">相册里还没有照片</div>';
      return;
    }
    wrap.innerHTML = photos
      .map(
        (p, idx) => `
      <div class="picker-item" data-pick-idx="${idx}">
        <img src="${escAttr(p.src)}" alt="${escAttr(p.alt || '')}">
        <span>${escHtml(p.alt || p.location || '未命名照片')}</span>
      </div>`
      )
      .join('');
  }
  $('media-gallery-picker').addEventListener('click', (e) => {
    const item = e.target.closest('[data-pick-idx]');
    if (!item) return;
    const p = (dataFiles.gallery.json?.photos || [])[Number(item.dataset.pickIdx)];
    if (!p) return;
    closeMediaModal();
    if (mediaPickMode === 'wp-desktop') {
      $('wp-desktop-url').value = p.src;
      updateWallpaperLivePreview();
      renderWallpaperPresets();
      toast('已从相册设置电脑端壁纸，记得点击「保存外观与站点配置」', 'success');
      mediaPickMode = 'editor';
      return;
    }
    if (mediaPickMode === 'wp-mobile') {
      $('wp-mobile-url').value = p.src;
      updateWallpaperLivePreview();
      renderWallpaperPresets();
      toast('已从相册设置手机端壁纸，记得点击「保存外观与站点配置」', 'success');
      mediaPickMode = 'editor';
      return;
    }
    const capDefault = [p.alt, p.location].filter(Boolean).join(' · ');
    openCaptionModal([{ url: p.src, alt: p.alt || '', caption: capDefault, mode: 'insert' }]);
  });

  // Upload files in Media Modal
  function progressRow(uid, label, state, note) {
    const wrap = $('upload-progress');
    let row = wrap.querySelector(`[data-name="${CSS.escape(uid)}"]`);
    if (!row) {
      row = document.createElement('div');
      row.className = 'upload-row';
      row.dataset.name = uid;
      wrap.appendChild(row);
    }
    row.textContent = '';
    if (state === 'loading') {
      row.append(makeSpinner(), document.createTextNode(`${label} 上传中…`));
    } else if (state === 'ok') {
      const ok = document.createElement('span');
      ok.className = 'u-ok';
      ok.textContent = `✅ ${label} 上传成功`;
      row.append(ok);
    } else {
      const err = document.createElement('span');
      err.className = 'u-err';
      err.textContent = `❌ ${label}：${note}`;
      row.append(err);
    }
  }

  async function handleImageFiles(fileList) {
    const list = [...fileList].filter((f) => /^image\//.test(f.type));
    if (!list.length) return;
    const rows = list.map((f, i) => {
      const label = f.name || `image-${i + 1}.png`;
      const uid = `${label}#${Date.now()}-${i}`;
      progressRow(uid, label, 'loading');
      return { uid, label, file: f };
    });

    const uploaded = [];
    let touchedRepo = false;
    try {
      const hasKey = !!$('imgbed-key').value.trim();
      if (isDemo && !hasKey) {
        for (const { uid, label, file } of rows) {
          const url = await fileToDataUrl(file);
          uploaded.push({ url, alt: altFromName(label), caption: '', mode: 'insert' });
          progressRow(uid, label, 'ok');
        }
      } else if (imageTarget() === 'imgbed') {
        const results = await uploadToImgBed(list);
        for (let i = 0; i < rows.length; i++) {
          const r = results[i] || {};
          const { uid, label } = rows[i];
          if (r.url) {
            uploaded.push({ url: r.url, alt: altFromName(label), caption: '', mode: 'insert' });
            progressRow(uid, label, 'ok');
          } else {
            progressRow(uid, label, 'err', r.error || '上传失败');
          }
        }
      } else {
        for (const { uid, label, file } of rows) {
          try {
            const url = await uploadOneImageToRepo(file);
            touchedRepo = true;
            const previewUrl = URL.createObjectURL(file);
            uploaded.push({ url, previewUrl, alt: altFromName(label), caption: '', mode: 'insert' });
            progressRow(uid, label, 'ok');
          } catch (err) {
            progressRow(uid, label, 'err', err.message);
          }
        }
      }
      if (uploaded.length) {
        closeMediaModal();
        if (mediaPickMode === 'wp-desktop' || mediaPickMode === 'wp-mobile') {
          const isDesk = mediaPickMode === 'wp-desktop';
          $(isDesk ? 'wp-desktop-url' : 'wp-mobile-url').value = uploaded[0].url;
          updateWallpaperLivePreview();
          renderWallpaperPresets();
          mediaPickMode = 'editor';
          toast(`已上传并应用到${isDesk ? '电脑端' : '手机端'}壁纸`, 'success');
        } else {
          openCaptionModal(uploaded);
        }
      }
    } catch (err) {
      rows.forEach(({ uid, label }) => progressRow(uid, label, 'err', err.message));
    }
    if (touchedRepo) trackDeploy(null);
  }

  $('drop-zone').addEventListener('click', () => $('img-file-input').click());
  $('img-file-input').addEventListener('change', (e) => {
    handleImageFiles(e.target.files);
    e.target.value = '';
  });
  ['dragover', 'dragenter'].forEach((ev) => {
    $('drop-zone').addEventListener(ev, (e) => { e.preventDefault(); $('drop-zone').classList.add('dragover'); });
  });
  ['dragleave', 'drop'].forEach((ev) => {
    $('drop-zone').addEventListener(ev, (e) => { e.preventDefault(); $('drop-zone').classList.remove('dragover'); });
  });
  $('drop-zone').addEventListener('drop', (e) => {
    handleImageFiles(e.dataTransfer ? e.dataTransfer.files : []);
  });

  // ---------- Independent Caption Modal (彻底修复不可见 & 脏占位符问题) ----------
  let captionItems = []; // [{ url, alt, caption, mode: 'insert'|'replace', from?, to? }]

  function openCaptionModal(items) {
    captionItems = items;
    const wrap = $('cap-list');
    wrap.innerHTML = items
      .map(
        (it, i) => `
      <div class="cap-item" data-idx="${i}">
        <img class="cap-thumb" src="${escAttr(it.previewUrl || it.url)}" alt="">
        <div class="cap-fields">
          <input class="input cap-text" value="${escAttr(it.caption || '')}" placeholder="图下说明（显示在图片正下方，支持 **加粗** / \`代码\`）">
          <input class="input cap-alt" value="${escAttr(it.alt || '')}" placeholder="无障碍描述 alt（可选，留空自动复用图注）" style="font-size:.82rem;">
        </div>
      </div>`
      )
      .join('');
    $('cap-count').textContent = `${items.length} 张`;
    $('caption-modal').classList.add('show');
    const first = wrap.querySelector('.cap-text');
    if (first) setTimeout(() => first.focus(), 60);
  }

  function closeCaptionModal() {
    captionItems.forEach((it) => {
      if (it.previewUrl && it.previewUrl.startsWith('blob:')) {
        try { URL.revokeObjectURL(it.previewUrl); } catch { /* ignore */ }
      }
    });
    $('caption-modal').classList.remove('show');
    $('cap-list').innerHTML = '';
    captionItems = [];
  }

  function commitCaptionModal(useCaptions) {
    if (!easyMDE || !captionItems.length) { closeCaptionModal(); return; }
    const cm = easyMDE.codemirror;
    const rows = [...$('cap-list').querySelectorAll('.cap-item')];
    const snippets = [];

    captionItems.forEach((it, i) => {
      const row = rows[i];
      const cap = useCaptions && row ? row.querySelector('.cap-text').value.trim() : '';
      const alt = (row ? row.querySelector('.cap-alt').value.trim() : it.alt) || cap || '图片';
      const out = cap ? buildFigureHtml(it.url, alt, cap) : `![${alt}](${it.url})`;

      if (it.mode === 'replace' && it.from && it.to) {
        cm.replaceRange(out, it.from, it.to);
      } else {
        snippets.push(out);
      }
    });

    if (snippets.length) {
      insertAtCursor(`\n${snippets.join('\n\n')}\n`);
    }
    toast(useCaptions ? '已写入图片与图下说明' : '已按普通图片语法插入', 'success');
    closeCaptionModal();
  }

  // 仅绑定一次 keydown（并跳过中文输入法选词阶段的 Enter）
  $('cap-list').addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' || e.isComposing || e.keyCode === 229) return;
    e.preventDefault();
    const all = [...$('cap-list').querySelectorAll('.cap-text')];
    const idx = all.indexOf(e.target);
    if (idx >= 0 && all[idx + 1]) {
      all[idx + 1].focus();
    } else {
      commitCaptionModal(true);
    }
  });
  $('cap-apply').addEventListener('click', () => commitCaptionModal(true));
  $('cap-skip').addEventListener('click', () => commitCaptionModal(false));
  $('cap-close').addEventListener('click', closeCaptionModal);
  $('caption-modal').addEventListener('click', (e) => { if (e.target === $('caption-modal')) closeCaptionModal(); });

  // 编辑光标所在图片行的图注
  const MD_IMG_RE = /^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)$/;
  const FIGURE_RE = /^<figure\b[^>]*>\s*<img\b([^>]*)\/?>(?:\s*<figcaption>([\s\S]*?)<\/figcaption>)?\s*<\/figure>$/i;

  function parseFigureHtml(text) {
    const m = String(text || '').trim().match(FIGURE_RE);
    if (!m) return null;
    const attrs = m[1] || '';
    const srcM = attrs.match(/\bsrc=["']([^"']+)["']/i);
    const altM = attrs.match(/\balt=["']([^"']*)["']/i);
    if (!srcM) return null;
    let caption = (m[2] || '').trim();
    if (caption) {
      caption = caption
        .replace(/<strong>([\s\S]*?)<\/strong>/gi, '**$1**')
        .replace(/<em>([\s\S]*?)<\/em>/gi, '*$1*')
        .replace(/<code>([\s\S]*?)<\/code>/gi, '`$1`')
        .replace(/<[^>]+>/g, '')
        .trim();
    }
    return { url: srcM[1], alt: altM ? altM[1] : '', caption };
  }

  function openCaptionForSelection() {
    if (!easyMDE) return;
    const cm = easyMDE.codemirror;
    let from = cm.getCursor('from');
    let to = cm.getCursor('to');
    let text = cm.getSelection().trim();

    if (!text) {
      const line = cm.getLine(from.line) || '';
      // 检查是否处于多行 figure 块内
      let start = -1, end = -1;
      for (let i = from.line; i >= 0; i--) {
        const l = cm.getLine(i) || '';
        if (/<\/figure>/i.test(l) && i < from.line) break;
        if (/<figure\b/i.test(l)) { start = i; break; }
      }
      if (start >= 0) {
        for (let i = start; i < cm.lineCount(); i++) {
          if (/<\/figure>/i.test(cm.getLine(i) || '')) { end = i; break; }
        }
      }
      if (start >= 0 && end >= from.line) {
        from = { line: start, ch: 0 };
        to = { line: end, ch: (cm.getLine(end) || '').length };
        text = cm.getRange(from, to).trim();
      } else {
        from = { line: from.line, ch: 0 };
        to = { line: from.line, ch: line.length };
        text = line.trim();
      }
    }

    const fig = parseFigureHtml(text);
    if (fig) {
      openCaptionModal([{ ...fig, mode: 'replace', from, to }]);
      return;
    }
    const m = text.match(MD_IMG_RE);
    if (m) {
      openCaptionModal([{ url: m[2], alt: m[1], caption: '', mode: 'replace', from, to }]);
      return;
    }
    toast('请先把光标放到图片所在行，或点击「管理文中所有图片」统一编辑', 'info');
  }
  $('bar-edit-caption').addEventListener('click', openCaptionForSelection);

  // ---------- 文中全部图片扫描与批量图注管理 ----------
  const ALL_IMG_REGEX = /<figure\b[^>]*>\s*<img\b[^>]*\/?>(?:\s*<figcaption>[\s\S]*?<\/figcaption>)?\s*<\/figure>|!\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/gi;

  function scanEditorImages() {
    if (!easyMDE) return [];
    const md = easyMDE.value();
    const list = [];
    let match;
    ALL_IMG_REGEX.lastIndex = 0;
    while ((match = ALL_IMG_REGEX.exec(md)) !== null) {
      const raw = match[0];
      const fig = parseFigureHtml(raw);
      if (fig) {
        list.push({ raw, index: match.index, length: raw.length, ...fig });
      } else {
        list.push({ raw, index: match.index, length: raw.length, url: match[2], alt: match[1] || '', caption: '' });
      }
    }
    return list;
  }

  function updateEditorImageCount() {
    const el = $('editor-img-count');
    if (el) el.textContent = scanEditorImages().length;
  }

  let scannedImages = [];
  function openPostImagesModal() {
    scannedImages = scanEditorImages();
    const wrap = $('post-images-list');
    if (!scannedImages.length) {
      wrap.innerHTML = '<div class="empty-state" style="padding:30px 10px;"><div class="ms">image_not_supported</div><p>当前文章正文里还没有图片，点击「插入图片」添加吧</p></div>';
    } else {
      wrap.innerHTML = scannedImages
        .map(
          (img, i) => `
        <div class="cap-item" data-scan-idx="${i}">
          <img class="cap-thumb" src="${escAttr(img.url)}" alt="">
          <div class="cap-fields">
            <div style="font-size:.74rem;color:var(--fg-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">第 ${i + 1} 张 · ${escHtml(img.url.slice(0, 64))}</div>
            <input class="input scan-cap" value="${escAttr(img.caption)}" placeholder="图下说明（留空则输出普通 Markdown 图片）">
            <input class="input scan-alt" value="${escAttr(img.alt)}" placeholder="无障碍描述 alt" style="font-size:.82rem;">
          </div>
        </div>`
        )
        .join('');
    }
    $('post-images-modal').classList.add('show');
  }

  function closePostImagesModal() {
    $('post-images-modal').classList.remove('show');
  }
  $('btn-editor-manage-imgs').addEventListener('click', openPostImagesModal);
  $('bar-all-images').addEventListener('click', openPostImagesModal);
  $('post-images-close').addEventListener('click', closePostImagesModal);
  $('post-images-cancel').addEventListener('click', closePostImagesModal);
  $('post-images-modal').addEventListener('click', (e) => { if (e.target === $('post-images-modal')) closePostImagesModal(); });

  $('post-images-save').addEventListener('click', () => {
    if (!easyMDE || !scannedImages.length) { closePostImagesModal(); return; }
    let md = easyMDE.value();
    const rows = [...$('post-images-list').querySelectorAll('[data-scan-idx]')];
    // 从后往前替换，避免索引偏移
    for (let i = scannedImages.length - 1; i >= 0; i--) {
      const img = scannedImages[i];
      const row = rows[i];
      if (!row) continue;
      const cap = row.querySelector('.scan-cap').value.trim();
      const alt = row.querySelector('.scan-alt').value.trim() || cap || '图片';
      const replacement = cap ? buildFigureHtml(img.url, alt, cap) : `![${alt}](${img.url})`;
      md = md.slice(0, img.index) + replacement + md.slice(img.index + img.length);
    }
    easyMDE.value(md);
    updateEditorImageCount();
    closePostImagesModal();
    toast(`已更新文中 ${scannedImages.length} 张图片的图注`, 'success');
  });

  // ============================================================================
  // 说说时间轴（支持发布、在线编辑、删除）
  // ============================================================================
  async function loadMoments() {
    if (isDemo) {
      momentsCache = [...(demoDB.moments || [])].sort((a, b) => String(b.date).localeCompare(String(a.date)));
      momentsLoaded = true;
      renderMoments();
      renderOverview();
      return;
    }
    try {
      let items = [];
      try {
        items = await apiGet(`contents/src/content/moments?ref=${config.branch}`);
      } catch (e) {
        if (!/not found|404/i.test(e.message)) throw e;
      }
      const files = Array.isArray(items) ? items.filter((f) => f.name.endsWith('.md') && f.type === 'file') : [];
      const list = [];
      for (const file of files) {
        try {
          const data = await apiGet(`contents/src/content/moments/${encodeURIComponent(file.name)}?ref=${config.branch}`);
          const { frontmatter, body } = parseFrontmatter(b64ToUtf8(data.content));
          list.push({
            file: file.name,
            sha: data.sha,
            date: formatDate(frontmatter.date || file.name.replace(/\.md$/, '')),
            text: body,
          });
        } catch { /* skip */ }
      }
      list.sort((a, b) => String(b.date).localeCompare(String(a.date)));
      momentsCache = list;
      momentsLoaded = true;
      renderMoments();
      renderOverview();
    } catch (err) {
      toast(`加载说说失败：${err.message}`, 'error');
    }
  }

  function renderMoments() {
    const wrap = $('moments-list');
    const empty = $('moments-empty');
    if (!momentsCache.length) {
      wrap.innerHTML = '';
      empty.classList.remove('hidden');
      return;
    }
    empty.classList.add('hidden');
    wrap.innerHTML = momentsCache
      .map(
        (m) => `
      <div class="moment-card" data-file="${escAttr(m.file)}">
        <div class="moment-date">${escHtml(m.date)}</div>
        <div class="moment-body">${escHtml(m.text)}</div>
        <div class="moment-actions">
          <button class="btn btn-ghost btn-xs m-edit" title="编辑这条说说">编辑</button>
          <button class="btn btn-danger-soft btn-xs m-del" title="删除这条说说">删除</button>
        </div>
      </div>`
      )
      .join('');
  }

  function resetMomentComposer() {
    editingMomentFile = null;
    $('moment-composer-title').textContent = '发一条新说说';
    $('moment-cancel-edit').classList.add('hidden');
    $('moment-text').value = '';
    $('moment-date').value = todayStr();
    $('moment-publish').innerHTML = '<span class="ms">send</span> 发布说说';
  }
  $('moment-cancel-edit').addEventListener('click', resetMomentComposer);

  $('moments-list').addEventListener('click', async (e) => {
    const card = e.target.closest('.moment-card');
    if (!card) return;
    const file = card.dataset.file;

    if (e.target.closest('.m-edit')) {
      const m = momentsCache.find((x) => x.file === file);
      if (!m) return;
      editingMomentFile = m.file;
      $('moment-composer-title').textContent = `编辑说说：${m.file}`;
      $('moment-cancel-edit').classList.remove('hidden');
      $('moment-text').value = m.text;
      $('moment-date').value = m.date;
      $('moment-publish').innerHTML = '<span class="ms">save</span> 保存修改';
      $('moment-text').focus();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (e.target.closest('.m-del')) {
      const ok = await showModal('删除说说', '确定要删除这条说说吗？', '确认删除');
      if (!ok) return;
      if (isDemo) {
        demoDB.moments = demoDB.moments.filter((x) => x.file !== file);
        saveDemoDB();
        toast('说说已删除', 'success');
        await loadMoments();
        return;
      }
      try {
        const fresh = await apiGet(`contents/src/content/moments/${encodeURIComponent(file)}?ref=${config.branch}`);
        await apiDelete(`contents/src/content/moments/${encodeURIComponent(file)}`, {
          message: `删除说说: ${file}`,
          sha: fresh.sha,
          branch: config.branch,
        });
        toast('说说已删除', 'success');
        await loadMoments();
        trackDeploy(null);
      } catch (err) {
        toast(`删除失败：${err.message}`, 'error');
      }
    }
  });

  $('moment-publish').addEventListener('click', async () => {
    const text = $('moment-text').value.trim();
    if (!text) { toast('写点内容再发布吧', 'error'); return; }
    const dateInput = $('moment-date').value || todayStr();

    if (isDemo) {
      if (editingMomentFile) {
        const m = demoDB.moments.find((x) => x.file === editingMomentFile);
        if (m) { m.date = dateInput; m.text = text; }
      } else {
        let name = `${dateInput}.md`;
        let n = 2;
        while (demoDB.moments.some((m) => m.file === name)) name = `${dateInput}-${n++}.md`;
        demoDB.moments.unshift({ file: name, sha: 'demo-m-' + Date.now(), date: dateInput, text });
      }
      saveDemoDB();
      resetMomentComposer();
      toast('✨ 说说已保存', 'success');
      await loadMoments();
      return;
    }

    const btn = $('moment-publish');
    btn.disabled = true;
    try {
      let name = editingMomentFile;
      let sha = null;
      if (name) {
        const fresh = await apiGet(`contents/src/content/moments/${encodeURIComponent(name)}?ref=${config.branch}`);
        sha = fresh.sha;
      } else {
        const existsRemote = async (f) => {
          try { await apiGet(`contents/src/content/moments/${encodeURIComponent(f)}?ref=${config.branch}`); return true; }
          catch { return false; }
        };
        name = `${dateInput}.md`;
        let n = 2;
        while (momentsCache.some((m) => m.file === name) || await existsRemote(name)) {
          name = `${dateInput}-${n++}.md`;
        }
      }
      const content = buildFrontmatter({ date: dateInput }) + text + '\n';
      const payload = {
        message: editingMomentFile ? `更新说说: ${name}` : `新增说说: ${dateInput}`,
        content: utf8ToB64(content),
        branch: config.branch,
      };
      if (sha) payload.sha = sha;
      const res = await apiPut(`contents/src/content/moments/${encodeURIComponent(name)}`, payload);
      resetMomentComposer();
      toast('✨ 说说已发布', 'success');
      await loadMoments();
      trackDeploy(res.commit ? res.commit.sha : null);
    } catch (err) {
      toast(`发布失败：${err.message}`, 'error');
    } finally {
      btn.disabled = false;
    }
  });

  // ============================================================================
  // 壁纸与外观工坊 + 站点档案 (src/site.json)
  // ============================================================================
  function ensureSiteShape() {
    if (!dataFiles.site.json || typeof dataFiles.site.json !== 'object') {
      dataFiles.site.json = JSON.parse(JSON.stringify(DEFAULT_SITE));
    }
    const s = dataFiles.site.json;
    if (!s.wallpaper) s.wallpaper = JSON.parse(JSON.stringify(DEFAULT_SITE.wallpaper));
    if (!Array.isArray(s.wallpaper.presets)) s.wallpaper.presets = JSON.parse(JSON.stringify(DEFAULT_SITE.wallpaper.presets));
  }

  function renderAppearancePanel() {
    ensureSiteShape();
    const s = dataFiles.site.json;
    const wp = s.wallpaper;

    $('wp-desktop-url').value = wp.desktop || '';
    $('wp-mobile-url').value = wp.mobile || '';
    $('wp-ov-light').value = wp.overlayOpacityLight ?? 0.08;
    $('wp-ov-dark').value = wp.overlayOpacityDark ?? 0.28;
    $('wp-veil-light').value = wp.veilOpacityLight ?? 0.85;
    $('wp-veil-dark').value = wp.veilOpacityDark ?? 0.66;

    $('site-title').value = s.title || '';
    $('site-short-title').value = s.shortTitle || '';
    $('site-desc').value = s.description || '';
    $('site-author').value = s.author || '';
    $('site-avatar').value = s.avatar || '';

    updateWallpaperLivePreview();
    renderWallpaperPresets();
  }

  function checkWallpaperDirty() {
    const badge = $('wp-dirty-badge');
    if (!badge || !dataFiles.site.json) return;
    const orig = dataFiles.site.json.wallpaper || DEFAULT_SITE.wallpaper;
    const dirty =
      $('wp-desktop-url').value.trim() !== (orig.desktop || '') ||
      $('wp-mobile-url').value.trim() !== (orig.mobile || '') ||
      Math.abs(parseFloat($('wp-ov-light').value) - (orig.overlayOpacityLight ?? 0.08)) > 0.001 ||
      Math.abs(parseFloat($('wp-ov-dark').value) - (orig.overlayOpacityDark ?? 0.28)) > 0.001 ||
      Math.abs(parseFloat($('wp-veil-light').value) - (orig.veilOpacityLight ?? 0.85)) > 0.001 ||
      Math.abs(parseFloat($('wp-veil-dark').value) - (orig.veilOpacityDark ?? 0.66)) > 0.001;
    badge.classList.toggle('hidden', !dirty);
  }

  function updateWallpaperLivePreview() {
    const desk = $('wp-desktop-url').value.trim();
    const mob = $('wp-mobile-url').value.trim() || desk;
    const ovL = parseFloat($('wp-ov-light').value);
    const ovD = parseFloat($('wp-ov-dark').value);
    const vL = parseFloat($('wp-veil-light').value);
    const vD = parseFloat($('wp-veil-dark').value);

    $('val-ov-light').textContent = ovL.toFixed(2);
    $('val-ov-dark').textContent = ovD.toFixed(2);
    $('val-veil-light').textContent = vL.toFixed(2);
    $('val-veil-dark').textContent = vD.toFixed(2);

    $('wp-desktop-stage').style.backgroundImage = desk ? `url("${desk.replace(/"/g, '\\"')}")` : '';
    $('wp-mobile-stage').style.backgroundImage = mob ? `url("${mob.replace(/"/g, '\\"')}")` : '';

    const wrap = $('wp-preview-wrap');
    wrap.classList.toggle('wp-preview-dark', wpPreviewDark);
    const overlayBg = wpPreviewDark ? `rgba(17, 19, 28, ${ovD})` : `rgba(236, 246, 241, ${ovL})`;
    $('wp-desktop-overlay').style.background = overlayBg;
    $('wp-mobile-overlay').style.background = overlayBg;

    $('mock-site-title').textContent = $('site-title').value.trim() || 'guancii 的小角落';
    $('mock-author').textContent = $('site-author').value.trim() || 'guancii';
    $('mock-desc').textContent = $('site-desc').value.trim() || '一个大学生的个人博客';
    checkWallpaperDirty();
  }

  ['wp-desktop-url', 'wp-mobile-url', 'wp-ov-light', 'wp-ov-dark', 'wp-veil-light', 'wp-veil-dark', 'site-title', 'site-author', 'site-desc'].forEach((id) => {
    $(id).addEventListener('input', updateWallpaperLivePreview);
  });

  $('btn-wp-preview-mode').addEventListener('click', () => {
    wpPreviewDark = !wpPreviewDark;
    $('btn-wp-preview-mode').innerHTML = `<span class="ms">contrast</span> 预览：${wpPreviewDark ? '深色模式' : '浅色模式'}`;
    updateWallpaperLivePreview();
  });

  function renderWallpaperPresets() {
    ensureSiteShape();
    const presets = dataFiles.site.json.wallpaper.presets || [];
    const curDesk = $('wp-desktop-url').value.trim();
    const curMob = $('wp-mobile-url').value.trim();
    const grid = $('wp-presets-grid');
    if (!presets.length) {
      grid.innerHTML = '<div style="font-size:.82rem;color:var(--fg-muted);">暂无壁纸预设</div>';
      return;
    }
    grid.innerHTML = presets
      .map(
        (p, idx) => `
      <div class="preset-card ${p.desktop === curDesk && (p.mobile || p.desktop) === curMob ? 'active' : ''}" data-preset-idx="${idx}">
        <div style="display:grid;grid-template-columns:1fr 54px;gap:2px;background:var(--border);">
          <img class="preset-thumb" src="${escAttr(p.desktop)}" alt="${escAttr(p.name)} 电脑">
          <img class="preset-thumb" src="${escAttr(p.mobile || p.desktop)}" alt="${escAttr(p.name)} 手机" style="object-position:center top;">
        </div>
        <div class="preset-foot" style="flex-direction:column;align-items:stretch;gap:6px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
            <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escHtml(p.name)}</span>
            <button class="btn btn-danger-soft btn-xs preset-del" data-del-idx="${idx}" title="移除预设">×</button>
          </div>
          <div style="display:flex;gap:4px;">
            <button class="btn btn-ghost btn-xs preset-apply-desk" data-idx="${idx}" type="button" style="flex:1;padding:3px 6px;">换电脑</button>
            <button class="btn btn-ghost btn-xs preset-apply-mob" data-idx="${idx}" type="button" style="flex:1;padding:3px 6px;">换手机</button>
            <button class="btn btn-soft btn-xs preset-apply-both" data-idx="${idx}" type="button" style="flex:1;padding:3px 6px;">双端</button>
          </div>
        </div>
      </div>`
      )
      .join('');
  }

  $('wp-presets-grid').addEventListener('click', (e) => {
    const del = e.target.closest('.preset-del');
    if (del) {
      e.stopPropagation();
      const idx = Number(del.dataset.delIdx);
      dataFiles.site.json.wallpaper.presets.splice(idx, 1);
      renderWallpaperPresets();
      toast('已移除预设（记得点保存生效）', 'info');
      return;
    }
    // 仅响应明确的「换电脑 / 换手机 / 双端」按钮，防止滑动页面误触整张卡片
    const deskBtn = e.target.closest('.preset-apply-desk');
    const mobBtn = e.target.closest('.preset-apply-mob');
    const bothBtn = e.target.closest('.preset-apply-both');
    if (!deskBtn && !mobBtn && !bothBtn) return;
    const card = e.target.closest('.preset-card');
    if (!card) return;
    const p = dataFiles.site.json.wallpaper.presets[Number(card.dataset.presetIdx)];
    if (!p) return;
    if (deskBtn) {
      $('wp-desktop-url').value = p.desktop || '';
      toast(`已将「${p.name}」填入电脑端壁纸，点「保存壁纸到博客」生效`, 'success');
    } else if (mobBtn) {
      $('wp-mobile-url').value = p.mobile || p.desktop || '';
      toast(`已将「${p.name}」填入手机端壁纸，点「保存壁纸到博客」生效`, 'success');
    } else {
      $('wp-desktop-url').value = p.desktop || '';
      $('wp-mobile-url').value = p.mobile || p.desktop || '';
      toast(`已将「${p.name}」填入双端壁纸，点「保存壁纸到博客」生效`, 'success');
    }
    updateWallpaperLivePreview();
    renderWallpaperPresets();
  });

  $('btn-add-preset').addEventListener('click', () => {
    ensureSiteShape();
    const name = $('new-preset-name').value.trim() || `壁纸预设 ${dataFiles.site.json.wallpaper.presets.length + 1}`;
    const desktop = $('wp-desktop-url').value.trim();
    const mobile = $('wp-mobile-url').value.trim() || desktop;
    if (!desktop) { toast('请先填入桌面壁纸 URL', 'error'); return; }
    dataFiles.site.json.wallpaper.presets.unshift({ name, desktop, mobile });
    $('new-preset-name').value = '';
    renderWallpaperPresets();
    toast(`已收藏预设「${name}」`, 'success');
  });

  // 上传壁纸 / 从相册选壁纸 / 头像
  $('btn-upload-wp-desktop').addEventListener('click', () => { wpUploadTarget = 'desktop'; $('wp-file-input').click(); });
  $('btn-upload-wp-mobile').addEventListener('click', () => { wpUploadTarget = 'mobile'; $('wp-file-input').click(); });
  $('btn-pick-wp-desktop').addEventListener('click', () => openMediaModal('wp-desktop', 'gallery'));
  $('btn-pick-wp-mobile').addEventListener('click', () => openMediaModal('wp-mobile', 'gallery'));
  $('btn-upload-avatar').addEventListener('click', () => { wpUploadTarget = 'avatar'; $('wp-file-input').click(); });

  $('wp-file-input').addEventListener('change', async (e) => {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    try {
      toast('图片上传中...', 'info');
      const url = await uploadSingleSmart(file, 'wallpapers');
      if (wpUploadTarget === 'desktop') $('wp-desktop-url').value = url;
      else if (wpUploadTarget === 'mobile') $('wp-mobile-url').value = url;
      else $('site-avatar').value = url;
      updateWallpaperLivePreview();
      toast('上传成功，已实时预览！记得点击「保存外观与站点配置」', 'success');
    } catch (err) {
      toast('上传失败：' + err.message, 'error');
    }
  });

  function collectSiteJson() {
    ensureSiteShape();
    const s = JSON.parse(JSON.stringify(dataFiles.site.json));
    s.title = $('site-title').value.trim() || s.title;
    s.shortTitle = $('site-short-title').value.trim() || s.shortTitle;
    s.description = $('site-desc').value.trim();
    s.author = $('site-author').value.trim() || s.author;
    s.avatar = $('site-avatar').value.trim() || s.avatar;
    s.wallpaper = {
      desktop: $('wp-desktop-url').value.trim() || DEFAULT_SITE.wallpaper.desktop,
      mobile: $('wp-mobile-url').value.trim() || DEFAULT_SITE.wallpaper.mobile,
      overlayOpacityLight: parseFloat($('wp-ov-light').value),
      overlayOpacityDark: parseFloat($('wp-ov-dark').value),
      veilOpacityLight: parseFloat($('wp-veil-light').value),
      veilOpacityDark: parseFloat($('wp-veil-dark').value),
      presets: dataFiles.site.json.wallpaper.presets || [],
    };
    return { json: s, skipped: 0 };
  }

  $('btn-save-site').addEventListener('click', () => saveDataFile('site'));
  $('btn-save-site-bottom').addEventListener('click', () => saveDataFile('site'));
  $('btn-restore-wp').addEventListener('click', () => {
    renderAppearancePanel();
    toast('已恢复为当前博客原有壁纸与遮罩参数', 'info');
  });

  // ============================================================================
  // 相册 & 友链数据管理
  // ============================================================================
  function ensureGalleryShape() {
    const d = dataFiles.gallery;
    if (!d.json || typeof d.json !== 'object' || Array.isArray(d.json)) d.json = {};
    if (!Array.isArray(d.json.photos)) d.json.photos = [];
  }

  async function loadDataFile(kind) {
    const d = dataFiles[kind];
    if (isDemo) {
      d.json = JSON.parse(JSON.stringify(demoDB[kind]));
      d.loaded = true;
      if (kind === 'gallery') renderGalleryRows();
      else if (kind === 'friends') renderFriendRows();
      else if (kind === 'site') renderAppearancePanel();
      renderOverview();
      return;
    }
    try {
      const data = await apiGet(`${d.path}?ref=${config.branch}`);
      d.sha = data.sha;
      d.json = JSON.parse(b64ToUtf8(data.content));
      d.loaded = true;
      if (kind === 'gallery') renderGalleryRows();
      else if (kind === 'friends') renderFriendRows();
      else if (kind === 'site') renderAppearancePanel();
      renderOverview();
    } catch (e) {
      if (/not found|404/i.test(String(e.message || ''))) {
        d.json = kind === 'site' ? JSON.parse(JSON.stringify(DEFAULT_SITE)) : kind === 'gallery' ? { photos: [] } : [];
        d.loaded = true;
        if (kind === 'gallery') renderGalleryRows();
        else if (kind === 'friends') renderFriendRows();
        else if (kind === 'site') renderAppearancePanel();
      } else {
        const st = $(kind + '-status');
        if (st) st.textContent = '加载失败：' + e.message;
      }
    }
  }

  function galleryRowTemplate(p = {}) {
    const dims = p.w && p.h ? `${p.w}×${p.h}` : '';
    return `
      <div class="data-row g-row" ${p.w && p.h ? `data-w="${p.w}" data-h="${p.h}"` : ''}>
        <img class="g-thumb" src="${escAttr(p.src || '')}" alt="" onerror="this.style.opacity=.25">
        <div class="row-fields">
          <input class="input g-src" value="${escAttr(p.src || '')}" placeholder="图片链接 https://...">
          <div class="form-grid-2">
            <input class="input g-alt" value="${escAttr(p.alt || '')}" placeholder="照片说明">
            <input class="input g-loc" value="${escAttr(p.location || '')}" placeholder="拍摄地点（可选）">
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;">
            <span class="g-dims" style="font-size:.73rem;color:var(--fg-muted);">${dims ? escHtml(dims) : '保存时自动探测尺寸'}</span>
            <div style="display:flex;gap:5px;flex-wrap:wrap;">
              <button class="btn btn-ghost btn-xs g-set-desk" type="button">设为桌面壁纸</button>
              <button class="btn btn-ghost btn-xs g-set-mob" type="button">设为手机壁纸</button>
            </div>
          </div>
        </div>
        <div class="row-actions-col">
          <button class="btn btn-soft btn-xs g-up" type="button">传图</button>
          <button class="btn btn-danger-soft btn-xs g-del" type="button">删除</button>
        </div>
      </div>`;
  }

  function renderGalleryRows() {
    ensureGalleryShape();
    const photos = dataFiles.gallery.json.photos;
    const rows = $('gallery-rows');
    if (!photos.length) {
      rows.innerHTML = '<div class="empty-state" style="padding:36px 10px;"><div class="ms">photo_library</div><p>相册还是空的，点击右上角「批量传图」添加照片吧</p></div>';
      return;
    }
    rows.innerHTML = photos.map((p) => galleryRowTemplate(p)).join('');
  }

  function probeImageDims(url) {
    return new Promise((resolve) => {
      if (!url || (!/^https?:\/\//.test(url) && !/^data:image\//.test(url))) { resolve(null); return; }
      const img = new Image();
      const timer = setTimeout(() => { img.src = ''; resolve(null); }, 10000);
      img.onload = () => { clearTimeout(timer); resolve(img.naturalWidth > 0 ? { w: img.naturalWidth, h: img.naturalHeight } : null); };
      img.onerror = () => { clearTimeout(timer); resolve(null); };
      img.src = url;
    });
  }

  async function collectGallery() {
    const out = {};
    if (dataFiles.gallery.json?.note) out.note = dataFiles.gallery.json.note;
    const rowsAll = [...document.querySelectorAll('#gallery-rows .g-row')];
    const photos = [];
    for (const row of rowsAll) {
      const src = row.querySelector('.g-src').value.trim();
      if (!src) continue;
      let w = parseInt(row.dataset.w, 10);
      let h = parseInt(row.dataset.h, 10);
      if (!(w > 0 && h > 0)) {
        const dims = await probeImageDims(src);
        if (dims) { w = dims.w; h = dims.h; }
      }
      const item = { src };
      const alt = row.querySelector('.g-alt').value.trim();
      const loc = row.querySelector('.g-loc').value.trim();
      if (alt) item.alt = alt;
      if (loc) item.location = loc;
      if (w > 0 && h > 0) { item.w = w; item.h = h; }
      photos.push(item);
    }
    out.photos = photos;
    return { json: out, skipped: rowsAll.length - photos.length };
  }

  let galleryUploadRow = null;
  $('btn-add-photo').addEventListener('click', () => {
    const wrap = $('gallery-rows');
    const emp = wrap.querySelector('.empty-state');
    if (emp) emp.remove();
    wrap.insertAdjacentHTML('beforeend', galleryRowTemplate());
    wrap.querySelector('.g-row:last-child .g-src').focus();
  });
  $('btn-gallery-batch-upload').addEventListener('click', () => {
    galleryUploadRow = null;
    $('gallery-file-input').click();
  });

  $('gallery-rows').addEventListener('click', (e) => {
    const row = e.target.closest('.g-row');
    if (!row) return;
    if (e.target.closest('.g-del')) { row.remove(); return; }
    if (e.target.closest('.g-up')) { galleryUploadRow = row; $('gallery-file-input').click(); return; }
    if (e.target.closest('.g-set-desk') || e.target.closest('.g-set-mob')) {
      const src = row.querySelector('.g-src').value.trim();
      if (!src) { toast('该行还没有图片地址', 'error'); return; }
      const isDesk = !!e.target.closest('.g-set-desk');
      $(isDesk ? 'wp-desktop-url' : 'wp-mobile-url').value = src;
      updateWallpaperLivePreview();
      showSection('appearance');
      toast(`已设为${isDesk ? '桌面' : '手机'}壁纸，请点击「保存外观与站点配置」生效`, 'success');
    }
  });

  $('gallery-rows').addEventListener('input', (e) => {
    if (e.target.classList.contains('g-src')) {
      const row = e.target.closest('.g-row');
      const img = row.querySelector('.g-thumb');
      img.src = e.target.value.trim();
      img.style.opacity = '1';
      delete row.dataset.w;
      delete row.dataset.h;
    }
  });

  $('gallery-file-input').addEventListener('change', async (e) => {
    const files = [...e.target.files].filter((f) => /^image\//.test(f.type));
    e.target.value = '';
    if (!files.length) return;
    $('gallery-status').textContent = `上传中（0/${files.length}）...`;
    let done = 0;
    for (let i = 0; i < files.length; i++) {
      try {
        const url = await uploadSingleSmart(files[i], 'gallery');
        let row = i === 0 && galleryUploadRow && !galleryUploadRow.querySelector('.g-src').value.trim() ? galleryUploadRow : null;
        if (!row) {
          const wrap = $('gallery-rows');
          const emp = wrap.querySelector('.empty-state');
          if (emp) emp.remove();
          wrap.insertAdjacentHTML('beforeend', galleryRowTemplate({ src: url, alt: altFromName(files[i].name) }));
          row = wrap.querySelector('.g-row:last-child');
        } else {
          row.querySelector('.g-src').value = url;
          row.querySelector('.g-thumb').src = url;
          row.querySelector('.g-thumb').style.opacity = '1';
        }
        const dims = await probeImageDims(url);
        if (dims) {
          row.dataset.w = String(dims.w);
          row.dataset.h = String(dims.h);
          row.querySelector('.g-dims').textContent = `${dims.w}×${dims.h}`;
        }
        done++;
        $('gallery-status').textContent = `已上传 ${done}/${files.length}`;
      } catch (err) {
        toast(`第 ${i + 1} 张上传失败：${err.message}`, 'error');
      }
    }
    galleryUploadRow = null;
    if (done) toast(`已添加 ${done} 张图片，记得点击「保存相册」`, 'success');
  });

  // Friends
  function friendRowTemplate(f = {}) {
    return `
      <div class="data-row f-row">
        <img class="f-avatar-img" src="${escAttr(f.avatar || '')}" alt="" onerror="this.style.opacity=.25">
        <div class="row-fields">
          <div class="form-grid-2">
            <input class="input f-name" value="${escAttr(f.name || '')}" placeholder="站点名称 *">
            <input class="input f-url" value="${escAttr(f.url || '')}" placeholder="站点链接 https://... *">
          </div>
          <input class="input f-desc" value="${escAttr(f.description || '')}" placeholder="一句话介绍">
          <div class="form-grid-2">
            <input class="input f-avatar-url" value="${escAttr(f.avatar || '')}" placeholder="头像链接（可选）">
            <input class="input f-feed" value="${escAttr(f.feed || '')}" placeholder="RSS 地址（参与朋友圈聚合，可选）">
          </div>
        </div>
        <button class="btn btn-danger-soft btn-xs f-del" type="button">删除</button>
      </div>`;
  }

  function renderFriendRows() {
    const list = Array.isArray(dataFiles.friends.json) ? dataFiles.friends.json : [];
    const wrap = $('friends-rows');
    if (!list.length) {
      wrap.innerHTML = '<div class="empty-state" style="padding:36px 10px;"><div class="ms">diversity_3</div><p>暂无友链，点击右上角「添加友链」</p></div>';
      return;
    }
    wrap.innerHTML = list.map((f) => friendRowTemplate(f)).join('');
  }

  function collectFriends() {
    const list = [];
    const rows = document.querySelectorAll('#friends-rows .f-row');
    rows.forEach((row) => {
      const name = row.querySelector('.f-name').value.trim();
      const url = row.querySelector('.f-url').value.trim();
      if (!name || !url) return;
      const item = { name, url };
      const avatar = row.querySelector('.f-avatar-url').value.trim();
      const desc = row.querySelector('.f-desc').value.trim();
      const feed = row.querySelector('.f-feed').value.trim();
      if (avatar) item.avatar = avatar;
      if (desc) item.description = desc;
      if (feed) item.feed = feed;
      list.push(item);
    });
    return { json: list, skipped: rows.length - list.length };
  }

  $('btn-add-friend').addEventListener('click', () => {
    const wrap = $('friends-rows');
    const emp = wrap.querySelector('.empty-state');
    if (emp) emp.remove();
    wrap.insertAdjacentHTML('beforeend', friendRowTemplate());
    wrap.querySelector('.f-row:last-child .f-name').focus();
  });
  $('friends-rows').addEventListener('click', (e) => {
    if (e.target.closest('.f-del')) e.target.closest('.f-row').remove();
  });
  $('friends-rows').addEventListener('input', (e) => {
    if (e.target.classList.contains('f-avatar-url')) {
      const img = e.target.closest('.f-row').querySelector('.f-avatar-img');
      img.src = e.target.value.trim();
      img.style.opacity = '1';
    }
  });

  async function saveDataFile(kind) {
    const d = dataFiles[kind];
    const btn = $('btn-save-' + kind);
    const status = $(kind + '-status');
    if (btn) btn.disabled = true;
    if (status) status.textContent = '保存中…';
    try {
      const res = kind === 'gallery' ? await collectGallery() : kind === 'friends' ? collectFriends() : collectSiteJson();
      d.json = res.json;
      if (isDemo) {
        demoDB[kind] = JSON.parse(JSON.stringify(res.json));
        saveDemoDB();
        if (status) status.textContent = '已保存到本地工作台 ✓';
        if (kind === 'site') checkWallpaperDirty();
        toast(`✅ ${d.label}已更新`, 'success');
        renderOverview();
        trackDeploy(null);
        return;
      }
      const payload = {
        message: `更新${d.label}`,
        content: utf8ToB64(JSON.stringify(res.json, null, 2) + '\n'),
        branch: config.branch,
      };
      if (d.sha) payload.sha = d.sha;
      const result = await apiPut(d.path, payload);
      if (result.content && result.content.sha) d.sha = result.content.sha;
      if (status) status.textContent = `已保存 ✓${res.skipped ? `（忽略 ${res.skipped} 条空行）` : ''}`;
      if (kind === 'site') checkWallpaperDirty();
      toast(`✅ ${d.label}已提交到 GitHub`, 'success');
      renderOverview();
      trackDeploy(result.commit ? result.commit.sha : null);
    } catch (err) {
      if (status) status.textContent = '保存失败';
      toast(`${d.label}保存失败：${err.message}`, 'error');
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  $('btn-save-gallery').addEventListener('click', () => saveDataFile('gallery'));
  $('btn-save-friends').addEventListener('click', () => saveDataFile('friends'));

  function resetLazyCaches() {
    momentsCache = [];
    momentsLoaded = false;
    ['gallery', 'friends', 'site'].forEach((k) => {
      dataFiles[k].loaded = false;
      dataFiles[k].sha = null;
      dataFiles[k].json = null;
    });
    showSection('overview');
  }

  // ---------- Startup Routing (支持本机记住登录态，返回/刷新不再反复输入) ----------
  if (getAuthItem('admin_gate') === '1') {
    initSavedSession();
  } else {
    showView('gate', false);
  }
})();
