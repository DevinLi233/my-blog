const PHOTO_ROOT = "assets/photos/";
const PHOTO_NASA = "assets/photos/nasa/";
const PHOTO_MACAO = "assets/photos/Macao/";

const images = {
  earth: "assets/earth-hero.png",
  window: `${PHOTO_ROOT}DSC01698.jpg`,
  art: `${PHOTO_NASA}art002e008487~orig.jpg`,
  moon: `${PHOTO_NASA}moon.jpg`,
  Earth: `${PHOTO_NASA}earth.jpg`,
  Carina_Nebula: `${PHOTO_NASA}carina_nebula~large.jpg`,
  GSFC: `${PHOTO_NASA}GSFC_20171208_Archive_e002076~large.jpg`,

  street: `${PHOTO_ROOT}DSC01461.jpg`,

  light: `${PHOTO_MACAO}DSC01564.jpg`,
  macao: `${PHOTO_MACAO}DSC01559.jpg`,
  macao2: `${PHOTO_MACAO}DSC01576.jpg`,
  macao3: `${PHOTO_MACAO}DSC01591.jpg`,
  macao4: `${PHOTO_MACAO}DSC01593.jpg`,
  macao5: `${PHOTO_MACAO}DSC01603.jpg`,
  macao6: `${PHOTO_MACAO}DSC01606.jpg`,
  macao7: `${PHOTO_MACAO}DSC01643.jpg`,
  macao8: `${PHOTO_MACAO}DSC01654.jpg`,
  macao9: `${PHOTO_MACAO}DSC01659.jpg`,
  quiet: `${PHOTO_ROOT}b850a59d71b49351c0cf6255a0ce45b0410884428.jpg`,
  sketch: `${PHOTO_ROOT}DSC00609-2.jpg`,
};

const imageMeta = {
  "assets/earth-hero.png": {
    display: "assets/web/display/earth-hero.webp",
    w: 1920,
    h: 1080,
    origW: 3840,
    origH: 2160,
    origBytes: 6520537,
  },
  "assets/photos/DSC01698.jpg": {
    display: "assets/web/display/photos/DSC01698.webp",
    thumb: "assets/web/thumb/photos/DSC01698.webp",
    w: 1281,
    h: 1920,
    tw: 734,
    th: 1100,
    origW: 5304,
    origH: 7952,
    origBytes: 2094554,
  },
  "assets/photos/nasa/art002e008487~orig.jpg": {
    display: "assets/web/display/photos/nasa/art002e008487~orig.webp",
    w: 1920,
    h: 1440,
    origW: 3088,
    origH: 2316,
    origBytes: 482260,
  },
  "assets/photos/nasa/moon.jpg": {
    display: "assets/web/display/photos/nasa/moon.webp",
    w: 1920,
    h: 1280,
    origW: 1920,
    origH: 1280,
    origBytes: 373350,
  },
  "assets/photos/nasa/earth.jpg": {
    display: "assets/web/display/photos/nasa/earth.webp",
    thumb: "assets/web/thumb/photos/nasa/earth.webp",
    w: 1920,
    h: 1920,
    tw: 1100,
    th: 1100,
    origW: 1920,
    origH: 1920,
    origBytes: 473591,
  },
  "assets/photos/nasa/carina_nebula~large.jpg": {
    display: "assets/web/display/photos/nasa/carina_nebula~large.webp",
    w: 1920,
    h: 1111,
    origW: 1920,
    origH: 1111,
    origBytes: 389076,
  },
  "assets/photos/nasa/GSFC_20171208_Archive_e002076~large.jpg": {
    display: "assets/web/display/photos/nasa/GSFC_20171208_Archive_e002076~large.webp",
    w: 1920,
    h: 1304,
    origW: 1920,
    origH: 1304,
    origBytes: 271350,
  },
  "assets/photos/DSC01461.jpg": {
    display: "assets/web/display/photos/DSC01461.webp",
    thumb: "assets/web/thumb/photos/DSC01461.webp",
    w: 1920,
    h: 1281,
    tw: 1100,
    th: 734,
    origW: 7946,
    origH: 5300,
    origBytes: 6539897,
  },
  "assets/photos/Macao/DSC01564.jpg": {
    display: "assets/web/display/photos/Macao/DSC01564.webp",
    thumb: "assets/web/thumb/photos/Macao/DSC01564.webp",
    w: 1920,
    h: 1281,
    tw: 1100,
    th: 734,
    origW: 7952,
    origH: 5304,
    origBytes: 3809992,
  },
  "assets/photos/Macao/DSC01559.jpg": {
    display: "assets/web/display/photos/Macao/DSC01559.webp",
    w: 1920,
    h: 1281,
    origW: 7425,
    origH: 4952,
    origBytes: 2889650,
  },
  "assets/photos/Macao/DSC01576.jpg": {
    display: "assets/web/display/photos/Macao/DSC01576.webp",
    w: 1920,
    h: 1281,
    origW: 7952,
    origH: 5304,
    origBytes: 3885245,
  },
  "assets/photos/Macao/DSC01591.jpg": {
    display: "assets/web/display/photos/Macao/DSC01591.webp",
    w: 1280,
    h: 1920,
    origW: 2633,
    origH: 3948,
    origBytes: 702380,
  },
  "assets/photos/Macao/DSC01593.jpg": {
    display: "assets/web/display/photos/Macao/DSC01593.webp",
    w: 1281,
    h: 1920,
    origW: 5304,
    origH: 7952,
    origBytes: 3358886,
  },
  "assets/photos/Macao/DSC01603.jpg": {
    display: "assets/web/display/photos/Macao/DSC01603.webp",
    w: 1920,
    h: 1281,
    origW: 7952,
    origH: 5304,
    origBytes: 2350166,
  },
  "assets/photos/Macao/DSC01606.jpg": {
    display: "assets/web/display/photos/Macao/DSC01606.webp",
    w: 1281,
    h: 1920,
    origW: 4664,
    origH: 6993,
    origBytes: 2580076,
  },
  "assets/photos/Macao/DSC01643.jpg": {
    display: "assets/web/display/photos/Macao/DSC01643.webp",
    w: 1281,
    h: 1920,
    origW: 4750,
    origH: 7122,
    origBytes: 2511146,
  },
  "assets/photos/Macao/DSC01654.jpg": {
    display: "assets/web/display/photos/Macao/DSC01654.webp",
    w: 1281,
    h: 1920,
    origW: 5304,
    origH: 7952,
    origBytes: 2322536,
  },
  "assets/photos/Macao/DSC01659.jpg": {
    display: "assets/web/display/photos/Macao/DSC01659.webp",
    w: 1281,
    h: 1920,
    origW: 5304,
    origH: 7952,
    origBytes: 2416068,
  },
  "assets/photos/b850a59d71b49351c0cf6255a0ce45b0410884428.jpg": {
    display: "assets/web/display/photos/b850a59d71b49351c0cf6255a0ce45b0410884428.webp",
    thumb: "assets/web/thumb/photos/b850a59d71b49351c0cf6255a0ce45b0410884428.webp",
    w: 1920,
    h: 1440,
    tw: 1100,
    th: 825,
    origW: 4032,
    origH: 3024,
    origBytes: 417353,
  },
  "assets/photos/DSC00609-2.jpg": {
    display: "assets/web/display/photos/DSC00609-2.webp",
    thumb: "assets/web/thumb/photos/DSC00609-2.webp",
    w: 1280,
    h: 1920,
    tw: 733,
    th: 1100,
    origW: 2627,
    origH: 3940,
    origBytes: 841409,
  },
  "assets/photos/ChongQing/DSC01243.jpg": {
    display: "assets/web/display/photos/ChongQing/DSC01243.webp",
    w: 1281,
    h: 1920,
    origW: 5223,
    origH: 7831,
    origBytes: 4529002,
  },
  "assets/photos/ChongQing/DSC01274.jpg": {
    display: "assets/web/display/photos/ChongQing/DSC01274.webp",
    w: 1920,
    h: 1281,
    origW: 7783,
    origH: 5191,
    origBytes: 3798211,
  },
  "assets/photos/ChongQing/DSC01288.jpg": {
    display: "assets/web/display/photos/ChongQing/DSC01288.webp",
    w: 1920,
    h: 1281,
    origW: 7835,
    origH: 5226,
    origBytes: 4305388,
  },
  "assets/photos/ChongQing/DSC01333.jpg": {
    display: "assets/web/display/photos/ChongQing/DSC01333.webp",
    w: 1920,
    h: 1281,
    origW: 7952,
    origH: 5304,
    origBytes: 4290537,
  },
  "assets/photos/ChongQing/DSC01355.jpg": {
    display: "assets/web/display/photos/ChongQing/DSC01355.webp",
    w: 1920,
    h: 1281,
    origW: 7952,
    origH: 5304,
    origBytes: 3980787,
  },
  "assets/photos/ChongQing/DSC01357.jpg": {
    display: "assets/web/display/photos/ChongQing/DSC01357.webp",
    w: 1920,
    h: 1281,
    origW: 7952,
    origH: 5304,
    origBytes: 3255223,
  },
  "assets/photos/ChongQing/DSC01362.jpg": {
    display: "assets/web/display/photos/ChongQing/DSC01362.webp",
    w: 1281,
    h: 1920,
    origW: 5304,
    origH: 7952,
    origBytes: 2842248,
  },
  "assets/photos/ChongQing/DSC01370.jpg": {
    display: "assets/web/display/photos/ChongQing/DSC01370.webp",
    w: 1920,
    h: 1281,
    origW: 7878,
    origH: 5255,
    origBytes: 3507850,
  },
  "assets/photos/ChongQing/DSC01391.jpg": {
    display: "assets/web/display/photos/ChongQing/DSC01391.webp",
    w: 1920,
    h: 1281,
    origW: 7668,
    origH: 5115,
    origBytes: 3690628,
  },
  "assets/photos/ChongQing/DSC01392.jpg": {
    display: "assets/web/display/photos/ChongQing/DSC01392.webp",
    w: 1920,
    h: 1281,
    origW: 5168,
    origH: 3448,
    origBytes: 2002988,
  },
  "assets/photos/ChongQing/DSC01395.jpg": {
    display: "assets/web/display/photos/ChongQing/DSC01395.webp",
    w: 1281,
    h: 1920,
    origW: 5304,
    origH: 7952,
    origBytes: 2303552,
  },
  "assets/photos/ChongQing/DSC01451.jpg": {
    display: "assets/web/display/photos/ChongQing/DSC01451.webp",
    w: 1920,
    h: 1281,
    origW: 7952,
    origH: 5304,
    origBytes: 2926651,
  },
  "assets/photos/ChongQing/DSC01463-2.jpg": {
    display: "assets/web/display/photos/ChongQing/DSC01463-2.webp",
    w: 1920,
    h: 1281,
    origW: 7933,
    origH: 5291,
    origBytes: 5377129,
  },
  "assets/photos/ChongQing/DSC01479.jpg": {
    display: "assets/web/display/photos/ChongQing/DSC01479.webp",
    w: 1920,
    h: 1281,
    origW: 7952,
    origH: 5304,
    origBytes: 4326821,
  },
  "assets/photos/ChongQing/DSC01482.jpg": {
    display: "assets/web/display/photos/ChongQing/DSC01482.webp",
    w: 1920,
    h: 1281,
    origW: 5056,
    origH: 3373,
    origBytes: 2208172,
  },
  "assets/photos/ChongQing/DSC01511.jpg": {
    display: "assets/web/display/photos/ChongQing/DSC01511.webp",
    w: 1920,
    h: 1281,
    origW: 7735,
    origH: 5159,
    origBytes: 2527910,
  },
  "assets/photos/ChongQing/DSC01546.jpg": {
    display: "assets/web/display/photos/ChongQing/DSC01546.webp",
    w: 1920,
    h: 1281,
    origW: 7952,
    origH: 5304,
    origBytes: 3014082,
  },
};

function getImageInfo(origSrc) {
  const meta = imageMeta[origSrc];
  if (!meta) {
    return {
      orig: origSrc,
      display: origSrc,
      thumb: origSrc,
      w: null,
      h: null,
      tw: null,
      th: null,
      origW: null,
      origH: null,
      origBytes: null,
    };
  }
  return {
    orig: origSrc,
    display: meta.display || origSrc,
    thumb: meta.thumb || meta.display || origSrc,
    w: meta.w || null,
    h: meta.h || null,
    tw: meta.tw || meta.w || null,
    th: meta.th || meta.h || null,
    origW: meta.origW || null,
    origH: meta.origH || null,
    origBytes: meta.origBytes || null,
  };
}

function formatFileSize(bytes) {
  if (!bytes) return "";
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  return `${Math.round(bytes / 1024)} KB`;
}

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function buildSizeAttrs(w, h) {
  return w && h ? ` width="${w}" height="${h}"` : "";
}

const posts = {
  hermes: {
    date: "2026.09.02",
    tag: "Hermes / 实验",
    read: "5 min read",
    title: {
      zh: "Hermes，让我第一次体验到智能体",
      en: "Putting Hermes inside my own NAS",
    },
    excerpt: {
      zh: "从下载镜像到第一次跑通任务，真正让人开心的不是“装好了”，而是终于知道每个零件在做什么。",
      en: "The satisfying part was not the install itself, but finally understanding what every moving part was doing.",
    },
    body: {
      zh: [
        "我一直觉得 NAS 有点像一间安静的工作室：它不催你，也不会突然消失，只是在那里等着你把一个念头慢慢做完。Hermes 跑起来之后，这种感觉变得更具体了。",
        "第一次看到任务在自己的设备上完成，我盯着终端窗口看了很久。没有云端的神秘感，也没有“交给服务商就好”的距离感；日志、端口、存储路径，每一件事都变得可以触摸。",
        "当然，自己维护也意味着要面对权限、备份和偶尔出现的报错。但这正是我喜欢它的地方：每一个问题都逼着我往前走半步。技术没有把生活变复杂，它只是把原本藏起来的复杂摊在了桌面上。",
      ],
      en: [
        "I think of a NAS as a quiet studio. It does not rush you or disappear; it simply waits for you to finish an idea. Running Hermes made that feeling tangible.",
        "When the first task completed on my own device, I watched the terminal for a long time. Logs, ports, and storage paths made the whole system feel touchable.",
        "Self-hosting also means permissions, backups, and the occasional error. That is part of the appeal: every problem moves me half a step forward.",
      ],
    },
  },
  nas: {
    date: "2026.08.27",
    tag: "NAS / 日常",
    read: "4 min read",
    title: {
      zh: "自己装上 NAS 的那天，家里多了一盏小灯",
      en: "The day I built a NAS, the room gained a small light",
    },
    excerpt: {
      zh: "硬盘转起来的声音很轻，却像一场小小的仪式：从此以后，我拍下的东西都有了自己的住处。",
      en: "The drives were quiet, but they felt ceremonial: everything I made now had a place of its own.",
    },
    body: {
      zh: [
        "装 NAS 的过程比我想象中更像整理房间。先决定什么应该留下，再决定它们应该放在哪里。照片、备份、下载、实验项目，各自有了名字，也有了更清楚的边界。",
        "开机之后，机箱里传来很轻的风扇声。我突然意识到，所谓“拥有自己的服务”，并不是把一台机器买回家，而是愿意为它留一点时间。",
        "这台小机器还不完美，命名规则也在慢慢调整。但它已经开始工作了——像一盏不会打扰人的小灯，提醒我：一些想法可以留得久一点。",
      ],
      en: [
        "Building a NAS felt surprisingly similar to tidying a room. First decide what deserves to stay, then decide where it belongs.",
        "After booting it up, I heard a soft fan. Owning a service is not only buying a machine; it is making time for it.",
        "The little machine is not perfect, but it has started working—like a quiet lamp reminding me that some ideas can stay a little longer.",
      ],
    },
  },
};

const photoStories = {
  earth: {
    title: { zh: "从窗边看见地球", en: "Seeing Earth from the window" },
    intro: {
      zh: "那一刻很难把目光从蓝色上移开。我们都在一颗很小的星球上，继续过着各自具体的生活。",
      en: "It was hard to look away from the blue. We are all living our very specific lives on one small planet.",
    },
    cover: images.Earth,
    gallery: [images.art, images.moon, images.Carina_Nebula, images.GSFC],
  },
  macao: {
    title: { zh: "澳门时光", en: "Macao moments" },
    intro: {
      zh: "照片有时不需要解释。光从一个角落走到另一个角落，故事就在中间发生。",
      en: "A photograph does not always need an explanation. Light moves from one corner to another, and the story happens in between.",
    },
    cover: images.light,
    gallery: [images.macao, images.macao2, images.macao3, images.macao4, images.macao5, images.macao6, images.macao7, images.macao8, images.macao9],
  },
  chongqing: {
    title: { zh: "我在重慶", en: "Chongqing" },
    intro: {
      zh: "把脚步交给街道，偶尔停下来看看那些本来会错过的东西。",
      en: "Let the street decide the pace, and stop for the things you would otherwise miss.",
    },
    cover: images.street,
    gallery: [
      `${PHOTO_ROOT}ChongQing/DSC01243.jpg`, `${PHOTO_ROOT}ChongQing/DSC01274.jpg`,
      `${PHOTO_ROOT}ChongQing/DSC01288.jpg`, `${PHOTO_ROOT}ChongQing/DSC01333.jpg`,
      `${PHOTO_ROOT}ChongQing/DSC01355.jpg`, `${PHOTO_ROOT}ChongQing/DSC01357.jpg`,
      `${PHOTO_ROOT}ChongQing/DSC01362.jpg`, `${PHOTO_ROOT}ChongQing/DSC01370.jpg`,
      `${PHOTO_ROOT}ChongQing/DSC01391.jpg`, `${PHOTO_ROOT}ChongQing/DSC01392.jpg`,
      `${PHOTO_ROOT}ChongQing/DSC01395.jpg`, `${PHOTO_ROOT}ChongQing/DSC01451.jpg`,
      `${PHOTO_ROOT}ChongQing/DSC01463-2.jpg`, `${PHOTO_ROOT}ChongQing/DSC01479.jpg`,
      `${PHOTO_ROOT}ChongQing/DSC01482.jpg`, `${PHOTO_ROOT}ChongQing/DSC01511.jpg`,
      `${PHOTO_ROOT}ChongQing/DSC01546.jpg`,
    ],
  },
  quiet: {
    title: { zh: "给阿嬷的情书", en: "The quiet inside a room" },
    intro: {
      zh: "有些日子只需要一块桌面、一点光，和一个终于愿意开始的下午。",
      en: "Some days need only a tabletop, a little light, and an afternoon willing to begin.",
    },
    cover: images.quiet,
    gallery: [],
  },
  window: {
    title: { zh: "一束不合时宜的光", en: "A beam of untimely light" },
    intro: {
      zh: "这组照片还在等待自己的故事，先把封面留在这里。",
      en: "This set is still waiting for its story. For now, the cover stays here.",
    },
    cover: images.window,
    gallery: [],
  },
  sketch: {
    title: { zh: "还在路上的草稿", en: "A sketch still in progress" },
    intro: {
      zh: "照片集还没有整理好，先保留一张封面，等故事慢慢长出来。",
      en: "This set is not ready yet. One cover stays while the story takes shape.",
    },
    cover: images.sketch,
    gallery: [],
  },
};

const photos = [
  { story: "earth", image: images.Earth, title: { zh: "从窗边看见地球", en: "Seeing Earth from the window" } },
  { story: "macao", image: images.light, title: { zh: "澳门时光", en: "Macao moments" } },
  { story: "chongqing", image: images.street, title: { zh: "我在重慶", en: "Chongqing" } },
  { story: "quiet", image: images.quiet, title: { zh: "给阿嬷的情书", en: "The quiet inside a room" } },
  { story: "window", image: images.window, title: { zh: "一束不合时宜的光", en: "A beam of untimely light" } },
  { story: "sketch", image: images.sketch, title: { zh: "还在路上的草稿", en: "A sketch still in progress" } },
];

let language = localStorage.getItem("journal-language") || "zh";
const themeModes = ["light", "dark", "system"];
let theme = themeModes.includes(localStorage.getItem("journal-theme")) ? localStorage.getItem("journal-theme") : "light";

const $ = (selector) => document.querySelector(selector);

let activeLightboxItems = [];
const loadedOriginals = new Set();
const SLIDE_GAP = 24;
const LIGHTBOX_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

let lightboxState = {
  open: false,
  closing: false,
  index: 0,
  token: 0,
  lastFocused: null,
  abortController: null,
  statusFadeTimer: null,
  pendingSlideFinish: null,
  pendingOpenFinish: null,
  zoomCommitTimer: null,
  zoom: { scale: 1, committedScale: 1, baseW: 0, baseH: 0, panX: 0, panY: 0 },
};

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function prefersReducedMotion() {
  return reducedMotionQuery.matches;
}

function isViewportZoomed() {
  return Boolean(window.visualViewport && window.visualViewport.scale > 1.02);
}

function isLightboxZoomed() {
  return lightboxState.zoom.scale > 1.02;
}

function isRectInViewport(rect) {
  if (!rect || rect.width <= 0 || rect.height <= 0) return false;
  return (
    rect.bottom > 0 &&
    rect.top < window.innerHeight &&
    rect.right > 0 &&
    rect.left < window.innerWidth
  );
}

function getThumbnailImgForIndex(index) {
  return document.querySelector(`#main-content a.photo-zoom-link[data-lightbox-index="${index}"] img`);
}

function renderZoomableImage(origSrc, altText, index, options = {}) {
  const info = getImageInfo(origSrc);
  const loadingAttr = options.eager ? "" : ' loading="lazy"';
  const priorityAttr = options.highPriority ? ' fetchpriority="high"' : "";
  const ariaLabel = language === "zh" ? `点击查看高清原图：${altText}` : `Open original photo: ${altText}`;
  return `
    <a class="photo-zoom-link" href="${escapeAttr(info.orig)}" target="_blank" rel="noopener" data-lightbox-index="${index}" aria-label="${escapeAttr(ariaLabel)}">
      <img src="${escapeAttr(info.display)}" alt="${escapeAttr(altText)}"${buildSizeAttrs(info.w, info.h)}${loadingAttr}${priorityAttr} decoding="async" />
    </a>
  `;
}

function renderHome() {
  const heroAlt = language === "zh" ? "从舷窗望向地球的高清照片" : "High-resolution photograph of Earth from a window";
  activeLightboxItems = [{ orig: images.earth, title: heroAlt }];

  return `
    <section class="hero-section" aria-labelledby="home-title">
      <p class="eyebrow">${language === "zh" ? "欢迎来到我的一页之间" : "WELCOME TO MY JOURNAL"}</p>
      <h1 class="hero-title" id="home-title">${language === "zh" ? "和舒适圈说再见吧" : "Say goodbye to the comfort zone"}</h1>
      <p class="hero-lede">${language === "zh" ? "欢迎！同时也欢迎我自己！阴差阳错，终于迎来属于自己的第一个博客网站，感慨我也有能力搭上时代的列车，滚滚向前又迈进一步。\n<br><br><strong>今天也是世界反法西斯战争胜利纪念日，我也有个梦想，那就是世界和平！人民万岁！</strong>" : "Welcome—and welcome to myself. Somehow, I finally arrived at my first blog. It feels good to climb aboard the moving train of this era and take one more step forward.<br><br><strong>Today is also a day to remember the victory over fascism. I have a dream too: world peace. Long live the people.</strong>"}</p>
      <figure class="hero-figure">
        ${renderZoomableImage(images.earth, heroAlt, 0, { eager: true, highPriority: true })}
        <figcaption class="image-caption">
          <span>${language === "zh" ? "从这里开始，向更大的世界走去。" : "Starting here, walking toward a larger world."}</span>
          <span>01 / 01</span>
        </figcaption>
      </figure>
    </section>

    <section class="home-notes" aria-label="网站内容预览">
      <div class="note-row">
        <p class="note-label">01 · Blog</p>
        <div>
          <h2>${language === "zh" ? "记录折腾、学习，以及偶尔的顿悟。" : "Notes on tinkering, learning, and the occasional insight."}</h2>
          <p>${language === "zh" ? "两篇正在慢慢长出来的文章，关于 Hermes、NAS 和把想法落地。" : "Two works in progress about Hermes, NAS, and turning ideas into something real."}</p>
        </div>
      </div>
      <div class="note-row">
        <p class="note-label">02 · Photos</p>
        <div>
          <h2>${language === "zh" ? "把路上遇见的光，留在照片里。" : "Keeping the light I meet along the way."}</h2>
          <p>${language === "zh" ? "照片墙会持续更新，每一组照片都有自己的小故事。" : "The photo wall will keep growing; each set has a small story of its own."}</p>
        </div>
      </div>
    </section>
  `;
}

function renderBlog() {
  activeLightboxItems = [];
  return `
    <section class="section-intro" aria-labelledby="blog-title">
      <div class="page-header">
        <p class="eyebrow">${language === "zh" ? "一些想法，按时间排列" : "THOUGHTS, IN CHRONOLOGICAL ORDER"}</p>
        <h1 class="page-title" id="blog-title">Blog</h1>
        <p class="page-lede">${language === "zh" ? "这里放一些关于技术、生活和正在学习的东西。先写下来，再慢慢变得更好。" : "Notes about technology, life, and things I am learning. Write first, make them better later."}</p>
      </div>
      <span class="section-count">02 ${language === "zh" ? "篇文章" : "posts"}</span>
    </section>
    <section class="post-list" aria-label="文章列表">
      ${Object.entries(posts).map(([id, post]) => `
        <article class="post-card">
          <h2><a href="#post/${id}">${post.title[language]}</a></h2>
          <p class="post-excerpt">${post.excerpt[language]}</p>
          <div class="post-meta"><span>${post.date}</span><span>${post.tag}</span><span>${post.read}</span></div>
        </article>
      `).join("")}
    </section>
  `;
}

function renderPhotos() {
  activeLightboxItems = [];
  return `
    <section class="section-intro" aria-labelledby="photos-title">
      <div class="page-header">
        <p class="eyebrow">${language === "zh" ? "在路上，也在当下" : "ON THE WAY, IN THE PRESENT"}</p>
        <h1 class="page-title" id="photos-title">Photos</h1>
        <p class="page-lede">${language === "zh" ? "一面不急着填满的照片墙。彼此错开一点，让每张照片保留自己的呼吸。" : "A photo wall in no hurry to be filled. Two columns at most on larger screens, with enough space for each image to breathe."}</p>
      </div>
      <span class="section-count">06 ${language === "zh" ? "组照片" : "stories"}</span>
    </section>
    <section class="photo-grid" aria-label="照片墙">
      ${photos.map((photo, index) => {
        const info = getImageInfo(photo.image);
        const loadingAttr = index < 2 ? ' fetchpriority="high"' : ' loading="lazy"';
        return `
        <figure class="photo-card">
          <a href="#photo-story/${photo.story}">
            <img src="${escapeAttr(info.thumb)}" alt="${escapeAttr(photo.title[language])}"${buildSizeAttrs(info.tw, info.th)}${loadingAttr} decoding="async" />
            <figcaption><strong>${photo.title[language]}</strong></figcaption>
          </a>
        </figure>
      `;
      }).join("")}
    </section>
  `;
}

function renderPost(id) {
  activeLightboxItems = [];
  const post = posts[id];
  if (!post) return renderNotFound();

  return `
    <article class="article-page">
      <a class="article-back" href="#blog">← ${language === "zh" ? "返回文章列表" : "Back to blog"}</a>
      <header class="article-header">
        <p class="eyebrow">${post.date} · ${post.tag}</p>
        <h1 class="article-title">${post.title[language]}</h1>
        <p class="page-lede">${post.excerpt[language]}</p>
      </header>
      <div class="article-content">
        ${post.body[language].map((paragraph) => `<p>${paragraph}</p>`).join("")}
        <h2>${language === "zh" ? "还会继续写下去" : "There will be more"}</h2>
        <p>${language === "zh" ? "这不是一篇完整的教程，更像是一个开头。等我再多跑几次、多踩几个坑，再回来补上真正有用的部分。" : "This is not a complete tutorial so much as a beginning. I will come back with the useful parts after a few more runs and a few more mistakes."}</p>
      </div>
    </article>
  `;
}

function renderPhotoStory(id) {
  const story = photoStories[id];
  if (!story) {
    activeLightboxItems = [];
    return renderNotFound();
  }

  const storyImages = [story.cover, ...story.gallery];
  activeLightboxItems = storyImages.map((src, index) => ({
    orig: src,
    title: index === 0 ? story.title[language] : `${story.title[language]} · ${index + 1}`,
  }));

  return `
    <article class="photo-story-page">
      <a class="article-back" href="#photos">← ${language === "zh" ? "返回照片墙" : "Back to photos"}</a>
      <header class="article-header">
        <p class="eyebrow">PHOTO STORY · ${String(storyImages.length).padStart(2, "0")} ${language === "zh" ? "张照片" : "images"}</p>
        <h1 class="article-title">${story.title[language]}</h1>
        <p class="page-lede">${story.intro[language]}</p>
        <p class="story-hint">${language === "zh" ? "点击任意照片加载原图预览，预览中可直接长按或右键保存原图。" : "Click any photo to load the full-resolution original for zooming or saving."}</p>
      </header>
      <figure class="story-cover">
        ${renderZoomableImage(story.cover, story.title[language], 0, { eager: true, highPriority: true })}
      </figure>
      ${story.gallery.length ? `<div class="story-gallery">${story.gallery.map((image, index) => renderZoomableImage(image, `${story.title[language]} · ${index + 2}`, index + 1)).join("")}</div>` : `<p class="story-empty">${language === "zh" ? "照片集整理中，当前先保留封面。" : "This photo set is being prepared. For now, the cover remains."}</p>`}
      <a class="story-link" href="#photos">${language === "zh" ? "继续浏览全部照片 →" : "Browse all photos →"}</a>
    </article>
  `;
}

function renderNotFound() {
  activeLightboxItems = [];
  return `
    <section class="empty-page">
      <p class="eyebrow">404</p>
      <h1 class="page-title">${language === "zh" ? "这一页还没被写下" : "This page is not written yet"}</h1>
      <a class="story-link" href="#home">${language === "zh" ? "回到首页 →" : "Return home →"}</a>
    </section>
  `;
}

function getSlotSlide(slot) {
  const track = $("#lightbox-track");
  return track ? track.querySelector(`.lightbox-slide[data-slot="${slot}"]`) : null;
}

function getCurrentSlide() {
  return getSlotSlide("current");
}

function getCurrentInner() {
  const slide = getCurrentSlide();
  return slide ? slide.querySelector(".lightbox-slide-inner") : null;
}

function getCurrentImage() {
  const slide = getCurrentSlide();
  return slide ? slide.querySelector(".lightbox-image") : null;
}

function cancelOriginalFetch() {
  if (lightboxState.abortController) {
    lightboxState.abortController.abort();
    lightboxState.abortController = null;
  }
  if (lightboxState.statusFadeTimer) {
    clearTimeout(lightboxState.statusFadeTimer);
    lightboxState.statusFadeTimer = null;
  }
}

function setLightboxChromeOpacity(opacity, transition = "") {
  const root = $("#photo-lightbox");
  if (!root) return;
  const topbar = $("#lightbox-topbar");
  const bottombar = $("#lightbox-bottombar");
  const prevBtn = $("#lightbox-prev");
  const nextBtn = $("#lightbox-next");
  [topbar, bottombar, prevBtn, nextBtn].forEach((el) => {
    if (el) el.style.transition = transition;
  });
  if (opacity === "") {
    root.style.removeProperty("--chrome-opacity");
  } else {
    root.style.setProperty("--chrome-opacity", String(opacity));
  }
}

function clearZoomCommitTimer() {
  if (lightboxState.zoomCommitTimer) {
    clearTimeout(lightboxState.zoomCommitTimer);
    lightboxState.zoomCommitTimer = null;
  }
}

function ensureZoomBaseSize() {
  const img = getCurrentImage();
  if (!img) return;
  if (lightboxState.zoom.committedScale === 1) {
    const w = img.offsetWidth;
    const h = img.offsetHeight;
    if (w > 0 && h > 0) {
      lightboxState.zoom.baseW = w;
      lightboxState.zoom.baseH = h;
    }
  }
}

function resetImageLayoutSize(img) {
  if (!img) return;
  img.style.width = "";
  img.style.height = "";
  img.style.maxWidth = "";
  img.style.maxHeight = "";
}

function commitZoomResolution() {
  clearZoomCommitTimer();
  const img = getCurrentImage();
  const inner = getCurrentInner();
  if (!img || !inner) return;

  const { scale, panX, panY, baseW, baseH } = lightboxState.zoom;
  if (scale <= 1.02) {
    lightboxState.zoom.scale = 1;
    lightboxState.zoom.committedScale = 1;
    lightboxState.zoom.panX = 0;
    lightboxState.zoom.panY = 0;
    resetImageLayoutSize(img);
    inner.style.transition = "none";
    inner.style.transform = "";
    return;
  }

  if (baseW <= 0 || baseH <= 0) return;

  lightboxState.zoom.committedScale = scale;
  img.style.maxWidth = "none";
  img.style.maxHeight = "none";
  img.style.width = `${Math.round(baseW * scale)}px`;
  img.style.height = `${Math.round(baseH * scale)}px`;
  inner.style.transition = "none";
  inner.style.transform = `translate3d(${panX}px, ${panY}px, 0)`;
}

function applyZoomTransform(scale, panX, panY, transition = "", scheduleCommit = false) {
  clearZoomCommitTimer();
  ensureZoomBaseSize();
  const inner = getCurrentInner();
  lightboxState.zoom.scale = scale;
  lightboxState.zoom.panX = panX;
  lightboxState.zoom.panY = panY;
  if (!inner) return;

  const relScale = scale / Math.max(0.01, lightboxState.zoom.committedScale);
  inner.style.transition = transition;
  if (Math.abs(relScale - 1) < 0.0005 && panX === 0 && panY === 0) {
    inner.style.transform = "";
  } else if (Math.abs(relScale - 1) < 0.0005) {
    inner.style.transform = `translate3d(${panX}px, ${panY}px, 0)`;
  } else {
    inner.style.transform = `translate3d(${panX}px, ${panY}px, 0) scale(${relScale})`;
  }

  if (scheduleCommit) {
    const delay = transition && transition !== "none" ? 275 : 0;
    if (delay === 0) {
      commitZoomResolution();
    } else {
      lightboxState.zoomCommitTimer = setTimeout(commitZoomResolution, delay);
    }
  }
}

function getZoomPanBounds(scale) {
  const stage = $("#lightbox-stage");
  const img = getCurrentImage();
  if (!stage || !img || scale <= 1) return { maxX: 0, maxY: 0 };
  ensureZoomBaseSize();
  const stageRect = stage.getBoundingClientRect();
  const baseW = lightboxState.zoom.baseW || img.offsetWidth / Math.max(1, lightboxState.zoom.committedScale);
  const baseH = lightboxState.zoom.baseH || img.offsetHeight / Math.max(1, lightboxState.zoom.committedScale);
  return {
    maxX: Math.max(0, (baseW * scale - stageRect.width) / 2),
    maxY: Math.max(0, (baseH * scale - stageRect.height) / 2),
  };
}

function resetSlideInner(slideEl) {
  if (!slideEl) return;
  const inner = slideEl.querySelector(".lightbox-slide-inner");
  if (inner) {
    inner.style.transition = "";
    inner.style.transform = "";
    inner.style.opacity = "";
  }
  const img = slideEl.querySelector(".lightbox-image");
  resetImageLayoutSize(img);
}

function populateSlot(slot, itemIndex) {
  const slideEl = getSlotSlide(slot);
  if (!slideEl) return;
  const imgEl = slideEl.querySelector(".lightbox-image");
  resetSlideInner(slideEl);

  if (itemIndex < 0 || itemIndex >= activeLightboxItems.length) {
    slideEl.classList.add("is-empty");
    imgEl.removeAttribute("src");
    imgEl.removeAttribute("width");
    imgEl.removeAttribute("height");
    imgEl.alt = "";
    imgEl.dataset.currentSrc = "";
    return;
  }

  const item = activeLightboxItems[itemIndex];
  const info = getImageInfo(item.orig);
  const useOrig = loadedOriginals.has(info.orig);
  const targetSrc = useOrig ? info.orig : info.display;

  slideEl.classList.remove("is-empty");
  imgEl.alt = item.title;
  const attrW = useOrig ? info.origW || info.w : info.w;
  const attrH = useOrig ? info.origH || info.h : info.h;
  if (attrW && attrH) {
    imgEl.width = attrW;
    imgEl.height = attrH;
  } else {
    imgEl.removeAttribute("width");
    imgEl.removeAttribute("height");
  }
  if (imgEl.dataset.currentSrc !== targetSrc) {
    imgEl.src = targetSrc;
    imgEl.dataset.currentSrc = targetSrc;
  }
}

function updateLightboxArrowsLayout() {
  if (!lightboxState.open) return;
  const root = $("#photo-lightbox");
  const stage = $("#lightbox-stage");
  const prevBtn = $("#lightbox-prev");
  const nextBtn = $("#lightbox-next");
  if (!root || !stage || !prevBtn || !nextBtn) return;

  const total = activeLightboxItems.length;
  const item = activeLightboxItems[lightboxState.index];
  const info = item ? getImageInfo(item.orig) : null;
  const img = getCurrentImage();

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const stageRect = stage.getBoundingClientRect();
  const availH = Math.max(120, stageRect.height - 16);
  const ratio =
    (info && info.w && info.h ? info.w / info.h : 0) ||
    (img && img.naturalWidth && img.naturalHeight ? img.naturalWidth / img.naturalHeight : 1.5);
  const fittedW = Math.min(vw, availH * ratio);
  const rawSideSpace = (vw - fittedW) / 2;
  const isLandscape = vw > vh * 1.05;
  const isDesktop = vw >= 1024;

  const showArrows =
    total > 1 &&
    (isDesktop || (isLandscape && (rawSideSpace >= 52 || vw >= 760)) || rawSideSpace >= 72);

  root.classList.toggle("has-arrows", showArrows);
  prevBtn.hidden = !showArrows;
  nextBtn.hidden = !showArrows;
  prevBtn.disabled = lightboxState.index <= 0;
  nextBtn.disabled = lightboxState.index >= total - 1;
}

function showReadyStatusBadge() {
  const statusEl = $("#lightbox-status");
  if (!statusEl) return;
  statusEl.dataset.state = "ready";
  statusEl.textContent = language === "zh" ? "原图" : "Original";
  statusEl.classList.remove("is-faded");
  if (lightboxState.statusFadeTimer) clearTimeout(lightboxState.statusFadeTimer);
  lightboxState.statusFadeTimer = setTimeout(() => {
    if (lightboxState.open && !lightboxState.closing) {
      statusEl.classList.add("is-faded");
    }
  }, 2200);
}

function loadCurrentOriginal(info, imgEl, token) {
  cancelOriginalFetch();
  const statusEl = $("#lightbox-status");
  if (!statusEl || !imgEl) return;
  statusEl.classList.remove("is-faded");

  if (info.orig === info.display || loadedOriginals.has(info.orig)) {
    loadedOriginals.add(info.orig);
    if (imgEl.dataset.currentSrc !== info.orig) {
      imgEl.src = info.orig;
      imgEl.dataset.currentSrc = info.orig;
    }
    showReadyStatusBadge();
    return;
  }

  const fallbackLoadingText = () => {
    const sizeText = info.origBytes ? formatFileSize(info.origBytes) : "";
    if (language === "zh") {
      return sizeText ? `加载原图 (${sizeText})…` : "加载原图…";
    }
    return sizeText ? `Loading original (${sizeText})…` : "Loading original…";
  };

  const formatProgressText = (totalBytes, pct) => {
    const sizeText = formatFileSize(totalBytes);
    return language === "zh" ? `原图 ${sizeText} · ${pct}%` : `Original ${sizeText} · ${pct}%`;
  };

  const commitWithDecode = () => {
    const preloader = new Image();
    preloader.decoding = "async";
    const finishCommit = () => {
      if (!lightboxState.open || lightboxState.closing || lightboxState.token !== token) return;
      loadedOriginals.add(info.orig);
      if (info.origW && info.origH) {
        imgEl.width = info.origW;
        imgEl.height = info.origH;
      }
      imgEl.src = info.orig;
      imgEl.dataset.currentSrc = info.orig;
      showReadyStatusBadge();
    };
    preloader.onload = () => {
      if (typeof preloader.decode === "function") {
        preloader.decode().then(finishCommit, finishCommit);
      } else {
        finishCommit();
      }
    };
    preloader.onerror = () => {
      if (!lightboxState.open || lightboxState.closing || lightboxState.token !== token) return;
      statusEl.dataset.state = "error";
      statusEl.textContent = language === "zh" ? "原图加载失败" : "Original failed";
    };
    preloader.src = info.orig;
  };

  statusEl.dataset.state = "loading";

  const canStreamFetch =
    window.location.protocol !== "file:" &&
    typeof window.fetch === "function" &&
    typeof window.AbortController === "function";

  if (!canStreamFetch) {
    statusEl.textContent = fallbackLoadingText();
    commitWithDecode();
    return;
  }

  const controller = new AbortController();
  lightboxState.abortController = controller;
  statusEl.textContent = info.origBytes ? formatProgressText(info.origBytes, 0) : fallbackLoadingText();

  fetch(info.orig, { signal: controller.signal })
    .then((response) => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      if (!response.body || typeof response.body.getReader !== "function") {
        statusEl.textContent = fallbackLoadingText();
        return response.blob().then(() => {
          if (lightboxState.open && !lightboxState.closing && lightboxState.token === token) {
            commitWithDecode();
          }
        });
      }

      const total = Number(response.headers.get("content-length")) || info.origBytes || 0;
      const reader = response.body.getReader();
      let received = 0;

      const pump = () =>
        reader.read().then(({ done, value }) => {
          if (!lightboxState.open || lightboxState.closing || lightboxState.token !== token) {
            reader.cancel().catch(() => {});
            return;
          }
          if (done) {
            if (total > 0) {
              statusEl.textContent = formatProgressText(total, 100);
            }
            commitWithDecode();
            return;
          }
          received += value.byteLength;
          if (total > 0) {
            const pct = Math.min(99, Math.round((received / total) * 100));
            statusEl.textContent = formatProgressText(total, pct);
          } else {
            statusEl.textContent = fallbackLoadingText();
          }
          return pump();
        });

      return pump();
    })
    .catch((err) => {
      if (err && err.name === "AbortError") return;
      if (!lightboxState.open || lightboxState.closing || lightboxState.token !== token) return;
      statusEl.textContent = fallbackLoadingText();
      commitWithDecode();
    });
}

function syncLightboxMetaAndOriginal() {
  const item = activeLightboxItems[lightboxState.index];
  if (!item) return;

  const info = getImageInfo(item.orig);
  const total = activeLightboxItems.length;
  const currentNum = String(lightboxState.index + 1).padStart(2, "0");
  const totalNum = String(total).padStart(2, "0");
  const token = ++lightboxState.token;

  $("#lightbox-counter").textContent = `${currentNum} / ${totalNum}`;
  $("#lightbox-title").textContent = item.title;

  const specParts = [];
  if (info.origW && info.origH) specParts.push(`${info.origW} × ${info.origH}`);
  if (info.origBytes) specParts.push(formatFileSize(info.origBytes));
  $("#lightbox-specs").textContent = specParts.join(" · ");

  $("#lightbox-close").setAttribute("aria-label", language === "zh" ? "关闭预览" : "Close preview");
  $("#lightbox-prev").setAttribute("aria-label", language === "zh" ? "上一张" : "Previous photo");
  $("#lightbox-next").setAttribute("aria-label", language === "zh" ? "下一张" : "Next photo");

  updateLightboxArrowsLayout();
  const imgEl = getCurrentImage();
  loadCurrentOriginal(info, imgEl, token);
}

function rotateSlides(delta) {
  const prevSlide = getSlotSlide("prev");
  const currSlide = getSlotSlide("current");
  const nextSlide = getSlotSlide("next");
  if (!prevSlide || !currSlide || !nextSlide) return;

  if (delta > 0) {
    nextSlide.dataset.slot = "current";
    currSlide.dataset.slot = "prev";
    prevSlide.dataset.slot = "next";
  } else {
    prevSlide.dataset.slot = "current";
    currSlide.dataset.slot = "next";
    nextSlide.dataset.slot = "prev";
  }
}

function finishPendingSlideTransition() {
  if (typeof lightboxState.pendingSlideFinish === "function") {
    const fn = lightboxState.pendingSlideFinish;
    lightboxState.pendingSlideFinish = null;
    fn();
  }
}

function finishPendingOpenTransition() {
  if (typeof lightboxState.pendingOpenFinish === "function") {
    const fn = lightboxState.pendingOpenFinish;
    lightboxState.pendingOpenFinish = null;
    fn();
  }
}

function animateSlideBy(delta) {
  if (!lightboxState.open || lightboxState.closing || delta === 0) return;
  finishPendingOpenTransition();
  finishPendingSlideTransition();

  const nextIndex = lightboxState.index + delta;
  const track = $("#lightbox-track");
  const stage = $("#lightbox-stage");
  if (!track || !stage) return;

  if (nextIndex < 0 || nextIndex >= activeLightboxItems.length) {
    track.style.transition = prefersReducedMotion() ? "none" : `transform 240ms ${LIGHTBOX_EASE}`;
    track.style.transform = "translate3d(0, 0, 0)";
    return;
  }

  let completed = false;
  let onEnd = null;
  let fallbackTimer = null;

  const completeSwap = () => {
    if (completed) return;
    completed = true;
    if (onEnd) track.removeEventListener("transitionend", onEnd);
    if (fallbackTimer) clearTimeout(fallbackTimer);
    lightboxState.pendingSlideFinish = null;

    track.style.transition = "none";
    track.style.transform = "translate3d(0, 0, 0)";
    rotateSlides(delta);
    lightboxState.index = nextIndex;
    clearZoomCommitTimer();
    lightboxState.zoom = { scale: 1, committedScale: 1, baseW: 0, baseH: 0, panX: 0, panY: 0 };
    resetSlideInner(getSlotSlide("prev"));
    resetSlideInner(getSlotSlide("current"));
    resetSlideInner(getSlotSlide("next"));

    if (delta > 0) {
      populateSlot("next", nextIndex + 1);
    } else {
      populateSlot("prev", nextIndex - 1);
    }
    syncLightboxMetaAndOriginal();
  };

  if (prefersReducedMotion()) {
    completeSwap();
    return;
  }

  const distance = stage.clientWidth + SLIDE_GAP;
  onEnd = (event) => {
    if (event.target !== track || event.propertyName !== "transform") return;
    completeSwap();
  };
  fallbackTimer = setTimeout(completeSwap, 320);
  lightboxState.pendingSlideFinish = completeSwap;

  track.addEventListener("transitionend", onEnd);
  track.style.transition = `transform 280ms ${LIGHTBOX_EASE}`;
  track.style.transform = `translate3d(${-delta * distance}px, 0, 0)`;
}

function stepLightbox(delta) {
  animateSlideBy(delta);
}

function bindLightboxGestures(stage) {
  let mode = "idle";
  let startX = 0;
  let startY = 0;
  let lastX = 0;
  let lastY = 0;
  let lastTime = 0;
  let vx = 0;
  let vy = 0;
  let moved = false;

  let panStartX = 0;
  let panStartY = 0;

  let pinchStartDist = 0;
  let pinchStartScale = 1;
  let pinchStartPanX = 0;
  let pinchStartPanY = 0;
  let pinchMidX = 0;
  let pinchMidY = 0;

  let lastTap = { time: 0, x: 0, y: 0 };

  const getTouchDistance = (t1, t2) => Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
  const getTouchMidpoint = (t1, t2) => ({
    x: (t1.clientX + t2.clientX) / 2,
    y: (t1.clientY + t2.clientY) / 2,
  });

  const resetTemporaryDragVisuals = () => {
    const track = $("#lightbox-track");
    const backdrop = $("#lightbox-backdrop");
    if (track) {
      track.style.transition = "";
      track.style.transform = "translate3d(0, 0, 0)";
    }
    if (backdrop) {
      backdrop.style.transition = "";
      backdrop.style.opacity = "1";
    }
    setLightboxChromeOpacity("");
  };

  stage.addEventListener(
    "touchstart",
    (event) => {
      if (!lightboxState.open || lightboxState.closing) return;
      if (event.target.closest("button")) return;

      finishPendingOpenTransition();
      finishPendingSlideTransition();

      if (event.touches.length === 2) {
        if (mode === "swipe" || mode === "dismiss") {
          resetTemporaryDragVisuals();
          applyZoomTransform(lightboxState.zoom.scale, lightboxState.zoom.panX, lightboxState.zoom.panY, "");
        }
        mode = "pinch";
        moved = true;
        const [t1, t2] = event.touches;
        pinchStartDist = Math.max(1, getTouchDistance(t1, t2));
        const mid = getTouchMidpoint(t1, t2);
        pinchMidX = mid.x;
        pinchMidY = mid.y;
        pinchStartScale = lightboxState.zoom.scale;
        pinchStartPanX = lightboxState.zoom.panX;
        pinchStartPanY = lightboxState.zoom.panY;
        return;
      }

      if (event.touches.length === 1) {
        const t = event.touches[0];
        startX = lastX = t.clientX;
        startY = lastY = t.clientY;
        lastTime = performance.now();
        vx = 0;
        vy = 0;
        moved = false;

        if (isLightboxZoomed()) {
          mode = "pan";
          panStartX = lightboxState.zoom.panX;
          panStartY = lightboxState.zoom.panY;
        } else if (isViewportZoomed()) {
          mode = "ignore";
        } else {
          mode = "pending";
        }
      }
    },
    { passive: true }
  );

  stage.addEventListener(
    "touchmove",
    (event) => {
      if (!lightboxState.open || lightboxState.closing) return;

      if (mode === "pinch" && event.touches.length === 2) {
        event.preventDefault();
        const [t1, t2] = event.touches;
        const dist = getTouchDistance(t1, t2);
        const mid = getTouchMidpoint(t1, t2);
        const nextScale = clamp(pinchStartScale * (dist / pinchStartDist), 0.85, 5);
        const stageRect = stage.getBoundingClientRect();
        const cx = stageRect.left + stageRect.width / 2;
        const cy = stageRect.top + stageRect.height / 2;
        const ratio = nextScale / pinchStartScale;
        const nextPanX = mid.x - cx - (pinchMidX - cx - pinchStartPanX) * ratio;
        const nextPanY = mid.y - cy - (pinchMidY - cy - pinchStartPanY) * ratio;
        applyZoomTransform(nextScale, nextPanX, nextPanY, "none");
        return;
      }

      if (event.touches.length !== 1 || mode === "idle" || mode === "ignore") return;

      const t = event.touches[0];
      const now = performance.now();
      const dt = Math.max(1, now - lastTime);
      vx = (t.clientX - lastX) / dt;
      vy = (t.clientY - lastY) / dt;
      lastX = t.clientX;
      lastY = t.clientY;
      lastTime = now;

      const dx = t.clientX - startX;
      const dy = t.clientY - startY;

      if (mode === "pending") {
        if (Math.hypot(dx, dy) < 8) return;
        moved = true;
        if (isLightboxZoomed() || isViewportZoomed()) {
          mode = "ignore";
          return;
        }
        if (Math.abs(dx) >= Math.abs(dy)) {
          mode = "swipe";
        } else if (dy > 0) {
          mode = "dismiss";
        } else {
          mode = "ignore";
          return;
        }
      }

      if (mode === "swipe") {
        event.preventDefault();
        const track = $("#lightbox-track");
        if (!track) return;
        const atStart = lightboxState.index <= 0 && dx > 0;
        const atEnd = lightboxState.index >= activeLightboxItems.length - 1 && dx < 0;
        const offsetX = atStart || atEnd ? dx * 0.28 : dx;
        track.style.transition = "none";
        track.style.transform = `translate3d(${offsetX}px, 0, 0)`;
        return;
      }

      if (mode === "dismiss") {
        event.preventDefault();
        const inner = getCurrentInner();
        const backdrop = $("#lightbox-backdrop");
        const pullY = dy < 0 ? dy * 0.2 : dy;
        const progress = clamp(Math.max(0, pullY) / 340, 0, 1);
        const dragScale = Math.max(0.56, 1 - progress * 0.4);
        const backdropOpacity = Math.max(0.06, 1 - progress * 0.94);
        const chromeOpacity = Math.max(0, 1 - progress * 3.5);

        if (inner) {
          inner.style.transition = "none";
          inner.style.transform = `translate3d(${dx}px, ${pullY}px, 0) scale(${dragScale})`;
        }
        if (backdrop) {
          backdrop.style.transition = "none";
          backdrop.style.opacity = String(backdropOpacity);
        }
        setLightboxChromeOpacity(chromeOpacity, "none");
        return;
      }

      if (mode === "pan") {
        if (Math.hypot(dx, dy) >= 6) moved = true;
        event.preventDefault();
        const { maxX, maxY } = getZoomPanBounds(lightboxState.zoom.scale);
        const nextPanX = clamp(panStartX + dx, -maxX, maxX);
        const nextPanY = clamp(panStartY + dy, -maxY, maxY);
        applyZoomTransform(lightboxState.zoom.scale, nextPanX, nextPanY, "none");
      }
    },
    { passive: false }
  );

  const handleTouchFinish = (event) => {
    if (!lightboxState.open || lightboxState.closing) return;

    if (mode === "pinch" && event.touches.length === 1) {
      if (lightboxState.zoom.scale > 1.05) {
        commitZoomResolution();
        const t = event.touches[0];
        mode = "pan";
        startX = lastX = t.clientX;
        startY = lastY = t.clientY;
        panStartX = lightboxState.zoom.panX;
        panStartY = lightboxState.zoom.panY;
      } else {
        mode = "ignore";
        applyZoomTransform(1, 0, 0, `transform 240ms ${LIGHTBOX_EASE}`, true);
      }
      return;
    }

    if (event.touches.length > 0) return;

    if (mode === "pinch") {
      if (lightboxState.zoom.scale <= 1.05) {
        applyZoomTransform(1, 0, 0, `transform 240ms ${LIGHTBOX_EASE}`, true);
      } else {
        const { maxX, maxY } = getZoomPanBounds(lightboxState.zoom.scale);
        const clampedX = clamp(lightboxState.zoom.panX, -maxX, maxX);
        const clampedY = clamp(lightboxState.zoom.panY, -maxY, maxY);
        const needsPanClamp =
          Math.abs(clampedX - lightboxState.zoom.panX) > 1 ||
          Math.abs(clampedY - lightboxState.zoom.panY) > 1;
        applyZoomTransform(
          lightboxState.zoom.scale,
          clampedX,
          clampedY,
          needsPanClamp ? `transform 220ms ${LIGHTBOX_EASE}` : "none",
          true
        );
      }
    } else if (mode === "swipe") {
      const dx = lastX - startX;
      const stageW = stage.clientWidth || window.innerWidth;
      const passesThreshold = Math.abs(dx) > stageW * 0.22 || (Math.abs(dx) > 36 && Math.abs(vx) > 0.32);
      if (passesThreshold && dx < 0 && lightboxState.index < activeLightboxItems.length - 1) {
        animateSlideBy(1);
      } else if (passesThreshold && dx > 0 && lightboxState.index > 0) {
        animateSlideBy(-1);
      } else {
        const track = $("#lightbox-track");
        if (track) {
          track.style.transition = `transform 240ms ${LIGHTBOX_EASE}`;
          track.style.transform = "translate3d(0, 0, 0)";
        }
      }
    } else if (mode === "dismiss") {
      const dy = lastY - startY;
      const shouldDismiss = dy > 105 || (dy > 42 && vy > 0.42);
      if (shouldDismiss) {
        mode = "idle";
        closeLightbox();
        return;
      }
      const inner = getCurrentInner();
      const backdrop = $("#lightbox-backdrop");
      if (inner) {
        inner.style.transition = `transform 260ms ${LIGHTBOX_EASE}`;
        inner.style.transform = "";
      }
      if (backdrop) {
        backdrop.style.transition = `opacity 260ms ${LIGHTBOX_EASE}`;
        backdrop.style.opacity = "1";
      }
      setLightboxChromeOpacity("", "opacity 220ms ease");
    } else if ((mode === "pending" || mode === "pan") && !moved && event.type === "touchend" && event.target.closest(".lightbox-image")) {
      const now = performance.now();
      const isDoubleTap =
        now - lastTap.time < 280 && Math.hypot(startX - lastTap.x, startY - lastTap.y) < 30;
      if (isDoubleTap) {
        lastTap = { time: 0, x: 0, y: 0 };
        if (isLightboxZoomed()) {
          applyZoomTransform(1, 0, 0, `transform 260ms ${LIGHTBOX_EASE}`, true);
        } else {
          const targetScale = 2.5;
          const stageRect = stage.getBoundingClientRect();
          const cx = stageRect.left + stageRect.width / 2;
          const cy = stageRect.top + stageRect.height / 2;
          const { maxX, maxY } = getZoomPanBounds(targetScale);
          const targetPanX = clamp((cx - startX) * (targetScale - 1), -maxX, maxX);
          const targetPanY = clamp((cy - startY) * (targetScale - 1), -maxY, maxY);
          applyZoomTransform(targetScale, targetPanX, targetPanY, `transform 260ms ${LIGHTBOX_EASE}`, true);
        }
      } else {
        lastTap = { time: now, x: startX, y: startY };
      }
    }

    mode = "idle";
  };

  stage.addEventListener("touchend", handleTouchFinish, { passive: true });
  stage.addEventListener("touchcancel", handleTouchFinish, { passive: true });
}

function ensureLightboxDom() {
  let root = $("#photo-lightbox");
  if (root) return root;

  root = document.createElement("div");
  root.id = "photo-lightbox";
  root.className = "photo-lightbox";
  root.setAttribute("role", "dialog");
  root.setAttribute("aria-modal", "true");
  root.setAttribute("aria-hidden", "true");
  root.hidden = true;
  root.innerHTML = `
    <div class="lightbox-backdrop" id="lightbox-backdrop" aria-hidden="true"></div>
    <div class="lightbox-topbar" id="lightbox-topbar">
      <div class="lightbox-meta-group">
        <span class="lightbox-counter" id="lightbox-counter"></span>
        <span class="lightbox-status" id="lightbox-status"></span>
      </div>
      <button class="lightbox-icon-btn" id="lightbox-close" type="button" aria-label="关闭预览">×</button>
    </div>
    <div class="lightbox-stage" id="lightbox-stage">
      <div class="lightbox-track" id="lightbox-track">
        <div class="lightbox-slide" data-slot="prev">
          <div class="lightbox-slide-inner"><img class="lightbox-image" alt="" decoding="async" draggable="false" /></div>
        </div>
        <div class="lightbox-slide" data-slot="current">
          <div class="lightbox-slide-inner"><img class="lightbox-image" alt="" decoding="async" draggable="false" /></div>
        </div>
        <div class="lightbox-slide" data-slot="next">
          <div class="lightbox-slide-inner"><img class="lightbox-image" alt="" decoding="async" draggable="false" /></div>
        </div>
      </div>
      <button class="lightbox-nav lightbox-prev" id="lightbox-prev" type="button" aria-label="上一张">‹</button>
      <button class="lightbox-nav lightbox-next" id="lightbox-next" type="button" aria-label="下一张">›</button>
    </div>
    <div class="lightbox-bottombar" id="lightbox-bottombar">
      <div class="lightbox-caption">
        <strong id="lightbox-title"></strong>
        <span id="lightbox-specs"></span>
      </div>
    </div>
  `;
  document.body.appendChild(root);

  $("#lightbox-close").addEventListener("click", () => closeLightbox());
  $("#lightbox-prev").addEventListener("click", () => stepLightbox(-1));
  $("#lightbox-next").addEventListener("click", () => stepLightbox(1));

  root.addEventListener("click", (event) => {
    if (lightboxState.closing) return;
    const isEmptyCanvas =
      event.target === root ||
      event.target === $("#lightbox-backdrop") ||
      event.target === $("#lightbox-stage") ||
      event.target.classList.contains("lightbox-slide") ||
      event.target.classList.contains("lightbox-slide-inner");
    if (isEmptyCanvas) {
      closeLightbox();
    }
  });

  bindLightboxGestures($("#lightbox-stage"));
  const handleViewportResize = () => {
    if (!lightboxState.open) return;
    if (isLightboxZoomed()) {
      clearZoomCommitTimer();
      lightboxState.zoom = { scale: 1, committedScale: 1, baseW: 0, baseH: 0, panX: 0, panY: 0 };
      resetSlideInner(getCurrentSlide());
    } else {
      lightboxState.zoom.baseW = 0;
      lightboxState.zoom.baseH = 0;
    }
    updateLightboxArrowsLayout();
  };
  window.addEventListener("resize", handleViewportResize);
  window.addEventListener("orientationchange", handleViewportResize);

  return root;
}

function finalizeLightboxClose() {
  const root = $("#photo-lightbox");
  const backdrop = $("#lightbox-backdrop");
  const track = $("#lightbox-track");

  cancelOriginalFetch();
  clearZoomCommitTimer();
  finishPendingOpenTransition();
  finishPendingSlideTransition();
  document.querySelectorAll(".lightbox-hero-clone").forEach((el) => el.remove());
  lightboxState.open = false;
  lightboxState.closing = false;
  lightboxState.token += 1;
  lightboxState.zoom = { scale: 1, committedScale: 1, baseW: 0, baseH: 0, panX: 0, panY: 0 };

  if (track) {
    track.style.transition = "";
    track.style.transform = "";
  }
  if (backdrop) {
    backdrop.style.transition = "";
    backdrop.style.opacity = "";
  }
  setLightboxChromeOpacity("");
  ["prev", "current", "next"].forEach((slot) => {
    const slide = getSlotSlide(slot);
    if (!slide) return;
    resetSlideInner(slide);
    const img = slide.querySelector(".lightbox-image");
    if (img) img.style.visibility = "";
  });

  if (root) {
    root.hidden = true;
    root.setAttribute("aria-hidden", "true");
  }
  document.documentElement.classList.remove("lightbox-open");
  document.documentElement.style.removeProperty("--scrollbar-comp");

  if (lightboxState.lastFocused && typeof lightboxState.lastFocused.focus === "function") {
    lightboxState.lastFocused.focus({ preventScroll: true });
  }
  lightboxState.lastFocused = null;
}

function openLightbox(index) {
  if (!activeLightboxItems.length || lightboxState.closing) return;
  const root = ensureLightboxDom();
  const safeIndex = clamp(index, 0, activeLightboxItems.length - 1);
  const sourceImg = getThumbnailImgForIndex(safeIndex);
  const sourceRect = sourceImg ? sourceImg.getBoundingClientRect() : null;

  const scrollbarW = window.innerWidth - document.documentElement.clientWidth;
  if (scrollbarW > 0) {
    document.documentElement.style.setProperty("--scrollbar-comp", `${scrollbarW}px`);
  }

  lightboxState.lastFocused = document.activeElement;
  lightboxState.open = true;
  lightboxState.closing = false;
  lightboxState.index = safeIndex;
  clearZoomCommitTimer();
  lightboxState.zoom = { scale: 1, committedScale: 1, baseW: 0, baseH: 0, panX: 0, panY: 0 };

  const track = $("#lightbox-track");
  const backdrop = $("#lightbox-backdrop");
  if (track) {
    track.style.transition = "none";
    track.style.transform = "translate3d(0, 0, 0)";
  }

  populateSlot("prev", safeIndex - 1);
  populateSlot("current", safeIndex);
  populateSlot("next", safeIndex + 1);

  root.hidden = false;
  root.setAttribute("aria-hidden", "false");
  document.documentElement.classList.add("lightbox-open");

  syncLightboxMetaAndOriginal();

  const activeImg = getCurrentImage();
  const toRect = activeImg ? activeImg.getBoundingClientRect() : null;
  const canHeroOpen =
    !prefersReducedMotion() &&
    sourceImg &&
    isRectInViewport(sourceRect) &&
    toRect &&
    toRect.width > 0 &&
    toRect.height > 0;

  if (canHeroOpen) {
    const clone = document.createElement("img");
    clone.className = "lightbox-hero-clone";
    clone.src = activeImg.currentSrc || activeImg.src || sourceImg.currentSrc || sourceImg.src;
    clone.alt = "";
    clone.style.left = `${sourceRect.left}px`;
    clone.style.top = `${sourceRect.top}px`;
    clone.style.width = `${sourceRect.width}px`;
    clone.style.height = `${sourceRect.height}px`;
    const sourceRadius = parseFloat(getComputedStyle(sourceImg).borderRadius) || 0;
    clone.style.borderRadius = `${sourceRadius}px`;
    document.body.appendChild(clone);

    activeImg.style.visibility = "hidden";
    backdrop.style.transition = "none";
    backdrop.style.opacity = "0";
    setLightboxChromeOpacity(0, "none");

    const dx = toRect.left - sourceRect.left;
    const dy = toRect.top - sourceRect.top;
    const sx = toRect.width / sourceRect.width;
    const sy = toRect.height / sourceRect.height;
    const targetRadius = parseFloat(getComputedStyle(activeImg).borderRadius) || 6;

    let finished = false;
    let openTimer = null;
    const cleanupOpen = (event) => {
      if (event && event.type === "transitionend" && event.propertyName !== "transform") return;
      if (finished) return;
      finished = true;
      lightboxState.pendingOpenFinish = null;
      clone.removeEventListener("transitionend", cleanupOpen);
      if (openTimer) clearTimeout(openTimer);
      clone.remove();
      if (activeImg) activeImg.style.visibility = "";
      if (backdrop) {
        backdrop.style.transition = "";
        backdrop.style.opacity = "1";
      }
      setLightboxChromeOpacity("", "");
    };
    lightboxState.pendingOpenFinish = cleanupOpen;
    openTimer = setTimeout(cleanupOpen, 320);
    clone.addEventListener("transitionend", cleanupOpen);

    requestAnimationFrame(() => {
      clone.getBoundingClientRect();
      clone.style.transition = `transform 260ms ${LIGHTBOX_EASE}, border-radius 260ms ${LIGHTBOX_EASE}`;
      clone.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`;
      clone.style.borderRadius = `${targetRadius / Math.max(0.1, sx)}px`;
      backdrop.style.transition = `opacity 260ms ${LIGHTBOX_EASE}`;
      backdrop.style.opacity = "1";
      setLightboxChromeOpacity(1, `opacity 220ms ease 40ms`);
    });
  } else if (backdrop) {
    backdrop.style.transition = "";
    backdrop.style.opacity = "1";
    setLightboxChromeOpacity("");
  }

  $("#lightbox-close").focus({ preventScroll: true });
}

function closeLightbox(options = {}) {
  if (!lightboxState.open || lightboxState.closing) return;
  if (options.immediate || prefersReducedMotion()) {
    finalizeLightboxClose();
    return;
  }

  finishPendingOpenTransition();
  finishPendingSlideTransition();
  clearZoomCommitTimer();
  cancelOriginalFetch();
  lightboxState.closing = true;
  lightboxState.token += 1;

  const backdrop = $("#lightbox-backdrop");
  const activeImg = getCurrentImage();
  const inner = getCurrentInner();
  const fromRect = activeImg ? activeImg.getBoundingClientRect() : null;
  const targetImg = getThumbnailImgForIndex(lightboxState.index);
  const targetRect = targetImg ? targetImg.getBoundingClientRect() : null;

  const canHeroClose =
    Boolean(fromRect && fromRect.width > 0 && fromRect.height > 0) &&
    Boolean(targetImg && targetRect && isRectInViewport(targetRect));

  setLightboxChromeOpacity(0, "opacity 140ms ease");

  if (canHeroClose) {
    const clone = document.createElement("img");
    clone.className = "lightbox-hero-clone";
    clone.src = activeImg.currentSrc || activeImg.src;
    clone.alt = "";
    clone.style.left = `${fromRect.left}px`;
    clone.style.top = `${fromRect.top}px`;
    clone.style.width = `${fromRect.width}px`;
    clone.style.height = `${fromRect.height}px`;
    const fromRadius = parseFloat(getComputedStyle(activeImg).borderRadius) || 6;
    clone.style.borderRadius = `${fromRadius}px`;
    document.body.appendChild(clone);

    activeImg.style.visibility = "hidden";
    targetImg.style.visibility = "hidden";

    const dx = targetRect.left - fromRect.left;
    const dy = targetRect.top - fromRect.top;
    const sx = targetRect.width / fromRect.width;
    const sy = targetRect.height / fromRect.height;
    const targetRadius = parseFloat(getComputedStyle(targetImg).borderRadius) || 0;

    let done = false;
    let closeTimer = null;
    const cleanupClose = (event) => {
      if (event && event.type === "transitionend" && event.propertyName !== "transform") return;
      if (done) return;
      done = true;
      clone.removeEventListener("transitionend", cleanupClose);
      if (closeTimer) clearTimeout(closeTimer);
      targetImg.style.visibility = "";
      clone.remove();
      finalizeLightboxClose();
    };
    closeTimer = setTimeout(cleanupClose, 340);
    clone.addEventListener("transitionend", cleanupClose);

    requestAnimationFrame(() => {
      clone.getBoundingClientRect();
      clone.style.transition = `transform 290ms ${LIGHTBOX_EASE}, border-radius 290ms ${LIGHTBOX_EASE}`;
      clone.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`;
      clone.style.borderRadius = `${targetRadius / Math.max(0.1, Math.min(sx, sy))}px`;
      if (backdrop) {
        backdrop.style.transition = `opacity 290ms ${LIGHTBOX_EASE}`;
        backdrop.style.opacity = "0";
      }
    });
    return;
  }

  let done = false;
  const finishFallback = () => {
    if (done) return;
    done = true;
    clearTimeout(fallbackTimer);
    finalizeLightboxClose();
  };
  const fallbackTimer = setTimeout(finishFallback, 260);

  if (backdrop) {
    backdrop.style.transition = `opacity 240ms ${LIGHTBOX_EASE}`;
    backdrop.style.opacity = "0";
  }
  if (inner) {
    const currentTransform = inner.style.transform && inner.style.transform !== "none" ? `${inner.style.transform} ` : "";
    inner.style.transition = `transform 240ms ${LIGHTBOX_EASE}, opacity 220ms ease`;
    inner.style.transform = `${currentTransform}scale(0.86)`;
    inner.style.opacity = "0";
  }
}

function getRoute() {
  const raw = window.location.hash.replace(/^#/, "") || "home";
  const [name, id] = raw.split("/");
  return { name, id };
}

function render() {
  closeLightbox({ immediate: true });
  const route = getRoute();
  const main = $("#main-content");
  const templates = {
    home: renderHome,
    blog: renderBlog,
    photos: renderPhotos,
  };

  if (route.name === "post") {
    main.innerHTML = renderPost(route.id);
  } else if (route.name === "photo-story") {
    main.innerHTML = renderPhotoStory(route.id);
  } else {
    main.innerHTML = (templates[route.name] || renderNotFound)();
  }

  document.querySelectorAll("[data-nav]").forEach((link) => {
    const active = link.dataset.nav === (route.name === "post" ? "blog" : route.name === "photo-story" ? "photos" : route.name);
    if (active) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
  document.title = route.name === "home" ? "一页之间 · 个人博客" : `${route.name === "post" ? posts[route.id]?.title[language] || "Blog" : route.name === "photo-story" ? photoStories[route.id]?.title[language] || "Photos" : route.name} · 一页之间`;
  window.scrollTo({ top: 0, behavior: "instant" });
}

function applyTheme() {
  const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const effectiveTheme = theme === "system" ? (systemPrefersDark ? "dark" : "light") : theme;
  const labels = {
    zh: { light: "浅色", dark: "深色", system: "系统" },
    en: { light: "Light", dark: "Dark", system: "System" },
  };
  document.documentElement.dataset.theme = effectiveTheme;
  $("#theme-label").textContent = labels[language][theme];
  $("#theme-toggle").setAttribute("aria-label", language === "zh" ? `当前主题：${labels.zh[theme]}，点击切换` : `Current theme: ${labels.en[theme]}. Click to switch.`);
  localStorage.setItem("journal-theme", theme);
}

function applyLanguage() {
  $("#translate-label").textContent = language === "zh" ? "English" : "中文";
  localStorage.setItem("journal-language", language);
  render();
  applyTheme();
}

$("#main-content").addEventListener("click", (event) => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
  const trigger = event.target.closest("a.photo-zoom-link[data-lightbox-index]");
  if (!trigger) return;
  const index = Number(trigger.dataset.lightboxIndex);
  if (Number.isNaN(index)) return;
  event.preventDefault();
  openLightbox(index);
});

document.addEventListener("keydown", (event) => {
  if (!lightboxState.open) return;
  if (event.key === "Escape") {
    event.preventDefault();
    closeLightbox();
  } else if (event.key === "ArrowLeft") {
    event.preventDefault();
    stepLightbox(-1);
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    stepLightbox(1);
  }
});

$("#theme-toggle").addEventListener("click", () => {
  theme = themeModes[(themeModes.indexOf(theme) + 1) % themeModes.length];
  applyTheme();
});

const systemThemeQuery = window.matchMedia("(prefers-color-scheme: dark)");
const handleSystemThemeChange = () => {
  if (theme === "system") applyTheme();
};
if (typeof systemThemeQuery.addEventListener === "function") {
  systemThemeQuery.addEventListener("change", handleSystemThemeChange);
} else if (typeof systemThemeQuery.addListener === "function") {
  systemThemeQuery.addListener(handleSystemThemeChange);
}

$("#translate-toggle").addEventListener("click", () => {
  language = language === "zh" ? "en" : "zh";
  applyLanguage();
});

window.addEventListener("hashchange", render);
$("#current-year").textContent = new Date().getFullYear();
applyTheme();
render();
