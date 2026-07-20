import { SITE_CONFIG, CATEGORY_LIST } from "./config.js";

/**
 * UI渲染顶层入口，预留自定义组件覆盖接口
 * 未来个性化UI：新建custom-ui.js，重写对应渲染函数并注入此处
 */
export const UIRenderer = {
  //渲染页面头部
  renderHeader() {
    if (!SITE_CONFIG.uiLayout.showHeader) return "";
    return `
      <header class="site-header ui-header-slot">
        <h1 class="site-title">${SITE_CONFIG.site.title}</h1>
        <p class="site-sub">${SITE_CONFIG.site.description}</p>
      </header>
    `;
  },

  //渲染分类筛选栏
  renderFilterBar() {
    if (!SITE_CONFIG.uiLayout.showCategoryFilter) return "";
    let filterBtns = "";
    CATEGORY_LIST.forEach(cat => {
      filterBtns += `<button class="filter-btn" data-cat="${cat.key}">${cat.label}</button>`;
    });
    return `<div class="filter-container ui-filter-slot">${filterBtns}</div>`;
  },

  //单张摄影卡片模板
  renderPhotoCard(item, clickable = true) {
    const showDesc = SITE_CONFIG.uiLayout.showPhotoDesc;
    const clickAttr = clickable
      ? `data-photo-id="${item.id}" style="cursor:pointer;"`
      : "";
    const photoBase = SITE_CONFIG.gallery.photoBasePath || SITE_CONFIG.gallery.imageBasePath;
    return `
      <div class="photo-card ui-card-slot" data-category="${item.category}" data-id="${item.id}" ${clickAttr}>
        <div class="photo-wrap">
          <img 
            class="photo-img lazy-load" 
            data-src="${photoBase}${item.src}" 
            alt="${item.name}"
          >
        </div>
        ${showDesc ? `
          <div class="photo-info ui-card-info-slot">
            <h3>${item.name}</h3>
            <span>${item.desc} · ${item.year}</span>
          </div>
        ` : ""}
      </div>
    `;
  },

  // 大图预览弹窗插槽
  renderLightbox() {
    if (!SITE_CONFIG.gallery.enableLightbox) return "";
    return `
      <div class="lightbox ui-lightbox-slot">
        <button class="lightbox-close">×</button>
        <img class="lightbox-img" src="" alt="">
      </div>
    `;
  },

  //页脚渲染插槽
  renderFooter() {
    if (!SITE_CONFIG.uiLayout.showFooter) return "";
    return `
      <footer class="site-footer ui-footer-slot">
        <p>© ${SITE_CONFIG.site.copyright} | Made with VSCode</p>
      </footer>
    `;
  },

  //========== 首页新增模块 ==========//

  //首屏欢迎页（Hero）—— 背景图与纯黑背景堆叠，均做浮现处理
  renderWelcomeHero() {
    if (!SITE_CONFIG.uiLayout.showWelcomeHero) return "";
    const { welcome, gallery } = SITE_CONFIG;
    const cfgImgBase = gallery.configImageBasePath || gallery.imageBasePath;

    // 背景图：如果配置了 heroBgImage，就单独用层堆叠在纯黑背景之上
    const hasBgImg = welcome.heroBgImage && welcome.heroBgImage.trim() !== "";
    const bgImgHtml = hasBgImg
      ? `<div class="welcome-hero-bgimg" style="background-image: url('${cfgImgBase}${welcome.heroBgImage}');"></div>`
      : "";

    return `
      <section class="welcome-hero ui-hero-slot">
        <!-- 第1层：纯黑背景（默认堆叠） -->
        <div class="welcome-hero-basebg"></div>
        <!-- 第2层：用户上传的背景照片（浮现动效） -->
        ${bgImgHtml}
        <!-- 第3层：渐变遮罩，保证文字可读 -->
        <div class="welcome-hero-overlay"></div>
        <!-- 第4层：文字内容（保留原浮现效果） -->
        <div class="welcome-hero-content">
          <h1 class="welcome-title">${welcome.heroTitle}</h1>
          <p class="welcome-subtitle">${welcome.heroSubtitle}</p>
          <button class="welcome-cta" id="welcomeCtaBtn">${welcome.ctaButtonText}</button>
        </div>
        <div class="welcome-scroll-hint">
          <span>${welcome.scrollHint}</span>
          <div class="scroll-arrow"></div>
        </div>
      </section>
    `;
  },

  //摄影历程与心得分区（文字环绕图片 + 全区域自定义背景）
  renderJourneySection() {
    if (!SITE_CONFIG.uiLayout.showJourney) return "";
    const { journey, gallery } = SITE_CONFIG;
    const cfgImgBase = gallery.configImageBasePath || gallery.imageBasePath;

    // 全区域自定义背景
    const hasBg = journey.sectionBgImage && journey.sectionBgImage.trim() !== "";
    const bgStyle = hasBg
      ? `background-image: url('${cfgImgBase}${journey.sectionBgImage}');`
      : "";

    let storiesHtml = "";
    journey.stories.forEach(story => {
      const hasImage = story.featureImage && story.featureImage.trim() !== "";
      const imgHtml = hasImage
        ? `<img
             class="journey-float-img lazy-load img-float-${story.imagePosition || "right"}"
             data-src="${cfgImgBase}${story.featureImage}"
             alt="${story.title}"
           >`
        : "";

      storiesHtml += `
        <article class="journey-story-wrap ${hasImage ? "has-float-img" : "no-img"}">
          <h3 class="journey-story-title">${story.title}</h3>
          ${imgHtml}
          <div class="journey-story-body">
            ${story.content.split("\n").map(p => `<p>${p}</p>`).join("")}
          </div>
          <div style="clear:both;"></div>
        </article>
      `;
    });

    return `
      <section class="journey-section ui-journey-slot" style="${bgStyle}">
        <!-- 背景遮罩层，保证文字可读（避免背景太亮/太暗） -->
        <div class="journey-section-bgcover"></div>
        <div class="journey-inner">
          <div class="journey-header">
            <h2 class="journey-section-title">${journey.sectionTitle}</h2>
            <p class="journey-section-sub">${journey.sectionSubtitle}</p>
          </div>
          <div class="journey-stories-wrap">
            ${storiesHtml}
          </div>
        </div>
      </section>
    `;
  },

  //首页底部分区入口
  renderCategoryEntry() {
    if (!SITE_CONFIG.uiLayout.showCategoryEntry) return "";
    const { categoryEntry, gallery } = SITE_CONFIG;
    const cfgImgBase = gallery.configImageBasePath || gallery.imageBasePath;

    let entriesHtml = "";
    CATEGORY_LIST.filter(c => c.key !== "all").forEach(cat => {
      const entry = categoryEntry.entries[cat.key] || {};
      const coverImage = entry.coverImage || "";
      const intro = entry.intro || "";
      const displayName = entry.displayName || cat.label;
      const bgStyle = coverImage
        ? `background-image: url('${cfgImgBase}${coverImage}');`
        : "background-color: #333;";
      entriesHtml += `
        <a class="category-entry-card" href="category.html?cat=${cat.key}" data-cat="${cat.key}">
          <div class="category-entry-bg" style="${bgStyle}"></div>
          <div class="category-entry-overlay"></div>
          <div class="category-entry-content">
            <h3 class="category-entry-name">${displayName}</h3>
            <p class="category-entry-intro">${intro}</p>
            <span class="category-entry-link">进入查看 →</span>
          </div>
        </a>
      `;
    });

    return `
      <section class="category-entry-section ui-cat-entry-slot">
        <div class="category-entry-header">
          <h2 class="category-entry-title">${categoryEntry.sectionTitle}</h2>
          <p class="category-entry-sub">${categoryEntry.sectionSubtitle}</p>
        </div>
        <div class="category-entry-grid">
          ${entriesHtml}
        </div>
      </section>
    `;
  },

  //【新增】页脚联系方式区块（邮箱、抖音、微博、小红书等）
  renderContactSection() {
    if (!SITE_CONFIG.uiLayout.showContact) return "";
    const { contact } = SITE_CONFIG;
    const items = [];

    if (contact.email && contact.email.trim()) {
      items.push({
        label: "邮箱",
        icon: "✉",
        value: contact.email,
        href: null,
        action: "copy",
        copyText: contact.email
      });
    }
    if (contact.weibo && contact.weibo.trim()) {
      const wbValue = contact.weibo.replace(/^@/, "");
      items.push({
        label: "微博",
        icon: "W",
        value: contact.weibo,
        href: `https://weibo.com/u/${wbValue}`
      });
    }
    if (contact.douyin && contact.douyin.trim()) {
      const dyValue = contact.douyin.replace(/^@/, "");
      items.push({
        label: "抖音",
        icon: "♪",
        value: contact.douyin,
        href: `https://www.douyin.com/user/${dyValue}`
      });
    }
    if (contact.xiaohongshu && contact.xiaohongshu.trim()) {
      const xhsValue = contact.xiaohongshu.replace(/^@/, "");
      items.push({
        label: "小红书",
        icon: "📓",
        value: contact.xiaohongshu,
        href: `https://www.xiaohongshu.com/user/profile/${xhsValue}`
      });
    }
    if (contact.wechat && contact.wechat.trim()) {
      items.push({
        label: "微信",
        icon: "💬",
        value: contact.wechat,
        href: null,
        action: "copy",
        copyText: contact.wechat
      });
    }
    if (contact.otherLabel && contact.otherValue && contact.otherValue.trim()) {
      items.push({
        label: contact.otherLabel,
        icon: "●",
        value: contact.otherValue,
        href: null
      });
    }

    let itemsHtml = "";
    items.forEach((item, index) => {
      const wrapperTag = item.href ? "a" : "div";
      const hrefAttr = item.href ? ` href="${item.href}" target="_blank"` : "";
      const dataAttrs = [];
      if (item.action === "copy") {
        dataAttrs.push(`data-action="copy"`);
        dataAttrs.push(`data-copy-text="${item.copyText}"`);
      }
      const dataStr = dataAttrs.length > 0 ? ` ${dataAttrs.join(" ")}` : "";
      itemsHtml += `
        <${wrapperTag} class="contact-item"${hrefAttr}${dataStr}>
          <div class="contact-icon">${item.icon}</div>
          <div class="contact-meta">
            <span class="contact-label">${item.label}</span>
            <span class="contact-value">${item.value}</span>
          </div>
        </${wrapperTag}>
      `;
    });

    return `
      <section class="contact-section ui-contact-slot">
        <div class="contact-inner">
          <div class="contact-header">
            <h2 class="contact-section-title">${contact.sectionTitle || "联系我"}</h2>
            ${contact.sectionSubtitle ? `<p class="contact-section-sub">${contact.sectionSubtitle}</p>` : ""}
          </div>
          <div class="contact-grid">
            ${itemsHtml}
          </div>
        </div>
      </section>
    `;
  },

  //【UI扩展钩子】外部自定义组件注入方法
  injectCustomComponent(slotName, customHtml) {
    const slotDom = document.querySelector(`.${slotName}`);
    if (slotDom) slotDom.innerHTML = customHtml;
  }
};
