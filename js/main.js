/*
 * ギャラリーに載せる写真はここで管理しています。
 * 差し替えたい場合は images/ フォルダに写真を追加し、
 * 下のリストに { file: "ファイル名.jpg", ja: "日本語キャプション", en: "English caption", tall: true/false } を
 * 追加・削除・並び替えするだけでOKです。
 * tall: true にすると、そのマスだけ縦に大きく表示されます。
 */
const galleryPhotos = [
  { file: "exterior.jpg", ja: "京都らしい町家の外観", en: "The townhouse exterior", tall: true },
  { file: "living-day.jpg", ja: "明るいリビングスペース", en: "Bright living space" },
  { file: "living-evening.jpg", ja: "夜はあたたかな灯りに包まれて", en: "Warm lighting in the evening" },
  { file: "window-train.jpg", ja: "窓から眺める京福電車", en: "The retro Keifuku train, seen from the window", tall: true },
  { file: "bedroom-futon.jpg", ja: "ゆったり眠れる寝室", en: "A comfortable bedroom" },
  { file: "bedroom-night.jpg", ja: "夜の寝室のあかり", en: "Soft nighttime bedroom light" },
  { file: "bathroom.jpg", ja: "清潔な浴室", en: "A clean, private bathroom" },
  { file: "toilet.jpg", ja: "こだわりの手洗い・トイレ", en: "A thoughtfully designed powder room" },
  { file: "kitchen.jpg", ja: "自炊もできるキッチン設備", en: "Kitchen appliances for self-catering" },
];

function renderGallery() {
  const grid = document.getElementById("gallery-grid");
  if (!grid) return;
  galleryPhotos.forEach((photo) => {
    const item = document.createElement("div");
    item.className = "gallery-item" + (photo.tall ? " tall" : "");
    item.innerHTML = `
      <img src="images/${photo.file}" alt="${photo.ja}" loading="lazy">
      <div class="gallery-caption">
        <span class="t-ja">${photo.ja}</span><span class="t-en">${photo.en}</span>
      </div>
    `;
    item.addEventListener("click", () => openLightbox(photo));
    grid.appendChild(item);
  });
}

function openLightbox(photo) {
  const lightbox = document.getElementById("lightbox");
  const img = document.getElementById("lightbox-img");
  img.src = `images/${photo.file}`;
  img.alt = photo.ja;
  lightbox.hidden = false;
}

function closeLightbox() {
  document.getElementById("lightbox").hidden = true;
}

function setupLightbox() {
  document.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
  document.getElementById("lightbox").addEventListener("click", (e) => {
    if (e.target.id === "lightbox") closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });
}

function setupLangToggle() {
  const btn = document.getElementById("lang-toggle");
  const body = document.body;
  const saved = localStorage.getItem("ogistay-lang");
  if (saved === "en") {
    body.classList.add("lang-en");
    document.documentElement.lang = "en";
    btn.textContent = "日本語";
  }
  btn.addEventListener("click", () => {
    const isEn = body.classList.toggle("lang-en");
    document.documentElement.lang = isEn ? "en" : "ja";
    btn.textContent = isEn ? "日本語" : "EN";
    localStorage.setItem("ogistay-lang", isEn ? "en" : "ja");
  });
}

function setupHeaderScroll() {
  const header = document.getElementById("site-header");
  const onScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 40);
  };
  window.addEventListener("scroll", onScroll);
  onScroll();
}

document.addEventListener("DOMContentLoaded", () => {
  renderGallery();
  setupLightbox();
  setupLangToggle();
  setupHeaderScroll();
  const yearEl = document.getElementById("footer-year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
