# 原创玻璃回忆罐：用 CSS 构建轻量的品牌主视觉

> **基于真实代码：** 本文展示 MemoryJar `v1.0.0` 本地体验版中的 `.glass-jar` CSS 造型。它是一个响应式界面插画，不是 WebGL、3D 建模或真实物理玻璃效果。源码：[src/app/globals.css](https://github.com/xiaotianlin717-del/MemoryJar/blob/main/src/app/globals.css)。

## 摘要

品牌主视觉不一定要从大型图片或 3D 依赖开始。MemoryJar 的回忆罐用一个圆角容器、分层渐变、内外阴影、罐盖/罐口、高光与少量纸卡元素完成。它不需要外部图片，也不会因为收藏很多记录就渲染成百上千张卡片。

本文会拆开看 `.glass-jar`、纸卡和高光的职责，并解释如何让示意数量与真实本地记录数保持一致。项目桌面/移动端生产截图分别在 `docs/screenshots/dashboard-desktop.png` 与 `dashboard-mobile.png`。

## 1. 从品牌关键词推导造型

MemoryJar 的视觉关键词是温暖、安静、轻盈、纸质质感与收藏感。实现目标不是把 CSS 伪装成照片级玻璃，而是让用户读到“透明容器 + 纸卡 + 轻柔光线”这层意象。

使用 CSS 的好处：

- 样式随布局缩放，不用维护一组不同分辨率的插画；
- 纸卡数量有上限，表现收藏感但不绑定 DOM 数量；
- 颜色、边缘和阴影可跟随主题继续调整；
- 无远程图片请求，首屏不依赖素材 CDN。

## 2. 元素分层

```text
jar-stage
├── jar-halo          柔和环境光
├── floating-note     罐子周围的小装饰
├── jar-shadow        地面阴影
└── glass-jar
    ├── jar-lid       罐盖
    ├── jar-neck      罐口
    ├── jar-rim        罐口透明边缘
    ├── jar-card       纸质回忆卡片（最多五张）
    └── jar-glint      玻璃高光
```

完整 JSX 与 CSS 可在仓库 `src/components/memoryjar-app.tsx` 的 `JarIllustration` 和 `src/app/globals.css` 中查看。

## 3. 透明感来自多个克制的层

真实实现的容器核心样式：

```css
.glass-jar {
  position: relative;
  width: 165px;
  height: 202px;
  margin-top: 17px;
  overflow: visible;
  border: 2px solid rgb(162 183 166 / 66%);
  border-top: 0;
  border-radius: 27px 27px 42px 42px;
  background:
    linear-gradient(90deg, rgb(255 255 255 / 78%), rgb(233 244 234 / 22%) 15%,
      rgb(255 255 255 / 12%) 69%, rgb(255 255 255 / 75%)),
    linear-gradient(0deg, rgb(201 221 201 / 36%), rgb(255 255 255 / 49%) 62%);
  box-shadow:
    inset 9px 0 13px rgb(255 255 255 / 82%),
    inset -8px 0 13px rgb(145 172 149 / 12%),
    0 17px 25px rgb(106 125 104 / 12%);
  transform: perspective(450px) rotateY(-7deg);
  transition: transform 450ms cubic-bezier(0.2, 0.8, 0.2, 1);
}
```

这里没有使用昂贵的模糊背景作为主体。两个渐变分别提供左右反射和底部柔和色调；内阴影表达边缘厚度，外阴影将容器从背景中抬起来。`rotateY` 只给一点点透视，避免纸片内容难以阅读。

罐盖使用单独的元素，顶部弧面通过 `::after` 表达；罐口和高光也分别维护。每个层次单独调整，通常比给整个容器叠一张复杂背景图更容易响应主题变化。

## 4. 纸卡层次与性能

项目根据真实回忆条数选择最多五个装饰卡片：

```tsx
{count > 0 && <span className="jar-card card-a">✿</span>}
{count > 1 && <span className="jar-card card-b">☼</span>}
{count > 2 && <span className="jar-card card-c">♡</span>}
{count > 3 && <span className="jar-card card-d">✦</span>}
{count > 4 && <span className="jar-card card-e">☾</span>}
```

罐子徽标显示全部 `count`；内部卡片数只是氛围表达。这样 5 条或 500 条本地回忆都不会带来与记录总数线性增长的插画节点。

## 5. 交互和移动端

首页的罐子是一个带 `role="button"`、键盘焦点和 Enter/空格键处理的可访问交互元素；点击进入回忆罐页面。回忆罐页面中点击罐子会随机抽一段回忆。移动端主视觉缩小绘制并使用底部导航，CSS 通过 `prefers-reduced-motion` 关闭长动画：

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

当前的摇晃是轻量 CSS transform，不包含物理碰撞或复杂动画库。布局在生产浏览器 375×812 与 1440×900 视口中进行了检查。

## 6. 本地运行与检查

```powershell
npm ci
npm run dev
npm run lint
npm run typecheck
npm run build
```

浏览器画面见 [桌面端 PNG](https://github.com/xiaotianlin717-del/MemoryJar/blob/main/docs/screenshots/dashboard-desktop.png) 和 [移动端 PNG](https://github.com/xiaotianlin717-del/MemoryJar/blob/main/docs/screenshots/dashboard-mobile.png)。

## 7. 本章总结

此回忆罐是由普通 CSS 形状与层次组合形成的品牌插画：透视、透明渐变、罐沿高光、纸卡与柔和阴影各有明确职责。真实计数与视觉卡片数分离，也让插画有确定的渲染成本。

## GitHub 源码

[MemoryJar v1.0.0 source](https://github.com/xiaotianlin717-del/MemoryJar) · [glass jar styles](https://github.com/xiaotianlin717-del/MemoryJar/blob/main/src/app/globals.css)。

## 下一篇预告

接下来可以继续拆解 JSON 备份导入：版本标记、结构校验、文件大小限制和重复 ID 合并，解释本地原型如何避免误覆盖现有数据。
