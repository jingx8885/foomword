# Foomword

Foomword 是一个面向编程、AI、游戏和视频创作的互动词典。站点提供 519 个多语言术语、可运行示例、11 条工作流、11 个引导项目、互动工具箱、每日挑战和研究动态。

## 本地开发

```bash
npm install
npm run dev -- --host 127.0.0.1
```

生产构建会先运行内容校验，再生成 Vite 资源、3,972 个多语言静态页面、6 个研究 RSS、`sitemap.xml` 和 `robots.txt`。

```bash
npm run build
npm run preview
npm run seo:check
```

构建会为每个公开页面生成独立的 `title`、`description`、canonical、六语 hreflang、Open Graph、Twitter 卡片和 JSON-LD。研究文章会带发布日期、修改日期、来源和面包屑结构化数据。搜索参数页使用 `noindex,follow`，公开教学样章也会进入 sitemap。`npm run seo:check` 会检查 HTML、JSON-LD、h1、canonical、语言替代链接、内部产物和 sitemap 是否一致。

## 研究动态

研究页只发布带公开来源的编辑摘要，不把第三方原文整篇复制到站内。GitHub 记录会保存到被忽略的 `output/research/`，包含标题、作者、时间、状态、提交数、文件数、增删行、测试和性能关键词。X 只读取公开 oEmbed，截断预览会标记为部分内容。

```bash
npm run research:fetch -- --check
npm run research:fetch -- --discussion
npm run research:fetch -- --discover
npm run research:fetch -- --id vllm-kv-offload-76091
```

抓取失败会保留已有编辑内容。脚本不会执行抓取内容，也不会把隐私或密钥写入仓库。

## 合作与变现

`/support/` 提供教学包公开样章和 GitHub 公开咨询草稿。仓库暂未配置真实收款地址，因此页面不会显示虚假的付款按钮。未来可通过 HTTPS 的 `VITE_` 环境变量接入外部下单或赞助链接，前端不保存密钥。

站内埋点使用同机 Umami，遵守 Do Not Track 和 Global Privacy Control，不发送原始搜索词、输入参数或个人身份信息。事件仅用于了解页面、研究文章、工具分享和每日挑战的匿名使用情况。

代码以 MIT 发布，内容和插画以 CC BY 4.0 发布。
