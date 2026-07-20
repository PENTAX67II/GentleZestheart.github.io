import { SITE_CONFIG, PHOTO_DATA, CATEGORY_LIST } from "./config.js";

// 解析 URL 参数
function getQueryParam(key) {
  const params = new URLSearchParams(window.location.search);
  return params.get(key);
}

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

function getCategoryInfo(catKey) {
  const catLabel = CATEGORY_LIST.find(c => c.key === catKey);
  const entry = SITE_CONFIG.categoryEntry.entries[catKey] || {};
  return {
    key: catKey,
    label: entry.displayName || (catLabel ? catLabel.label : catKey)
  };
}

function initPhotoPage() {
  const photoId = Number(getQueryParam("id"));
  const catKey = getQueryParam("cat") || "";

  if (!photoId) {
    renderError("未指定照片 ID");
    return;
  }

  const photo = PHOTO_DATA.find(p => p.id === photoId);
  if (!photo) {
    renderError("未找到对应的照片");
    return;
  }

  const imgBase = SITE_CONFIG.gallery.imageBasePath;
  const catInfo = getCategoryInfo(photo.category);

  // 计算上一张/下一张（同分类内或全部范围内按自定义排序）
  const pool = catKey
    ? PHOTO_DATA.filter(p => p.category === catKey)
    : PHOTO_DATA;
  const sortedPool = sortPhotos(pool);
  const currentIdx = sortedPool.findIndex(p => p.id === photoId);
  const prevPhoto = currentIdx > 0 ? sortedPool[currentIdx - 1] : null;
  const nextPhoto = currentIdx >= 0 && currentIdx < sortedPool.length - 1 ? sortedPool[currentIdx + 1] : null;

  const fullImageUrl = `${imgBase}${photo.src}`;

  document.body.innerHTML = `
    <nav class="page-nav">
      <a href="${catKey ? `category.html?cat=${catKey}` : "index.html"}" class="nav-back">
        ← 返回${catKey ? `${catInfo.label}` : "首页"}
      </a>
      ${catKey ? `<a href="index.html" class="nav-home">首页</a>` : ""}
    </nav>

    <main class="photo-detail-container">
      <div class="photo-detail-img-wrap">
        <img class="photo-detail-img" src="${fullImageUrl}" alt="${photo.name}">
      </div>

      <div class="photo-detail-info">
        <div class="photo-detail-meta">
          <a href="category.html?cat=${photo.category}" class="photo-detail-cat-tag">${catInfo.label}</a>
          <span class="photo-detail-year">${photo.year || ""}</span>
        </div>

        <h1 class="photo-detail-title">${photo.name}</h1>

        ${photo.desc ? `<p class="photo-detail-desc">${photo.desc}</p>` : ""}

        <div class="photo-detail-detail">
          ${photo.detail
            ? photo.detail.split("\n").map(line => `<p>${line}</p>`).join("")
            : `<p style="opacity:.6;">（暂未添加详细说明，可在 config.js 的 PHOTO_DATA 中为该照片补充 detail 字段）</p>`
          }
        </div>

        <div class="photo-detail-nav">
          ${prevPhoto
            ? `<a class="detail-nav-btn prev" href="photo.html?id=${prevPhoto.id}&cat=${catKey || prevPhoto.category}">
                 <span class="nav-label">← 上一张</span>
                 <span class="nav-title">${prevPhoto.name}</span>
               </a>`
            : `<div class="detail-nav-btn disabled"><span class="nav-label">已是第一张</span></div>`
          }
          ${nextPhoto
            ? `<a class="detail-nav-btn next" href="photo.html?id=${nextPhoto.id}&cat=${catKey || nextPhoto.category}">
                 <span class="nav-label">下一张 →</span>
                 <span class="nav-title">${nextPhoto.name}</span>
               </a>`
            : `<div class="detail-nav-btn disabled right"><span class="nav-label">已是最后一张</span></div>`
          }
        </div>
      </div>
    </main>

    <footer class="site-footer ui-footer-slot">
      <p>© ${SITE_CONFIG.site.copyright} | Made with VSCode</p>
    </footer>
  `;

  document.title = `${photo.name} - ${SITE_CONFIG.site.title}`;
}

function renderError(message) {
  document.body.innerHTML = `
    <nav class="page-nav">
      <a href="index.html" class="nav-back">← 返回首页</a>
    </nav>
    <div class="error-page">
      <h2>出错啦</h2>
      <p>${message}</p>
      <a href="index.html" class="nav-back">返回首页</a>
    </div>
  `;
}

initPhotoPage();
