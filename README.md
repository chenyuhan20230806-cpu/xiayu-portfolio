# 下雨的 Portfolio Demo

这是一个纯静态个人作品集网站 demo，直接打开 `index.html` 就能预览。

## 文件说明

- `index.html`：页面结构
- `styles.css`：视觉样式和响应式布局
- `script.js`：作品数据、分类筛选、项目弹窗、大图预览
- `assets/`：后续放你的真实作品图片

## 替换作品图片

目前 demo 会用 Canvas 自动生成占位图。你可以把真实图片放进 `assets/`，然后在 `script.js` 里修改：

```js
function getProjectImages(project) {
  return ["assets/wechat/tea-01.jpg", "assets/wechat/tea-02.jpg"];
}
```

如果每个项目的图片不同，建议给 `projects` 里的每个项目增加 `images` 字段：

```js
{
  id: "tea-longform",
  title: "茶饮新品公众号长图",
  category: "wechat",
  clientType: "餐饮茶饮",
  featured: true,
  images: [
    "assets/wechat/tea-01.jpg",
    "assets/wechat/tea-02.jpg"
  ]
}
```

然后把 `getProjectImages` 改成：

```js
function getProjectImages(project) {
  return project.images || [];
}
```

## 部署建议

这个 demo 不需要服务器和数据库，适合部署到 Netlify、Cloudflare Pages、Vercel 或 GitHub Pages。
