# 知界 · 可玩知识宇宙

一个基于 Astro 构建的中文互动科普网站，当前重点内容为《普通地质学》交互知识页。

> 把抽象的地质概念变成可以观察、操作和理解的过程。

[English README](./README.en.md)

## 项目内容

- 普通地质学 18 章章节目录与知识点页面
- 全屏叙事式互动实验
- 地球内部圈层、地震波、火山、河流、冰川等专题页面
- 深度、温度、压力、流速、黏度、挥发分等参数交互
- Canvas / SVG 平面动画与地质过程可视化
- 响应式布局和减少动态效果支持

## 开发环境

- Astro 5
- Node.js >= 22.12
- 原生 JavaScript
- Canvas 2D / SVG
- CSS

## 本地运行

```powershell
npm install
npm run dev
```

浏览器访问：

```text
http://localhost:4321/
```

## 构建和预览

```powershell
npm run build
npm run preview
```

生产构建输出到：

```text
dist/
```

## 推送到 GitHub 和 Gitee

当前远程仓库：

```text
GitHub: https://github.com/luanshang/Shape-of-World.git
Gitee:  https://gitee.com/luanshangzl/shape-of-world.git
```

项目已配置 `git pushall`，可以一键将本地 `main` 推送到两个远程：

```powershell
git add -A
git commit -m "更新说明"
git pushall
```

映射关系：

```text
本地 main → GitHub main
本地 main → Gitee master
```

## 主要目录

```text
src/
├── data/geology/       地质学知识点数据
├── pages/geology/      章节目录与互动详情页
├── pages/explore/      独立沉浸式实验页
└── styles/             全局与地质页面样式

public/scripts/geo/     地质动画和交互脚本
```

## 代表性页面

```text
/geology/01-introduction/uniformitarianism/
/geology/02-earth/earth-interior-layers/
/geology/07-earthquake/seismic-wave-discontinuity/
/geology/08-magmatism/volcano-eruption/
/geology/11-fluvial/river-meander/
/geology/13-glacier/u-shaped-valley/
```

## 许可证

本项目用于学习、科普交互设计和前端实验。教材内容来源于本地整理的学习笔记，页面中的动画和代码为项目原创实现。
