import { SITE_CONFIG, PHOTO_DATA, CATEGORY_LIST } from "./config.js";
import { UIRenderer } from "./ui-render.js";

// 解析 URL 参数
function getQueryParam(key) {
  const params = new URLSearchParams(window.location.search);
  return params.get(key);
}

let galleryWrap;
let currentCategory = "all";
let lazyObserver = null;

// 排序工具
function sortPhotos(photoList) {
  const mode = SITE_CONFIG.gallery.photoSortMode || "default";
  const arr = [...photoList];
  switch (mode) {
    case "custom":
      return arr.sort((a, b) => {
        const sa = typeof a.sortOrder === "number" ? a.sortOrder : a.id;
        const sb = typeof b.sortOrder === "number" ? b.sortOrder : b.id;
        return sa - sb;
      });
    case "year_desc":
      return arr.sort((a, b) => Number(b.year || 0) - Number(a.year || 0));
    case "year_asc":
      return arr.sort((a, b) => Number(a.year || 0) - Number(b.year || 0));
    default:
      return arr;
  }
}

function getSortedCategoryData() {
  const filtered = currentCategory === "all"
    ? PHOTO_DATA
    : PHOTO_DATA.filter(item => item.category === currentCategory);
  return sortPhotos(filtered);
}

function getCategoryInfo(catKey) {
  const catLabel = CATEGORY_LIST.find(c => c.key === catKey);
  const entry = SITE_CONFIG.categoryEntry.entries[catKey] || {};
  return {
    key: catKey,
    label: entry.displayName || (catLabel ? catLabel.label : catKey),
    intro: entry.intro || "",
    coverImage: entry.coverImage || ""
  };
}

function initCategoryPage() {
  currentCategory = getQueryParam("cat") || "all";
  const catInfo = getCategoryInfo(currentCategory);
  const gallery = SITE_CONFIG.gallery;
  const cfgImgBase = gallery.configImageBasePath || gallery.imageBasePath;

  const headerStyle = catInfo.coverImage
    ? `background-image: url('${cfgImgBase}${catInfo.coverImage}'); background-size: cover; background-position: center;`
    : "";

  document.body.innerHTML = `
    <nav class="page-nav">
      <a href="index.html" class="nav-back">← 返回首页</a>
      <span class="nav-crumb">${SITE_CONFIG.site.title} / ${catInfo.label}</span>
    </nav>

    <header class="category-hero" style="${headerStyle}">
      <div class="category-hero-overlay"></div>
      <div class="category-hero-content">
        <h1 class="category-title">${catInfo.label}</h1>
        ${catInfo.intro ? `<p class="category-intro">${catInfo.intro}</p>` : ""}
        <p class="category-count">共 ${getSortedCategoryData().length} 张作品</p>
      </div>
    </header>

    <main class="container">
      <div class="gallery-wrap"></div>
    </main>

    ${UIRenderer.renderFooter()}
  `;

  if (SITE_CONFIG.gallery.enableHoverScale) {
    document.body.setAttribute("data-enable-scale", "true");
  }
  document.title = `${catInfo.label} - ${SITE_CONFIG.site.title}`;

  galleryWrap = document.querySelector(".gallery-wrap");
  bindCardClickEvent();
  renderPhotoList();
  initLazyLoad();
}

function renderPhotoList() {
  galleryWrap.innerHTML = "";
  const sortedData = getSortedCategoryData();
  if (sortedData.length === 0) {
    galleryWrap.innerHTML = `<div class="empty-state"><p>该分区暂无作品</p><a href="index.html">返回首页</a></div>`;
    return;
  }
  sortedData.forEach(item => {
    galleryWrap.innerHTML += UIRenderer.renderPhotoCard(item, true);
  });
}

function bindCardClickEvent() {
  document.addEventListener("click", e => {
    const card = e.target.closest(".photo-card[data-photo-id]");
    if (card) {
      const photoId = card.dataset.photoId;
      const category = card.dataset.category;
      if (photoId) {
        window.location.href = `photo.html?id=${photoId}&cat=${category || currentCategory}`;
      }
    }
  });
}

function initLazyLoad() {
  if (lazyObserver) lazyObserver.disconnect();
  const lazyImgs = document.querySelectorAll(".lazy-load");
  if (!lazyImgs.length) return;

  lazyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) img.src = img.dataset.src;
        img.classList.remove("lazy-load");
        lazyObserver.unobserve(img);
      }
    });
  });
  lazyImgs.forEach(img => lazyObserver.observe(img));
}

initCategoryPage();
