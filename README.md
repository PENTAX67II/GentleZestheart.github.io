# 个人摄影作品展示网站 - 使用与维护说明

---

## 🌐 免费上架万维网（3种方案，10分钟搞定）

您的网站是纯静态网站（HTML + CSS + JS），无需后端、无需数据库，以下三种方案完全免费且不限流量。

### 🎯 方案一：GitHub Pages（推荐，最简单、最稳定）

**优点**：免费、无限流量、自动部署、支持自定义域名、CDN 全球加速

**步骤：**

1. **注册 GitHub 账号**（已有账号跳过）：https://github.com/signup

2. **创建一个新仓库**：
   - 仓库名：`yourname.github.io`（必须是这样的格式，`yourname` 替换为你的用户名）
   - 选择 "Public"（公开）

3. **上传项目文件**：
   - 点击仓库页面的 "Add file" → "Upload files"
   - 把项目根目录下的所有文件拖进去（注意：不要上传 `.idea/` 和 `【快捷上传】` 开头的符号链接文件夹，它们只是本地快捷方式）
   - 点击 "Commit changes" 提交

4. **开启 Pages 功能**：
   - 仓库页面 → Settings → Pages
   - Source 选择 `main` 分支，点击 Save
   - 等待 1-5 分钟，访问 `https://yourname.github.io` 即可看到网站

5. **（可选）绑定自定义域名**：
   - 如果您有自己的域名（如 `www.你的名字.com`），在 Pages 设置中输入域名即可

### 🚀 方案二：Vercel（部署最快，体验最佳）

**优点**：部署速度极快、自动 HTTPS、免费额度充足、全球 CDN、支持预览分支

**步骤：**

1. **注册 Vercel 账号**：https://vercel.com/signup（推荐用 GitHub 账号登录）

2. **新建项目**：
   - 点击 "New Project" → "Import Git Repository"
   - 选择您的 GitHub 仓库（方案一中创建的那个）
   - 或直接点击 "Drag and Drop" 上传项目文件夹

3. **一键部署**：
   - Vercel 会自动识别这是静态项目，直接点击 "Deploy"
   - 部署完成后会自动给您分配一个域名（如 `https://your-project.vercel.app`）

### 🧱 方案三：Cloudflare Pages（全球加速最强）

**优点**：全球 CDN 最快、免费 SSL、支持自定义域名、可设置密码保护

**步骤：**

1. **注册 Cloudflare 账号**：https://dash.cloudflare.com/sign-up

2. **创建 Pages 项目**：
   - 点击 "Pages" → "Create a project"
   - 连接 GitHub/GitLab 或直接上传文件夹

3. **配置并部署**：
   - Build command: 留空（纯静态无需构建）
   - Build output directory: 留空
   - 点击 "Save and Deploy"

---

## 📦 部署前准备清单

```
✅ 确认您的项目结构如下（不需要上传的已标注）：
个人摄影作品展示/
├── index.html              ← 必传
├── category.html           ← 必传
├── photo.html              ← 必传
├── README.md               ← 可传（说明文档）
├── 【快捷上传】xxx/        ← 无需上传！这些是本地符号链接
└── assets/                 ← 必传，完整上传
    ├── css/                ← 必传
    ├── js/                 ← 必传
    ├── images/             ← 必传（里面的照片都会一起上传）
    └── config-images/      ← 必传（里面的背景图都会一起上传）

✅ 检查照片是否已经放入正确位置：
- 首页背景 → assets/config-images/hero/
- 历程背景 → assets/config-images/journey-bg/
- 历程小图 → assets/config-images/journey-story/
- 分区封面 → assets/config-images/category-cover/
- 作品照片 → assets/images/landscape/、portrait/、street/

✅ 检查 config.js 中的路径是否正确（应该都是相对路径）：
- photoBasePath: "./assets/images/"
- configImageBasePath: "./assets/config-images/"
```

---

## 📌 项目概览

一个纯前端（原生 **HTML + CSS + JavaScript + ES Module**）的个人摄影作品集网站，无需后端、无需编译打包，任何静态服务器（或直接双击 index.html 浏览器打开）即可运行。

**三大核心页面：**

| 页面 | 入口文件 | 说明 |
|---|---|---|
| 🏠 首页 | `index.html` | 欢迎页 Hero → 摄影历程 & 心得 → 作品分区入口 → 联系方式 |
| 🗂 分类详情页 | `category.html?cat=landscape/portrait/street` | 单个分类下所有作品的缩略图列表 |
| 🖼 照片详情页 | `photo.html?id=照片ID&cat=分类key` | 单张照片的大图展示 + 标题 + 详细故事说明 + 上一张/下一张切换 |

**运行方式（2选1）：**

1. **推荐 - 本地静态服务器**（因使用了 ES Module，必须通过 HTTP 协议，不能直接 file:// 双击）：
   ```bash
   # macOS / Linux
   cd 项目根目录
   python3 -m http.server 8765
   # 打开浏览器访问 http://localhost:8765/
   ```
2. 或任意静态托管平台（Github Pages、Vercel、Netlify、七牛云静态空间等），直接上传整个项目文件夹即可。

---

## 🚀 5 分钟上手：上传你的第一张照片

### 步骤 1：把照片拖入【快捷上传】文件夹
项目根目录下提供了以下快捷上传入口（符号链接，直接双击进入即可）：

```
项目根目录/
├── 📁 【快捷上传】作品照片-风光/    → 放"风光摄影"分类的所有作品原图
├── 📁 【快捷上传】作品照片-人像/    → 放"人像摄影"分类的所有作品原图
├── 📁 【快捷上传】作品照片-街头/    → 放"街头摄影"分类的所有作品原图
├── 📁 【快捷上传】01-首页欢迎背景/  → 放"首页首屏"的大尺寸背景照（建议 ≥ 1920×1080）
├── 📁 【快捷上传】02-历程区整页背景/→ 放"摄影历程与心得"整段分区大背景（可选，留空用默认）
├── 📁 【快捷上传】03-历程穿插代表作/→ 放"摄影历程每个小故事"里穿插的小图
└── 📁 【快捷上传】04-分区入口封面/  → 放风光/人像/街头 3 张分区封面大图
```

> ⚠️ **快捷上传文件夹背后的真实路径：**
> - 作品照片 → `assets/images/landscape/`、`portrait/`、`street/`
> - 配置图片 → `assets/config-images/hero/`、`journey-bg/`、`journey-story/`、`category-cover/`
> 
> 两边完全同步，放一边另一边也会自动出现。**拖到快捷上传区就生效，不需要再复制粘贴。**

### 步骤 2：在 config.js 中登记照片
快捷上传只是"把文件放到项目里"，还需要在配置文件中告诉网站：这张照片叫什么、放哪个位置、排序第几。

**唯一需要编辑的文件：`assets/js/config.js`**（所有自定义全部在这里）。

---

## ⚙️ Config.js 字段速查总表

### 一、作品照片（PHOTO_DATA 数组）
每一张展示用的照片都在这里登记。打开 `config.js`，找到 `PHOTO_DATA`：

```js
export const PHOTO_DATA = [
  {
    id: 1,                    // 必须唯一，整数递增
    sortOrder: 1,             // 自定义排序序号（数字越小越靠前）
    name: "Mountain Sunrise", // 照片标题
    category: "landscape",    // 分类：landscape / portrait / street
    src: "landscape/01.jpg",  // 【相对路径】作品照片快捷目录中的文件名
    desc: "Morning alpine scenery",              // 卡片上显示的简短描述
    detail: "这是在海拔 4000 米的山巅拍摄的…",    // 照片详情页展示的详细故事（\n换行）
    year: "2026"              // 拍摄年份（可选）
  },
  // 下一张照片在这里继续添加…
];
```

### 二、网站文字 & 配置图片（SITE_CONFIG）
同样在 `config.js` 内：

| 配置块 | 作用 | 常用字段 |
|---|---|---|
| `SITE_CONFIG.site` | 网站基础信息 | `title`(标题) / `author`(作者) / `copyright`(版权) |
| `SITE_CONFIG.welcome` | 首屏欢迎页 | `heroTitle` / `heroSubtitle` / **`heroBgImage`**(首页背景图快捷上传后填"hero/文件名.jpg") / `ctaButtonText` |
| `SITE_CONFIG.journey` | 摄影历程分区 | `sectionTitle` / `sectionSubtitle` / **`sectionBgImage`**(整页背景填"journey-bg/文件名.jpg") / `stories[]`(多个小故事) |
| `SITE_CONFIG.journey.stories[i]` | 单个故事 | `title` / `content`(\n换行) / **`featureImage`**(代表作填"journey-story/文件名.jpg") / `imagePosition`("left"左浮动 或 "right"右浮动) |
| `SITE_CONFIG.categoryEntry.entries[xxx]` | 分区入口封面 | `landscape/portrait/street` 每一项的 **`coverImage`**(封面填"category-cover/文件名.jpg") / `displayName`(中文展示名) / `intro`(简介) |
| `SITE_CONFIG.contact` | 联系方式（6项，留空自动不显示） | `email`(支持点击发邮件) / `weibo` / `douyin` / `xiaohongshu` / `wechat` / `otherLabel+otherValue`(自定义平台) |
| `SITE_CONFIG.gallery.photoSortMode` | 作品排序方式 | `"custom"`（按 sortOrder 数字）/ `"year_desc"`（年份倒序）/ `"year_asc"`（年份正序）/ `"default"`（按PHOTO_DATA原始顺序） |
| `SITE_CONFIG.uiLayout` | 各个区域显隐开关 | `showWelcomeHero`（欢迎页）/ `showJourney`（历程）/ `showCategoryEntry`（分区入口）/ `showContact`（联系方式） |

### 三、配置图片的推荐填写路径前缀
| 快捷上传文件夹 | config.js 内应填前缀 | 示例 |
|---|---|---|
| 📁 【快捷上传】01-首页欢迎背景/ | `hero/` | `heroBgImage: "hero/main-bg.jpg"` |
| 📁 【快捷上传】02-历程区整页背景/ | `journey-bg/` | `sectionBgImage: "journey-bg/mountain.jpg"` |
| 📁 【快捷上传】03-历程穿插代表作/ | `journey-story/` | `featureImage: "journey-story/first-camera.jpg"` |
| 📁 【快捷上传】04-分区入口封面/ | `category-cover/` | `coverImage: "category-cover/landscape-cover.jpg"` |
| 📁 【快捷上传】作品照片-风光/ | `landscape/` | `src: "landscape/01.jpg"` |
| 📁 【快捷上传】作品照片-人像/ | `portrait/` | `src: "portrait/01.jpg"` |
| 📁 【快捷上传】作品照片-街头/ | `street/` | `src: "street/01.jpg"` |

---

## 🔧 常见自定义操作

### 1. 新增一张作品照片
```
① 把 .jpg/.png 拖进对应分类的【快捷上传】作品照片-XX 文件夹
② 打开 assets/js/config.js → PHOTO_DATA 数组末尾复制粘贴一条：
{
  id: 4,
  sortOrder: 4,              // 想要排前面，把数字改成 1 或 0
  name: "照片标题",
  category: "landscape",     // landscape / portrait / street 三选一
  src: "landscape/04.jpg",   // 快捷目录下实际的文件名（大小写敏感！）
  desc: "一句话简介",
  detail: "这张照片拍摄于……\n当时的场景是……", // \n 会自动换行
  year: "2026"
}
③ 刷新浏览器 → 完成 ✅
```

### 2. 调整某张照片的排序位置
- 方法 A（推荐）：保持 `photoSortMode: "custom"`，修改每张照片的 `sortOrder` 数字（数字越小越靠前，支持小数如 `0.5` 插到两张中间）
- 方法 B：`config.js` 内把 `PHOTO_DATA` 数组中照片条目整个剪切 / 粘贴调整顺序（`photoSortMode` 设为 `"default"`）
- 方法 C：改 `photoSortMode` 为 `"year_desc"` / `"year_asc"`，按拍摄年份自动排序

### 3. 更换首页欢迎背景图
```
① 把一张 ≥1920×1080 的图片拖到【快捷上传】01-首页欢迎背景/
② config.js → SITE_CONFIG.welcome.heroBgImage = "hero/你的文件名.jpg"
③ 刷新 → 完成（会自动和纯黑背景堆叠，并做浮现动画）✅
```

### 4. 增加/删减一个"摄影历程"小故事
找到 `SITE_CONFIG.journey.stories` 数组，复制粘贴 / 删除一个对象即可：
```js
{
  id: 5,
  title: "小故事标题",
  content: "故事正文，支持 \\n 换行。",
  featureImage: "journey-story/对应小图名.jpg",  // 没有就留 ""
  imagePosition: "right"                        // "left" 或 "right"
}
```

### 5. 修改联系方式
找到 `SITE_CONFIG.contact`：
```js
contact: {
  sectionTitle: "联系我",
  sectionSubtitle: "如果喜欢我的作品，欢迎通过以下方式联系",
  email: "your-email@example.com",       // 留 "" 则该项不显示
  weibo: "@你的微博昵称",
  douyin: "@你的抖音号",
  xiaohongshu: "@你的小红书号",
  wechat: "",                             // 暂不公开，不显示
  otherLabel: "Instagram",
  otherValue: "@your_instagram"
}
```

### 6. 显示 / 隐藏某个大区域
找到 `SITE_CONFIG.uiLayout`，改 `true`/`false`：
```js
uiLayout: {
  showWelcomeHero:   true,   // 首屏欢迎页
  showJourney:       true,   // 摄影历程
  showCategoryEntry: true,   // 分区入口卡片
  showContact:       true,   // 联系方式
  showHeader:        false,  // 简单文字标题（通常不需要）
  showFooter:        true    // 页脚版权
}
```

---

## 🛠 维护与排错指南

### 🔍 常见问题 & 解决方案

| 问题现象 | 可能原因 | 解决办法 |
|---|---|---|
| 浏览器打开 index.html 是**空白页** | 直接 file:// 打开，ES Module 被浏览器阻止 | 必须用 `python3 -m http.server` 或其他静态服务器启动，通过 `http://localhost:xxxx/` 访问 |
| 照片**显示不出来**（裂开图标） | ① `src` / `heroBgImage` 等路径写错了<br>② 文件名大小写不匹配（01.jpg ≠ 01.JPG）<br>③ 图片没真正放到快捷目录 | 打开浏览器 F12 → Console / Network 看 404 的是哪个文件名 → 去 config.js 或快捷目录里核对文件名 |
| 新加的照片**排序没变化** | `photoSortMode` 不是 `"custom"` | 把 `gallery.photoSortMode` 改为 `"custom"`，然后改 `sortOrder` 数字 |
| 历程区的文字**图片重叠混乱** | 某条 story 的长段落里内容太少 | 保证每个故事 content 至少 3~4 行文字，或手机端查看（手机端自动变为"上图下文"不环绕） |
| 背景照片**太亮/太暗文字看不清** | 遮罩透明度不合适 | 找 CSS 里对应区块的 `…-bgcover` / `…-overlay`，修改 `rgba()` 的第四个参数（0~1，越大越不透明） |
| 联系方式的邮箱**点不开** | 邮箱格式写错 | 保证 `contact.email` 是合法邮箱格式（`xxx@xx.xx`） |

### 🧩 文件结构一览（方便定位问题）

```
个人摄影作品展示/
├── index.html               🏠 首页入口
├── category.html            🗂 分类详情页入口
├── photo.html               🖼 照片详情页入口
│
├── 【快捷上传】作品照片-风光/      ← 你拖照片就这里
├── 【快捷上传】作品照片-人像/      ← 你拖照片就这里
├── 【快捷上传】作品照片-街头/      ← 你拖照片就这里
├── 【快捷上传】01-首页欢迎背景/    ← 你拖大背景就这里
├── 【快捷上传】02-历程区整页背景/  ← 可选
├── 【快捷上传】03-历程穿插代表作/  ← 小穿插图
└── 【快捷上传】04-分区入口封面/    ← 风光/人像/街头封面
│
└── assets/
    ├── css/
    │   ├── base.css              全局所有页面/区块样式（改视觉找这里）
    │   ├── gallery.css           网格画廊相关样式
    │   └── ui-hooks.css          主题变量扩展 / UI 插槽样式
    ├── images/
    │   ├── landscape/            风光作品（快捷上传-风光 → 指向这里）
    │   ├── portrait/             人像作品
    │   └── street/               街头作品
    ├── config-images/            【配置图片真实存放】
    │   ├── hero/                 首页背景
    │   ├── journey-bg/           历程整段背景
    │   ├── journey-story/        历程穿插小图
    │   └── category-cover/       分区入口封面
    └── js/
        ├── config.js             ⚠️ 唯一日常修改文件（文字/图片/排序/联系方式）
        ├── gallery.js            首页逻辑（一般不用改）
        ├── category.js           分类页逻辑（一般不用改）
        ├── photo.js              照片详情页逻辑（一般不用改）
        └── ui-render.js          所有区块的 HTML 模板渲染（改结构找这里）
```

### 🧰 进一步深度自定义（给会点代码的你）
- **改颜色主题**：`base.css` 顶部的 `:root` 变量（`--color-primary` 等），或 `config.js → SITE_CONFIG.theme`
- **改动画速度**：`base.css` 顶部的 `--anim-fade` / `--anim-hover`；首页浮现动效找 `@keyframes bgImgEmerge`
- **改照片网格列数**：`config.js → SITE_CONFIG.gallery.gridColumns`（mobile/tablet/desktop）
- **改浮动小图尺寸/模糊强度**：`base.css` 找 `.journey-float-img` → 改 `width`（默认36%）/ `mask-image` 的渐变百分比

---

## 💡 小贴士

1. **推荐使用 JPG 格式**：照片类内容体积小、加载快。PNG 只用于有透明通道的场景。
2. **图片尺寸建议**：
   - 首页欢迎背景 / 历程整段背景 / 分区入口封面：**1920×1080 以上**
   - 单张作品照片：长边 2000px 左右足够（既清晰又不会加载太慢）
   - 历程穿插代表作：长边 1200px 即可
3. **中文文件名 OK**：但建议避免空格和特殊字符，用 `2026-日出-01.jpg` 这样的命名更稳定。
4. **刷新看最新**：若浏览器没更新，按 **Cmd + Shift + R**（Mac）/ **Ctrl + Shift + R**（Windows）强制刷新绕过缓存。

---

祝创作愉快。📷✨
