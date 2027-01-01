// ============================================================
// FRAMEORA — EDIT FROM HERE
// To add a new video: place the file in its category folder
// inside "videos" and add one line to that category below.
// Graphics: add poster/banner/label/thumbnail images to
// "graphics" and list them in the graphics items.
// CV files: cv-3d.jpg and cv-2d.jpg
// ============================================================
const CONFIG = {
  whatsapp: "918707661640",
  categories: [
    {
      icon: "🧊",
      title: "3D Animation",
      text: "Character animation, product animation, 3D modelling and cinematic 3D films crafted frame by frame.",
      tags: ["3D Animation", "Product", "Character", "3D Model", "Modelling"],
      items: [
                { type: "video", src: "3d-animation-1.mp4", title: "3D Animation" },
        { type: "video", src: "3d-animation-2.mp4", title: "3D Animation" },
        { type: "video", src: "3d-animation-3.mp4", title: "3D Animation" },
        { type: "video", src: "3d-animation-4.mp4", title: "3D Animation" },
        { type: "video", src: "3d-animation-5.mp4", title: "3D Animation" },
        { type: "video", src: "3d-animation-6.mp4", title: "3D Animation" },
        { type: "video", src: "3d-animation-7.mp4", title: "3D Animation" },
        { type: "video", src: "3d-product-animation-1.mp4", title: "3D Product Animation" },
        { type: "video", src: "3d-product-animation-2.mp4", title: "3D Product Animation" }
      ]
    },
    {
      icon: "🎥",
      title: "CGI Videos",
      text: "Photorealistic CGI product films and brand visuals that make products look larger than life.",
      tags: ["CGI Films", "Product CGI", "Brand Visuals"],
      items: [
        { type: "video", src: "cgi-1.mp4", title: "CGI Film" },
        { type: "video", src: "cgi-2.mp4", title: "CGI Film" },
        { type: "video", src: "cgi-3.mp4", title: "CGI Film" },
        { type: "video", src: "cgi-4.mp4", title: "CGI Film" }
      ]
    },
    {
      icon: "✏️",
      title: "2D Animation",
      text: "Expressive 2D story animation, cartoon films and explainer videos with memorable characters.",
      tags: ["Story Animation", "Cartoon", "Explainer"],
      items: [
        { type: "video", src: "2d-animation-1.mp4", title: "2D Animation Story" },
        { type: "video", src: "2d-animation-2.mp4", title: "2D Animation Story" }
      ]
    },
    {
      icon: "🎨",
      title: "Graphics",
      text: "Posters, banners, labels and thumbnails designed to stop the scroll and strengthen your brand.",
      tags: ["Poster", "Banner", "Label", "Thumbnail"],
      items: [
        { type: "image", src: "poster-1.png", title: "Poster Design" },
        { type: "image", src: "poster-2.png", title: "Poster Design" },
        { type: "image", src: "poster-3.png", title: "Poster Design" },
        { type: "image", src: "poster-4.png", title: "Poster Design" }
      ]
    },
    {
      icon: "🤖",
      title: "AI Videos",
      text: "AI product films, runway-style visuals, walkthroughs and scroll-stopping AI advertisements.",
      tags: ["AI Product Films", "Walkthrough", "AI Ads"],
      items: [
        { type: "video", src: "ai-video-1.mp4", title: "AI Video" },
        { type: "video", src: "ai-video-2.mp4", title: "AI Video" },
        { type: "video", src: "ai-video-3.mp4", title: "AI Video" },
        { type: "video", src: "ai-video-4.mp4", title: "AI Video" },
        { type: "video", src: "ai-video-5.mp4", title: "AI Video" },
        { type: "video", src: "ai-video-6.mp4", title: "AI Video" }
      ]
    },
    {
      icon: "🌐",
      title: "Websites",
      text: "Modern business websites with online booking, patient reports, WhatsApp ordering and easy updates.",
      tags: ["Business Website", "Booking", "Reports Portal", "WhatsApp"],
      items: [
        { type: "link", src: "website-vyas.jpg", url: "https://vyas-diagnostic-center-psi.vercel.app/", title: "Vyas Diagnostic Centre — Website with Booking & Reports" },
        { type: "link", src: "website-upbite.jpg", url: "https://upbite.vercel.app/", title: "Up Bite — Food Brand Website" },
        { type: "link", src: "website-ganga.jpg", url: "https://gangaeyecare.vercel.app/", title: "Ganga Eye Care — Clinic Website" },
        { type: "link", src: "website-muscleflex.jpg", url: "https://muscleflexgym.vercel.app/", title: "Muscle Flex Gym — Gym Website" }
      ]
    }
  ],
  reviews: [
    { name: "Your review could be here", text: "Client reviews will be featured in this section.", stars: 5 },
    { name: "Your review could be here", text: "Work with FRAMEORA and share your experience.", stars: 5 },
    { name: "Your review could be here", text: "Premium visuals, clear communication and on-time delivery.", stars: 5 }
  ]
};

// ---------- Hero 3D / 2D showreel toggle ----------
const heroVideo = document.getElementById("heroVideo");
const btn3d = document.getElementById("btn3d");
const btn2d = document.getElementById("btn2d");
function setReel(src, activeBtn, otherBtn) {
  if (heroVideo.getAttribute("src") === src) return;
  heroVideo.classList.add("slide");
  setTimeout(() => {
    heroVideo.src = src;
    heroVideo.muted = true;
    heroVideo.play().catch(() => {});
    heroVideo.classList.remove("slide");
  }, 260);
  activeBtn.classList.add("active");
  otherBtn.classList.remove("active");
}
btn3d.addEventListener("click", () => setReel("hero-3d.mp4", btn3d, btn2d));
btn2d.addEventListener("click", () => setReel("hero-2d.mp4", btn2d, btn3d));

// ---------- Modal + slider ----------
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalVideo = document.getElementById("modalVideo");
const modalImg = document.getElementById("modalImg");
const modalText = document.getElementById("modalText");
const slidePrev = document.getElementById("slidePrev");
const slideNext = document.getElementById("slideNext");
const slideCounter = document.getElementById("slideCounter");
const slideDots = document.getElementById("slideDots");
const cvChoices = document.getElementById("cvChoices");
let currentItems = [];
let currentIndex = 0;
let currentCategory = "";

function showSlide(index) {
  if (!currentItems.length) return;
  currentIndex = (index + currentItems.length) % currentItems.length;
  const item = currentItems[currentIndex];
  modalTitle.textContent = currentCategory + " — " + item.title;
  modalText.textContent = "";
  cvChoices.hidden = true;
  if (item.type === "link") {
    modalVideo.pause();
    modalVideo.hidden = true;
    modalImg.hidden = false;
    modalImg.src = item.src;
    modalText.innerHTML = '<a class="btn primary" href="' + item.url + '" target="_blank" rel="noopener">Visit Website →</a>';
  } else if (item.type === "image") {
    modalVideo.pause();
    modalVideo.hidden = true;
    modalImg.hidden = false;
    modalImg.src = item.src;
  } else {
    modalImg.hidden = true;
    modalVideo.hidden = false;
    modalVideo.src = item.src;
    modalVideo.play().catch(() => {});
  }
  const multi = currentItems.length > 1;
  slidePrev.hidden = !multi;
  slideNext.hidden = !multi;
  slideCounter.textContent = multi ? (currentIndex + 1) + " / " + currentItems.length : "";
  slideDots.innerHTML = "";
  currentItems.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "dot" + (i === currentIndex ? " active" : "");
    dot.setAttribute("aria-label", "Go to item " + (i + 1));
    dot.addEventListener("click", () => showSlide(i));
    slideDots.appendChild(dot);
  });
}

function openCategory(category) {
  currentCategory = category.title;
  currentItems = category.items;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  if (!currentItems.length) {
    modalTitle.textContent = category.title;
    modalVideo.hidden = true;
    modalImg.hidden = true;
    slidePrev.hidden = true;
    slideNext.hidden = true;
    slideCounter.textContent = "";
    slideDots.innerHTML = "";
    cvChoices.hidden = true;
    modalText.textContent = "New graphics work is coming soon. Contact us to see our latest designs.";
    return;
  }
  showSlide(0);
}

function openCV(src, name) {
  currentItems = [];
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  modalTitle.textContent = name;
  modalVideo.pause();
  modalVideo.hidden = true;
  slidePrev.hidden = true;
  slideNext.hidden = true;
  slideCounter.textContent = "";
  slideDots.innerHTML = "";
  cvChoices.hidden = true;
  modalImg.hidden = false;
  modalText.textContent = "";
  modalImg.onerror = () => {
    modalImg.hidden = true;
    modalText.textContent = "This CV will be added soon.";
  };
  modalImg.src = src;
}

function openCVChoices() {
  currentItems = [];
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  modalTitle.textContent = "Our CVs";
  modalVideo.pause();
  modalVideo.hidden = true;
  modalImg.hidden = true;
  slidePrev.hidden = true;
  slideNext.hidden = true;
  slideCounter.textContent = "";
  slideDots.innerHTML = "";
  modalText.textContent = "Choose a CV to view.";
  cvChoices.hidden = false;
}

function closeModal() {
  modal.hidden = true;
  modalVideo.pause();
  modalVideo.removeAttribute("src");
  modalVideo.load();
  document.body.style.overflow = "";
}

slidePrev.addEventListener("click", () => showSlide(currentIndex - 1));
slideNext.addEventListener("click", () => showSlide(currentIndex + 1));
document.getElementById("modalClose").addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", e => {
  if (modal.hidden) return;
  if (e.key === "Escape") closeModal();
  if (e.key === "ArrowLeft") showSlide(currentIndex - 1);
  if (e.key === "ArrowRight") showSlide(currentIndex + 1);
});

// Touch swipe on the slider
let touchX = null;
const slider = document.getElementById("slider");
slider.addEventListener("touchstart", e => { touchX = e.touches[0].clientX; }, { passive: true });
slider.addEventListener("touchend", e => {
  if (touchX === null || currentItems.length < 2) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 45) showSlide(currentIndex + (dx < 0 ? 1 : -1));
  touchX = null;
}, { passive: true });

// ---------- Category cards ----------
const categoryGrid = document.getElementById("categoryGrid");
CONFIG.categories.forEach(category => {
  const card = document.createElement("button");
  card.className = "card category-card";
  card.type = "button";
  const firstVideo = category.items.find(item => item.type === "video");
  const firstImage = category.items.find(item => item.type === "image" || item.type === "link");
  const preview = firstVideo
    ? `<video muted loop playsinline autoplay preload="auto" src="${firstVideo.src}#t=0.5"></video>`
    : firstImage
      ? `<img class="category-thumb" src="${firstImage.src}" alt="${category.title}">`
      : `<div class="graphics-preview">🎨</div>`;
  card.innerHTML = `${preview}<div class="work-body">
    <div class="icon">${category.icon}</div>
    <h3>${category.title}</h3>
    <p>${category.text}</p>
    <div class="tag-row">${category.tags.map(tag => `<span>${tag}</span>`).join("")}</div>
    <span class="watch">${category.items.length ? "▶ View Work (" + category.items.length + ")" : "Coming Soon"}</span>
  </div>`;
  const video = card.querySelector("video");
  if (video) {
    card.addEventListener("mouseenter", () => video.play().catch(() => {}));
    card.addEventListener("mouseleave", () => video.pause());
  }
  card.addEventListener("click", () => openCategory(category));
  categoryGrid.appendChild(card);
});

// ---------- Reviews ----------
const reviewGrid = document.getElementById("reviewGrid");
CONFIG.reviews.forEach(review => {
  const card = document.createElement("article");
  card.className = "card review";
  card.innerHTML = `<div class="stars">${"★".repeat(review.stars)}</div><p>"${review.text}"</p><h3>${review.name}</h3>`;
  reviewGrid.appendChild(card);
});

// ---------- CV buttons ----------
document.querySelectorAll("[data-cv]").forEach(button => {
  button.addEventListener("click", () => openCV(button.dataset.cv, button.dataset.name));
});
document.getElementById("cvNavBtn").addEventListener("click", openCVChoices);

// ---------- Contact form to WhatsApp ----------
document.getElementById("projectForm").addEventListener("submit", e => {
  e.preventDefault();
  const form = new FormData(e.target);
  const file = form.get("file");
  const lines = [
    "Hi FRAMEORA, I would like to discuss a project.",
    "Name: " + form.get("name"),
    "Number: " + form.get("mobile"),
    "Project: " + form.get("project"),
    "Details: " + (form.get("details") || "-"),
    file && file.name ? "My file: " + file.name + " (I will attach it in this chat)" : ""
  ].filter(Boolean).join("\n");
  window.open("https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(lines), "_blank");
});

// ---------- Scroll reveal animation ----------
const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) {
    entry.target.classList.add("in");
    observer.unobserve(entry.target);
  }
}), { threshold: 0.12 });
document.querySelectorAll(".section .wrap, .card").forEach(el => {
  el.classList.add("reveal");
  observer.observe(el);
});

// ---------- Hamburger menu ----------
const menuBtn = document.getElementById("menuBtn");
const mainNav = document.getElementById("mainNav");
menuBtn.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuBtn.innerHTML = open ? 'CLOSE <span>✕</span>' : 'MENU <span>☰</span>';
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuBtn.innerHTML = 'MENU <span>☰</span>';
}));
