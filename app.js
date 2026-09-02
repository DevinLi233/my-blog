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

function renderHome() {
  return `
    <section class="hero-section" aria-labelledby="home-title">
      <p class="eyebrow">${language === "zh" ? "欢迎来到我的一页之间" : "WELCOME TO MY JOURNAL"}</p>
      <h1 class="hero-title" id="home-title">${language === "zh" ? "和舒适圈说再见吧" : "Say goodbye to the comfort zone"}</h1>
      <p class="hero-lede">${language === "zh" ? "欢迎！同时也欢迎我自己！阴差阳错，终于迎来属于自己的第一个博客网站，感慨我也有能力搭上时代的列车，滚滚向前又迈进一步。\n<br><br><strong>今天也是世界反法西斯战争胜利纪念日，我也有个梦想，那就是世界和平！人民万岁！</strong>" : "Welcome—and welcome to myself. Somehow, I finally arrived at my first blog. It feels good to climb aboard the moving train of this era and take one more step forward.<br><br><strong>Today is also a day to remember the victory over fascism. I have a dream too: world peace. Long live the people.</strong>"}</p>
      <figure class="hero-figure">
        <img src="${images.earth}" alt="从舷窗望向地球的高清照片" fetchpriority="high" />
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
      ${photos.map((photo) => `
        <figure class="photo-card">
          <a href="#photo-story/${photo.story}">
            <img src="${photo.image}" alt="${photo.title[language]}" loading="lazy" />
            <figcaption><strong>${photo.title[language]}</strong></figcaption>
          </a>
        </figure>
      `).join("")}
    </section>
  `;
}

function renderPost(id) {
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
  if (!story) return renderNotFound();

  return `
    <article class="photo-story-page">
      <a class="article-back" href="#photos">← ${language === "zh" ? "返回照片墙" : "Back to photos"}</a>
      <header class="article-header">
        <p class="eyebrow">PHOTO STORY · ${String(story.gallery.length + 1).padStart(2, "0")} ${language === "zh" ? "张照片" : "images"}</p>
        <h1 class="article-title">${story.title[language]}</h1>
        <p class="page-lede">${story.intro[language]}</p>
      </header>
      <figure class="story-cover"><img src="${story.cover}" alt="${story.title[language]}" /></figure>
      ${story.gallery.length ? `<div class="story-gallery">${story.gallery.map((image, index) => `<img src="${image}" alt="${story.title[language]} · ${index + 2}" loading="lazy" />`).join("")}</div>` : `<p class="story-empty">${language === "zh" ? "照片集整理中，当前先保留封面。" : "This photo set is being prepared. For now, the cover remains."}</p>`}
      <a class="story-link" href="#photos">${language === "zh" ? "继续浏览全部照片 →" : "Browse all photos →"}</a>
    </article>
  `;
}

function renderNotFound() {
  return `
    <section class="empty-page">
      <p class="eyebrow">404</p>
      <h1 class="page-title">${language === "zh" ? "这一页还没被写下" : "This page is not written yet"}</h1>
      <a class="story-link" href="#home">${language === "zh" ? "回到首页 →" : "Return home →"}</a>
    </section>
  `;
}

function getRoute() {
  const raw = window.location.hash.replace(/^#/, "") || "home";
  const [name, id] = raw.split("/");
  return { name, id };
}

function render() {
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
    link.toggleAttribute("aria-current", active);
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
