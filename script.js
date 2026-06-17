// ---- DATA ----
const allPhotos = [
  { src: "Images/BTS official insta update 15_2_26.jpg", favorite: false, deleted: false, collection: "camera" },
  { src: "Images/download (14).jpg", favorite: false, deleted: false, collection: "camera" },
  { src: "Images/Bangtan⭐__#bts #bangtan #bangtansonyeondan #btsicons #btsedits #btsarmy #ot7 #btsphotos #btskpop #btspics #borahae #fyp__.jpg", favorite: true, deleted: false, collection: "screenshots" },
  { src: "Images/download (13).jpg", favorite: false, deleted: false, collection: "camera" },
  { src: "Images/aesthetic umm hmm 💗.jpg", favorite: true, deleted: false, collection: "screenshots" },
  { src: "Images/download (12).jpg", favorite: false, deleted: false, collection: "camera" },
  { src: "Images/download (11).jpg", favorite: false, deleted: false, collection: "camera" },
  { src: "Images/Pin on مرات الحفظ السريع.jpg", favorite: false, deleted: false, collection: "screenshots" },
  { src: "Images/teddy bear.jpg", favorite: true, deleted: false, collection: "camera" },
  { src: "Images/download (10).jpg", favorite: false, deleted: false, collection: "camera" },
  { src: "Images/download (9).jpg", favorite: true, deleted: false, collection: "camera" },
  { src: "Images/download (8).jpg", favorite: false, deleted: false, collection: "camera" },
  { src: "Images/joshua tree 4_2.jpg", favorite: false, deleted: false, collection: "screenshots" },
  { src: "Images/cat love.jpg", favorite: true, deleted: false, collection: "camera" },
  { src: "Images/download (7).jpg", favorite: false, deleted: false, collection: "camera" },
  { src: "Images/download (6).jpg", favorite: false, deleted: false, collection: "camera" },
  { src: "Images/download (5).jpg", favorite: false, deleted: false, collection: "camera" },
  { src: "Images/sunflower 🌻.jpg", favorite: true, deleted: false, collection: "screenshots" },
];

const collections = [
  { id: "camera",      name: "Camera",      icon: "📷" },
  { id: "screenshots", name: "Screenshots", icon: "📸" },
  { id: "favorites",   name: "Favorites",   icon: "❤️" },
  { id: "trash",       name: "Trash",       icon: "🗑️" },
];

let currentView = "camera"; // Default view
let currentIndex = 0; // For slideshow
let activePhotos = [];
let activePhoto = null; // For slideshow

// ---- INIT ----
function init() {
 renderGrid();
 renderCollections();
}

// ---- Theme ----
function toggleTheme() {
  const body = document.body;
  const label = document.getElementById("theme-label");
  if (body.classList.contains("dark")) {
    body.classList.replace("dark", "light");
    label.textContent = "Light";
  } else {
    body.classList.replace("light", "dark");
    label.textContent = "Dark";
  }
}
// ---- TABS ----
function switchTab(tab) {
  document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.getElementById("back-btn").classList.remove("show");

  if (tab === "photos") {
    document.querySelectorAll(".tab")[0].classList.add("active");
    document.getElementById("photos-view").classList.add("active");
    currentView = "all";
    renderGrid();
  } else {
    document.querySelectorAll(".tab")[1].classList.add("active");
    document.getElementById("collections-view").classList.add("active");
    renderCollections();
  }
}

// ---- RENDER GRID ----
function renderGrid(filter = "all") {
  const grid = document.getElementById("photo-grid");
  grid.innerHTML = "";

  if (filter === "all") {
    activePhotos = allPhotos.filter(p => !p.deleted);
  } else if (filter === "favorites") {
    activePhotos = allPhotos.filter(p => p.favorite && !p.deleted);
  } else if (filter === "trash") {
    activePhotos = allPhotos.filter(p => p.deleted);
  } else {
    activePhotos = allPhotos.filter(p => p.collection === filter && !p.deleted);
  }

  activePhotos.forEach((photo, index) => {
    const card = document.createElement("div");
    card.className = "collection-card";
    card.style.animationDelay = `${index * 0.1}s`;
    card.innerHTML = `
      <img src="${toBrowserPath(photo.src)}" alt="photo" loading="lazy" />
      ${photo.favorite ? '<span class="heart-badge">♥</span>' : ''}
    `;
    card.onclick = () => openLightbox(index);
    grid.appendChild(card);
  });
}

// ---- RENDER COLLECTIONS ----
function renderCollections() {
  const grid = document.getElementById("collections-grid");
  grid.innerHTML = "";

  collections.forEach(col => {
    let photos;
    if (col.id === "favorites") photos = allPhotos.filter(p => p.favorite && !p.deleted);
    else if (col.id === "trash") photos = allPhotos.filter(p => p.deleted);
    else photos = allPhotos.filter(p => p.collection === col.id && !p.deleted);

    const cover = photos[0]?.src || "";
    const card = document.createElement("div");
    card.className = "collection-card";
    card.innerHTML = `
      ${cover
        ? `<img src="${toBrowserPath(cover)}" alt="${col.name}" />`
        : `<div style="aspect-ratio:1;background:var(--surface);display:flex;align-items:center;justify-content:center;font-size:48px">${col.icon}</div>`
      }
      <div class="collection-info">
        <h3>${col.name}</h3>
        <span>${photos.length} items</span>
      </div>
    `;
    card.onclick = () => openCollection(col.id);
    grid.appendChild(card);
  });
}

// ---- OPEN COLLECTION ----
function openCollection(id) {
  switchTab("photos");
  document.querySelectorAll(".tab")[0].classList.add("active");
  document.getElementById("photos-view").classList.add("active");
  currentView = id;
  renderGrid(id);
  document.getElementById("back-btn").classList.add("show");
  document.querySelector(".tabs").style.display = "none";
}

function goBackToCollections() {
  document.getElementById("back-btn").classList.remove("show");
  document.querySelector(".tabs").style.display = "flex";
  switchTab("collections");
}

// ---- LIGHTBOX ----
function openLightbox(index) {
  currentIndex = index;
  updateLightbox();
  document.getElementById("lightbox").classList.add("open");
}

function closeLightbox() {
  document.getElementById("lightbox").classList.remove("open");
}

function updateLightbox() {
  const photo = activePhotos[currentIndex];
  document.getElementById("lb-img").src = toBrowserPath(photo.src);
  const heartBtn = document.querySelector(".lb-heart");
  heartBtn.textContent = photo.favorite ? "♥" : "♡";
  heartBtn.style.color = photo.favorite ? "#ff4d6d" : "white";
}

function toBrowserPath(path) {
  return path.split("/").map(segment => encodeURIComponent(segment)).join("/");
}

function navigate(dir) {
  currentIndex = (currentIndex + dir + activePhotos.length) % activePhotos.length;
  updateLightbox();
}

// ---- FAVORITE ----
function toggleFavorite() {
  const photo = activePhotos[currentIndex];
  const realIndex = allPhotos.indexOf(photo);
  allPhotos[realIndex].favorite = !allPhotos[realIndex].favorite;
  updateLightbox();
  renderGrid(currentView);
}

// ---- DELETE ----
function deletePhoto() {
  const photo = activePhotos[currentIndex];
  const realIndex = allPhotos.indexOf(photo);

  if (currentView === "trash") {
    // permanent delete
    allPhotos.splice(realIndex, 1);
  } else {
    allPhotos[realIndex].deleted = true;
  }

  closeLightbox();
  renderGrid(currentView);
  renderCollections();
}

// ---- UPLOAD ----
function handleUpload(event) {
  const files = Array.from(event.target.files);
  files.forEach(file => {
    const url = URL.createObjectURL(file);
    allPhotos.unshift({
      src: url,
      favorite: false,
      deleted: false,
      collection: "camera"
    });
  });
  renderGrid(currentView);
  renderCollections();
}

// ---- KEYBOARD NAV ----
document.addEventListener("keydown", e => {
  const lb = document.getElementById("lightbox");
  if (!lb.classList.contains("open")) return;
  if (e.key === "ArrowRight") navigate(1);
  if (e.key === "ArrowLeft") navigate(-1);
  if (e.key === "Escape") closeLightbox();
});

function toggleSettings() {
  document.getElementById("settings-dropdown").classList.toggle("open");
}

// close dropdown when clicking outside
document.addEventListener("click", (e) => {
  const wrapper = document.querySelector(".settings-wrapper");
  const dropdown = document.getElementById("settings-dropdown");
  if (wrapper && !wrapper.contains(e.target)) {
    dropdown.classList.remove("open");
  }
});

let sortOrder = "newest";

function setSort(order) {
  sortOrder = order;
  if (order === "oldest") {
    allPhotos.reverse();
  } else {
    allPhotos.reverse();
  }
  renderGrid(currentView);
  renderCollections();
  toggleSettings();
}

// ---- START ----
init();