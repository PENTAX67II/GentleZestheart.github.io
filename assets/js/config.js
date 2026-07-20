/**
 * 全局配置中心 - 所有UI/业务扩展统一入口
 * 后续UI只修改此文件变量 + ui-hooks.css
 */
export const SITE_CONFIG = {
  //网站基础信息（可动态渲染页面标题/页脚）
  site: {
    title: "My Photo Gallery",
    author: "Your Name",
    description: "Personal photography portfolio",
    copyright: "2026 All photos reserved"
  },

  //画廊业务配置
  gallery: {
    //【作品照片】路径前缀：对应快捷上传的"作品照片-风光/人像/街头"，真实目录是 assets/images/
    photoBasePath: "./assets/images/",
    // 兼容旧配置的别名
    imageBasePath: "./assets/images/",
    //【配置图片】路径前缀：对应快捷上传的 01-首页背景/02-历程背景 等，真实目录是 assets/config-images/
    configImageBasePath: "./assets/config-images/",
    //网格列数适配 后续UI改版可自由修改
    gridColumns: {
      mobile: 1,
      tablet: 2,
      desktop: 3
    },
    //图片懒加载占位图
    loadingPlaceholder: "",
    //是否开启大图预览
    enableLightbox: true,
    //图片缩放动画开关
    enableHoverScale: true,
    //照片展示排序方式："custom" 按自定义顺序（使用 PHOTO_DATA 中的 sortOrder），"default" 按原顺序，"year_desc" 按年份倒序，"year_asc" 按年份正序
    photoSortMode: "custom"
  },

  //欢迎页配置
  welcome: {
    //首屏大标题
    heroTitle: "Welcome to My World",
    //副标题/标语
    heroSubtitle: "通过镜头，记录世间温度",
    //首屏背景图（相对【配置图片】目录的路径，快捷上传放 01-首页欢迎背景/ 目录，这里填 "hero/文件名.jpg"）
    heroBgImage: "hero/封面.jpg",
    //首屏向下滚动提示文字
    scrollHint: "向下滑动，探索更多",
    //欢迎页 CTA 按钮文字（点击滚动到下一个区域）
    ctaButtonText: "开始我的摄影之旅"
  },

  //摄影历程 & 理念心得（可配置多个段落，每段可配背景图）
  journey: {
    //分区大标题
    sectionTitle: "摄影历程与心得",
    //分区副标题
    sectionSubtitle: "关于光与影的故事",
    //历程分区的整页背景图（相对【配置图片】目录：快捷上传放 02-历程区整页背景/，这里填 "journey-bg/文件名.jpg"）
    sectionBgImage: "journey-bg/7.jpg",
    //历程段落列表，按顺序显示
    stories: [
      {
        id: 1,
        //段落小标题
        title: "初次拿起相机",
        //段落详细文字内容（可换行，支持 \n）
        content: "还记得第一次拿起相机的那一刻，原本平凡的世界在取景框里突然变得不同。我开始学会观察光影的变化，留意街角那些被忽视的美好瞬间。那些原本习以为常的画面，突然拥有了属于自己的温度与故事。\n从那时起，我的背包里总会有一台相机，走过的每一条路、遇到的每一个人，都有可能成为镜头里的主角。摄影教会我——慢下来，才能看见更多。",
        //该段落中穿插的代表作图片（相对【配置图片】目录：快捷上传放 03-历程穿插代表作/，这里填 "journey-story/文件名.jpg"；留空不显示）
        featureImage: "journey-story/9.jpg",
        //图片浮动位置："left" 或 "right"
        imagePosition: "right"
      },
      {
        id: 2,
        title: "关于风景",
        content: "风光摄影教会我耐心——等待最佳的光线，等待云的移动，等待大自然展现它最动人的一面。每一张风景照背后，都是数小时的守候与坚持。\n有时候为了一束恰到好处的晨光，需要在凌晨的寒风中静候许久；有时候翻山越岭，却只能在云雾散去的那几十秒完成拍摄。\n但正是这些等待与坚持，让按下快门的那一刻，变得格外珍贵。",
        featureImage: "journey-story/6.jpg",
        imagePosition: "left"
      },
      {
        id: 3,
        title: "关于人像与街拍",
        content: "人像摄影是关于人的故事，街拍摄影是关于城市的脉搏。无论是专注的神情还是不经意的瞬间，我相信真实的情感永远比技巧更动人。\n拍摄人像时，我喜欢和被摄者聊天、拉近距离，让他们忘记镜头的存在——只有放松下来，眼神里的光芒才会自然流露。\n街拍则完全不同，你是一个旁观者，要在不动声色中捕捉生活最真实的切片。每一个按下快门的瞬间，都是时间与城市给予的礼物。",
        featureImage: "journey-story/8.jpg",
        imagePosition: "right"
      },
      {
        id: 4,
        title: "我的摄影理念",
        content: "好的照片不在于器材有多昂贵，而在于拍摄者那一刻的真诚。我希望我的作品能够传递温度，让观看者感受到当时当刻的情绪与氛围。\n无论是壮阔的山河，还是巷陌里平凡的笑容；无论是逆光下的剪影，还是阴雨天的倒影——它们都拥有自己存在的意义与美感。\n我不追求极致的锐利，不沉迷参数的完美，只想用最平实的视角，记录下让我心动的那一瞬间。",
        featureImage: "journey-story/11.jpg",
        imagePosition: "left"
      }
    ]
  },

  //分区入口配置（对应分类，展示在首页底部）
  categoryEntry: {
    sectionTitle: "作品分区",
    sectionSubtitle: "点击进入各分区，浏览精选作品",
    //每个分类的封面图与简介（key 必须对应 CATEGORY_LIST 中的 key）
    //coverImage 相对【配置图片】目录：快捷上传放 04-分区入口封面/，这里填 "category-cover/文件名.jpg"
    entries: {
      landscape: {
        coverImage: "category-cover/landscape.jpg",
        intro: "山川湖海，日出日落，记录大自然最壮阔的瞬间",
        displayName: "风光摄影"
      },
      portrait: {
        coverImage: "category-cover/portrait.jpg",
        intro: "光影之下，每一张面孔都有独特的故事",
        displayName: "人像摄影"
      },
      street: {
        coverImage: "category-cover/street.jpg",
        intro: "行走城市街头，捕捉生活的真实与温度",
        displayName: "街头摄影"
      }
    }
  },

  //【新增】页脚联系方式（替代原画廊+筛选区域）
  contact: {
    sectionTitle: "联系我",
    sectionSubtitle: "如果喜欢我的作品，欢迎通过以下方式联系",
    // 留空的字段将不显示
    email: "3034945892@qq.com",
    douyin: "GentleZestheart",
    xiaohongshu: "4169961116",
    otherValue: "@your_instagram" // 可选自定义平台账号
  },

  //UI设计预留接口
  //主题色配置接口 主色/背景色/文字色/强调色/弹窗遮罩色
  theme: {
    primaryColor: "#111111",
    secondaryColor: "#f5f5f5",
    textColor: "#222222",
    accentColor: "#4466ff",
    overlayBg: "rgba(0,0,0,0.9)"
  },

  //布局UI开关接口
  uiLayout: {
    showHeader: false, // 关闭顶部简单 header（不再展示 "My Photo Gallery" 重复标题）
    showFooter: true,
    showCategoryFilter: false, // 关闭筛选栏（首页不再展示分区筛选）
    showPhotoDesc: true,
    showPageNav: false,
    //是否显示首屏欢迎页
    showWelcomeHero: true,
    //是否显示摄影历程分区
    showJourney: true,
    //是否显示首页底部分区入口
    showCategoryEntry: true,
    //是否显示联系方式（页脚之前）
    showContact: true
  },

  //动画UI扩展接口
  animation: {
    fadeDuration: 300,
    hoverTransition: 0.25,
    lightboxAnimation: "fade" // 可选fade/slide
  }
};

//摄影作品数据源 新增图片添加
//自定义排序：调整数组顺序即可；或修改每项的 sortOrder 数值（数字越小越靠前）
export const PHOTO_DATA = [
  {
    id: 1,
    //自定义排序序号（photoSortMode = "custom" 时生效，数字越小越靠前）
    sortOrder: 1,
    name: "Mountain Sunrise",
    category: "landscape",
    src: "landscape/01.jpg",
    desc: "Morning alpine scenery",
    //照片详情页展示的详细解释文字（支持换行 \n）
    detail: "这是在海拔 4000 米的山巅拍摄的日出。\n凌晨三点出发，在寒风中等待了两个多小时，\n终于看到第一缕阳光染红了云海与雪峰。\n那一刻的震撼与感动，至今难忘。",
    year: "2026"
  },
  {
    id: 2,
    sortOrder: 2,
    name: "City Street",
    category: "street",
    src: "street/01.jpg",
    desc: "Urban documentary shot",
    detail: "老城区的午后，阳光穿过狭窄的巷弄。\n一位老人坐在门口闭目小憩，\n时光仿佛在这里慢了下来，\n留下最真实的生活质感。",
    year: "2025"
  },
  {
    id: 3,
    sortOrder: 3,
    name: "Portrait Light",
    category: "portrait",
    src: "portrait/01.jpg",
    desc: "Natural light portrait",
    detail: "窗边的自然光人像，没有使用补光设备。\n柔和的侧光勾勒出清晰的轮廓，\n眼神里的平静与故事感，\n是这张照片最打动我的地方。",
    year: "2026"
  }
];

//分类配置 自动生成筛选按钮，UI改版无需修改渲染函数
export const CATEGORY_LIST = [
  { key: "all", label: "All Works" },
  { key: "landscape", label: "Landscape" },
  { key: "portrait", label: "Portrait" },
  { key: "street", label: "Street Shot" }
];
