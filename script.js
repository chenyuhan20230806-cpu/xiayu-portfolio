const categories = [
  { id: "all", label: "全部" },
  { id: "wechat", label: "公众号长图文" },
  { id: "redbook", label: "小红书 / 小绿书" },
  { id: "dianping-shop", label: "大众点评店铺装修" },
  { id: "dianping-poster", label: "大众点评新鲜事海报" },
  { id: "offline", label: "餐饮线下物料" },
];

const categoryMap = Object.fromEntries(categories.map((item) => [item.id, item.label]));

const palette = {
  wechat: ["#f2eee9", "#242321", "#6a655e", "#242321"],
  redbook: ["#f2eee9", "#242321", "#6a655e", "#242321"],
  "dianping-shop": ["#f2eee9", "#242321", "#6a655e", "#242321"],
  "dianping-poster": ["#f2eee9", "#242321", "#6a655e", "#242321"],
  offline: ["#f2eee9", "#242321", "#6a655e", "#242321"],
};

const projects = [
  {
    id: "tea-longform",
    title: "茶饮新品公众号长图",
    category: "wechat",
    clientType: "餐饮茶饮",
    featured: true,
    imageCount: 4,
    shape: "long",
  },
  {
    id: "hotpot-longform",
    title: "火锅门店活动长图",
    category: "wechat",
    clientType: "餐饮连锁",
    featured: true,
    imageCount: 5,
    shape: "long",
  },
  {
    id: "bakery-redbook",
    title: "烘焙店小红书图文",
    category: "redbook",
    clientType: "本地生活",
    featured: true,
    imageCount: 6,
    shape: "square",
  },
  {
    id: "dianping-cafe",
    title: "咖啡店大众点评装修",
    category: "dianping-shop",
    clientType: "咖啡商家",
    featured: true,
    imageCount: 4,
    shape: "page",
  },
  {
    id: "fresh-poster",
    title: "周末套餐新鲜事海报",
    category: "dianping-poster",
    clientType: "餐饮商家",
    featured: false,
    imageCount: 5,
    shape: "poster",
  },
  {
    id: "offline-menu",
    title: "门店菜单与桌贴物料",
    category: "offline",
    clientType: "线下门店",
    featured: false,
    imageCount: 5,
    shape: "material",
  },
  {
    id: "brunch-longform",
    title: "Brunch 品牌活动推文",
    category: "wechat",
    clientType: "西餐轻食",
    featured: false,
    imageCount: 3,
    shape: "long",
  },
  {
    id: "spa-redbook",
    title: "生活方式小绿书图文",
    category: "redbook",
    clientType: "生活服务",
    featured: false,
    imageCount: 4,
    shape: "square",
  },
];

let activeCategory = "all";

const filterBar = document.querySelector("#filterBar");
const projectGrid = document.querySelector("#projectGrid");
const featuredGrid = document.querySelector("#featuredGrid");
const modal = document.querySelector("#projectModal");
const modalTitle = document.querySelector("#modalTitle");
const modalCategory = document.querySelector("#modalCategory");
const modalClient = document.querySelector("#modalClient");
const modalGallery = document.querySelector("#modalGallery");
const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightboxImage");
const startButton = document.querySelector(".hero-start-button");
const workSection = document.querySelector("#work");
const spotlightGalleryHost = document.createElement("div");
spotlightGalleryHost.className = "spotlight-gallery-section";
spotlightGalleryHost.setAttribute("aria-label", "精彩作品轮播");
spotlightGalleryHost.innerHTML = '<div class="spotlight-gallery-track" id="spotlightGallery"></div>';
if (filterBar && filterBar.parentNode) {
  filterBar.parentNode.insertBefore(spotlightGalleryHost, filterBar);
}
const spotlightGallery = document.querySelector("#spotlightGallery");

function revealHiddenContent() {
  document.body.classList.remove("home-only");
}

function openHiddenPage(target = workSection) {
  revealHiddenContent();
  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function makePlaceholder(project, index, mode = "detail") {
  const isCover = mode === "cover";
  const dims = getCanvasSize(project.shape, isCover);
  const canvas = document.createElement("canvas");
  canvas.width = dims.width;
  canvas.height = dims.height;
  const ctx = canvas.getContext("2d");
  const colors = palette[project.category];

  ctx.fillStyle = colors[0];
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  drawOrganicShapes(ctx, canvas, colors, index);
  drawFrame(ctx, canvas, colors);

  ctx.fillStyle = colors[3];
  ctx.textBaseline = "top";
  ctx.font = `700 ${Math.round(canvas.width * 0.045)}px "Microsoft YaHei", sans-serif`;
  wrapText(ctx, categoryMap[project.category], canvas.width * 0.1, canvas.height * 0.09, canvas.width * 0.72, canvas.width * 0.055);

  ctx.font = `900 ${Math.round(canvas.width * (project.shape === "long" ? 0.082 : 0.074))}px "Microsoft YaHei", sans-serif`;
  wrapText(ctx, project.title, canvas.width * 0.1, canvas.height * 0.18, canvas.width * 0.72, canvas.width * 0.09);

  ctx.font = `500 ${Math.round(canvas.width * 0.036)}px "Microsoft YaHei", sans-serif`;
  ctx.fillStyle = "rgba(36,35,33,0.66)";
  wrapText(ctx, project.clientType, canvas.width * 0.1, canvas.height * 0.34, canvas.width * 0.7, canvas.width * 0.052);

  drawContentBlocks(ctx, canvas, colors, project.shape, index);

  ctx.font = `900 ${Math.round(canvas.width * 0.044)}px "Microsoft YaHei", sans-serif`;
  ctx.fillStyle = colors[3];
  ctx.fillText(`0${index + 1}`, canvas.width * 0.1, canvas.height - canvas.width * 0.16);

  return canvas.toDataURL("image/jpeg", 0.88);
}

function getCanvasSize(shape, isCover) {
  if (isCover) return { width: 900, height: 1125 };
  if (shape === "long") return { width: 900, height: 2400 };
  if (shape === "page") return { width: 1100, height: 1500 };
  if (shape === "material") return { width: 1200, height: 900 };
  return { width: 1080, height: 1350 };
}

function drawFrame(ctx, canvas, colors) {
  ctx.strokeStyle = colors[3];
  ctx.lineWidth = Math.max(3, canvas.width * 0.006);
  ctx.strokeRect(canvas.width * 0.045, canvas.width * 0.045, canvas.width * 0.91, canvas.height - canvas.width * 0.09);

  ctx.strokeStyle = "rgba(36,35,33,0.2)";
  ctx.setLineDash([12, 12]);
  ctx.strokeRect(canvas.width * 0.065, canvas.width * 0.065, canvas.width * 0.87, canvas.height - canvas.width * 0.13);
  ctx.setLineDash([]);
}

function drawOrganicShapes(ctx, canvas, colors, index) {
  const shapes = [
    [0.72, 0.08, 0.18, colors[1]],
    [0.12, 0.48, 0.16, colors[2]],
    [0.66, 0.68, 0.13, colors[1]],
  ];

  shapes.forEach(([x, y, r, color], shapeIndex) => {
    ctx.save();
    ctx.translate(canvas.width * x, canvas.height * y);
    ctx.rotate((index + shapeIndex) * 0.45);
    ctx.fillStyle = color;
    ctx.globalAlpha = 0.45;
    ctx.beginPath();
    ctx.ellipse(0, 0, canvas.width * r, canvas.width * r * 0.68, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });
}

function drawContentBlocks(ctx, canvas, colors, shape, index) {
  const startY = canvas.height * (shape === "long" ? 0.43 : 0.48);
  const blockCount = shape === "long" ? 7 : 4;
  const gap = canvas.height * (shape === "long" ? 0.035 : 0.04);
  const blockHeight = canvas.height * (shape === "long" ? 0.06 : 0.08);

  for (let i = 0; i < blockCount; i += 1) {
    const y = startY + i * (blockHeight + gap);
    const widthRatio = i % 3 === 0 ? 0.74 : i % 3 === 1 ? 0.58 : 0.66;
    const x = canvas.width * (i % 2 === 0 ? 0.1 : 0.18);

    ctx.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.82)" : "rgba(255,255,255,0.58)";
    roundRect(ctx, x, y, canvas.width * widthRatio, blockHeight, canvas.width * 0.02);
    ctx.fill();

    ctx.fillStyle = i % 2 === 0 ? colors[1] : colors[2];
    roundRect(ctx, x + canvas.width * 0.025, y + blockHeight * 0.32, canvas.width * (0.28 + ((index + i) % 3) * 0.07), blockHeight * 0.22, canvas.width * 0.01);
    ctx.fill();
  }
}

function roundRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = Array.from(text);
  let line = "";
  let currentY = y;

  words.forEach((word) => {
    const testLine = line + word;
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, currentY);
      line = word;
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  });

  ctx.fillText(line, x, currentY);
}

function getProjectImages(project) {
  // Replace this generated list with your real work images, for example:
  // return ["assets/wechat/tea-01.jpg", "assets/wechat/tea-02.jpg"];
  return Array.from({ length: project.imageCount }, (_, index) => makePlaceholder(project, index));
}

function getCoverImage(project) {
  // Replace with a dedicated cover if you have one, for example:
  // return "assets/covers/tea-longform.jpg";
  return makePlaceholder(project, 0, "cover");
}

function createProjectCard(project) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "project-card";
  button.innerHTML = `
    <span class="project-cover">
      <img src="${getCoverImage(project)}" alt="${project.title}" loading="lazy" />
    </span>
    <span class="project-meta">
      <h3>${project.title}</h3>
      <span class="project-tags">
        <span>${categoryMap[project.category]}</span>
        <span>${project.clientType}</span>
      </span>
    </span>
  `;
  button.addEventListener("click", () => openProject(project));
  return button;
}

const spotlightProjects = projects.slice(0, 7);
let spotlightIndex = 0;
let spotlightDragStartX = null;

function getSpotlightItems() {
  return spotlightProjects.map((project) => ({
    title: project.title,
    image: getCoverImage(project),
  }));
}

function renderSpotlightGallery() {
  if (!spotlightGallery) return;
  const items = getSpotlightItems();
  spotlightGallery.innerHTML = "";

  items.forEach((item, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "spotlight-gallery-card";
    card.setAttribute("aria-label", item.title);
    card.innerHTML = `<img src="${item.image}" alt="${item.title}" loading="lazy" />`;

    const rawOffset = index - spotlightIndex;
    const loopOffset =
      rawOffset > items.length / 2
        ? rawOffset - items.length
        : rawOffset < -items.length / 2
          ? rawOffset + items.length
          : rawOffset;

    const absOffset = Math.abs(loopOffset);
    const x = loopOffset * 165;
    const y = absOffset * 24;
    const rotate = loopOffset * -7;
    const scale = Math.max(0.66, 1 - absOffset * 0.12);
    const opacity = Math.max(0.18, 1 - absOffset * 0.18);
    const zIndex = 30 - absOffset;

    card.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px) rotate(${rotate}deg) scale(${scale})`;
    card.style.opacity = opacity;
    card.style.zIndex = zIndex;

    if (absOffset === 0) {
      card.classList.add("is-active");
    }

    card.addEventListener("click", () => {
      spotlightIndex = index;
      renderSpotlightGallery();
    });

    spotlightGallery.appendChild(card);
  });
}

function shiftSpotlightGallery(direction) {
  const count = spotlightProjects.length;
  spotlightIndex = (spotlightIndex + direction + count) % count;
  renderSpotlightGallery();
}

function renderFilters() {
  filterBar.innerHTML = "";
  categories.forEach((category) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `filter-button${category.id === activeCategory ? " is-active" : ""}`;
    button.textContent = category.label;
    button.addEventListener("click", () => {
      activeCategory = category.id;
      renderFilters();
      renderProjects();
    });
    filterBar.appendChild(button);
  });
}

function renderProjects() {
  const visibleProjects = activeCategory === "all" ? projects : projects.filter((project) => project.category === activeCategory);
  projectGrid.innerHTML = "";
  visibleProjects.forEach((project) => projectGrid.appendChild(createProjectCard(project)));
}

function renderFeatured() {
  featuredGrid.innerHTML = "";
  projects.filter((project) => project.featured).forEach((project) => featuredGrid.appendChild(createProjectCard(project)));
}

function openProject(project) {
  modalTitle.textContent = project.title;
  modalCategory.textContent = categoryMap[project.category];
  modalClient.textContent = `客户类型：${project.clientType}`;
  modalGallery.innerHTML = "";

  getProjectImages(project).forEach((src, index) => {
    const imageButton = document.createElement("button");
    imageButton.type = "button";
    imageButton.className = "modal-image-button";
    imageButton.innerHTML = `<img src="${src}" alt="${project.title} 作品图 ${index + 1}" loading="lazy" />`;
    imageButton.addEventListener("click", () => openLightbox(src, `${project.title} 作品图 ${index + 1}`));
    modalGallery.appendChild(imageButton);
  });

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeProject() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

function openLightbox(src, alt) {
  lightboxImage.src = src;
  lightboxImage.alt = alt;
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
}

function closeLightbox() {
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";
}

document.querySelectorAll("[data-close-modal]").forEach((element) => {
  element.addEventListener("click", closeProject);
});

document.querySelector(".lightbox-close").addEventListener("click", closeLightbox);

if (startButton) {
  startButton.addEventListener("click", () => openHiddenPage(workSection));
}

if (spotlightGallery) {
  spotlightGallery.addEventListener(
    "wheel",
    (event) => {
      event.preventDefault();
      shiftSpotlightGallery(event.deltaY > 0 ? 1 : -1);
    },
    { passive: false }
  );

  spotlightGallery.addEventListener("pointerdown", (event) => {
    spotlightDragStartX = event.clientX;
  });

  spotlightGallery.addEventListener("pointerup", (event) => {
    if (spotlightDragStartX === null) return;
    const delta = event.clientX - spotlightDragStartX;
    if (Math.abs(delta) > 30) {
      shiftSpotlightGallery(delta < 0 ? 1 : -1);
    }
    spotlightDragStartX = null;
  });

  spotlightGallery.addEventListener("pointerleave", () => {
    spotlightDragStartX = null;
  });
}

document.querySelectorAll('.site-nav a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");
    if (!targetId || targetId === "#top") return;
    const target = document.querySelector(targetId);
    if (!target) return;

    if (document.body.classList.contains("home-only")) {
      event.preventDefault();
      openHiddenPage(target);
    }
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeLightbox();
    closeProject();
  }
});

renderFeatured();
renderFilters();
renderProjects();
renderSpotlightGallery();
