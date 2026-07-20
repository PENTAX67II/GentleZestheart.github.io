import { SITE_CONFIG, PHOTO_DATA } from "./config.js";
import { UIRenderer } from "./ui-render.js";

let galleryWrap;
let activeCategory = "all";
let lazyObserver = null;

// 排序工具：根据 SITE_CONFIG.gallery.photoSortMode 返回排序后的照片数组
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
    case "default":
    default:
      return arr;
  }
}

// 获取当前分类数据（已排序）
function getFilteredAndSortedData() {
  const filtered = activeCategory === "all"
    ? PHOTO_DATA
    : PHOTO_DATA.filter(item => item.category === activeCategory);
  return sortPhotos(filtered);
}

// 初始化首页页面结构
function initGallery() {
  // 新版首页结构：欢迎页 → 摄影历程 → 分区入口 → 联系方式 → 页脚
  // 不再展示重复的 "My Photo Gallery" 标题和分区选择
  document.body.innerHTML = `
    ${UIRenderer.renderWelcomeHero()}
    ${UIRenderer.renderJourneySection()}
    ${UIRenderer.renderCategoryEntry()}
    ${UIRenderer.renderHeader()}
    ${UIRenderer.renderContactSection()}
    ${UIRenderer.renderFooter()}
  `;

  // 开启悬浮缩放
  if (SITE_CONFIG.gallery.enableHoverScale) {
    document.body.setAttribute("data-enable-scale", "true");
  }

  // 更新页面标题
  document.title = SITE_CONFIG.site.title;

  galleryWrap = document.querySelector(".gallery-wrap");

  bindHeroEvents();
  bindFilterEvent();
  bindCardClickEvent();
  bindContactCopyEvent();
  if (galleryWrap) {
    renderPhotoList();
  }
  initLazyLoad();
}

// 欢迎页按钮事件：点击后平滑滚动到下一个区域（摄影历程或分区入口）
function bindHeroEvents() {
  const ctaBtn = document.getElementById("welcomeCtaBtn");
  if (ctaBtn) {
    ctaBtn.addEventListener("click", () => {
      const journeySection = document.querySelector(".journey-section");
      const entrySection = document.querySelector(".category-entry-section");
      const contactSection = document.querySelector(".contact-section");
      const target = journeySection || entrySection || contactSection;
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  }
}

// 根据分类渲染作品列表（保留以防后续启用 gallery-wrap）
function renderPhotoList() {
  galleryWrap.innerHTML = "";
  const sortedData = getFilteredAndSortedData();
  sortedData.forEach(item => {
    galleryWrap.innerHTML += UIRenderer.renderPhotoCard(item, true);
  });
}

// 分类筛选点击事件
function bindFilterEvent() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  if (!filterBtns.length) return;
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.dataset.cat;
      renderPhotoList();
      initLazyLoad();
    });
  });
  // 默认选中全部
  const allBtn = document.querySelector('[data-cat="all"]');
  if (allBtn) allBtn.classList.add("active");
}

// 卡片点击事件：跳转到照片详情页
function bindCardClickEvent() {
  document.addEventListener("click", e => {
    const card = e.target.closest(".photo-card[data-photo-id]");
    if (card) {
      const photoId = card.dataset.photoId;
      const category = card.dataset.category;
      if (photoId) {
        window.location.href = `photo.html?id=${photoId}&cat=${category || ""}`;
      }
    }
  });
}

// 联系方式复制功能事件
function bindContactCopyEvent() {
  document.addEventListener("click", e => {
    const contactItem = e.target.closest('[data-action="copy"]');
    if (contactItem) {
      const copyText = contactItem.dataset.copyText;
      if (copyText) {
        navigator.clipboard.writeText(copyText).then(() => {
          showCopyToast();
        }).catch(() => {
          const textarea = document.createElement("textarea");
          textarea.value = copyText;
          document.body.appendChild(textarea);
          textarea.select();
          document.execCommand("copy");
          document.body.removeChild(textarea);
          showCopyToast();
        });
      }
    }
  });
}

// 显示复制成功提示
function showCopyToast() {
  let toast = document.getElementById("copy-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "copy-toast";
    toast.className = "copy-toast";
    toast.textContent = "已复制到剪贴板";
    document.body.appendChild(toast);
  }
  toast.classList.remove("show");
  void toast.offsetWidth;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 2000);
}

// 图片懒加载（同时覆盖 journey 内浮动穿插图和 gallery 卡片）
function initLazyLoad() {
  if (lazyObserver) {
    lazyObserver.disconnect();
  }
  const lazyImgs = document.querySelectorAll(".lazy-load");
  if (!lazyImgs.length) return;

  lazyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        const src = img.dataset.src;
        if (src) {
          img.src = src;
        }
        img.classList.remove("lazy-load");
        lazyObserver.unobserve(img);
      }
    });
  });
  lazyImgs.forEach(img => lazyObserver.observe(img));
}

// 启动画廊
initGallery();
