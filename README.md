# 中文编程语言百科

收集中文语法编程语言，并记录中国人自主开发的操作系统内核。全部网页采用简体中文；资料通过 GitHub 议题与拉取请求维护。

## 网站

自定义域名：`xn--fiq228cgqosxegyprwc.yuyan-lang.org`（中文编程语言.yuyan-lang.org）。

启用方法：在仓库「设置 → Pages」选择从 `main` 分支根目录发布。Cloudflare DNS 添加名称为 `xn--fiq228cgqosxegyprwc`、目标为 `yuyan-lang.github.io` 的 CNAME 记录，建议初期设为仅 DNS。域名已写入根目录 `CNAME` 文件。

## 语言目录维护

首页的语言列表直接写入 `index.html`，浏览器无需下载完整 JSON 即可展示。`site.js` 负责在已有条目中按名称筛选。修改 `data/languages.json` 后，运行 `node scripts/sync-language-index.mjs` 同步首页；使用 `node scripts/sync-language-index.mjs --check` 核对同步状态。语言详情页继续保存在 `languages/`。

## 贡献

请通过 GitHub Issues 提供语言名称、中文代码示例、原始来源和发布日期。资料尚未核实的条目会明确标注。

## 操作系统内核板块

内核网址：[https://中文编程语言.yuyan-lang.org/内核/](https://中文编程语言.yuyan-lang.org/内核/)。

项目资料保存在 `data/kernels.json`，目录与详情页位于 `内核/`。条目记录公开来源、作者或社区归属、架构、功能、版本以及证据等级。写作遵循 [AGENTS.md](AGENTS.md)。

## 资料与待核实记录

[公开资料目录](资料/index.html)保存已调查议题的可靠证据、作者声明、分类结果和待核实部分，结构化记录位于[data/evidence.json](data/evidence.json)。候选与关联关系按资料组展示，正式语言与内核计数独立保存。已记录结论的议题可以关闭；后续取得新证据时可以补充页面并重开议题。
