const products = [
  { id: 1, name: "golden", sar: 115, egp: 480, image: "images/golden.jpeg" },
  { id: 2, name: "heart", sar: 80, egp: 320, image: "images/heart.jpeg" },
  { id: 3, name: "cherry", sar: 120, egp: 500, image: "images/cherry.jpeg" },
  {
    id: 4,
    name: "midnight",
    sar: 100,
    egp: 400,
    image: "images/midnight.jpeg",
  },
  { id: 5, name: "pink", sar: 85, egp: 350, image: "images/pink.jpeg" },
  {
    id: 6,
    name: "lavender dream",
    sar: 65,
    egp: 250,
    image: "images/lavender.jpeg",
  },
  { id: 7, name: "bubbles", sar: 60, egp: 240, image: "images/bubbles.jpeg" },
  { id: 8, name: "pearl", sar: 85, egp: 350, image: "images/pearl.jpeg" },
  { id: 9, name: "diamond", sar: 75, egp: 300, image: "images/diamond.jpeg" },
  { id: 10, name: "rose", sar: 70, egp: 280, image: "images/rose.jpeg" },
  {
    id: 11,
    name: "candy shine",
    sar: 70,
    egp: 280,
    image: "images/candy-shine.jpeg",
  },
];

const WHATSAPP_PHONE = "201062773711";

const loginPage = document.getElementById("login-page");
const appShell = document.getElementById("app-shell");
const loginForm = document.getElementById("login-form");
const googleBtn = document.getElementById("google-btn");
const logoutBtn = document.getElementById("logout-btn");

const homePage = document.getElementById("home-page");
const profilePage = document.getElementById("profile-page");
const productsList = document.getElementById("products-list");

const detailsModal = document.getElementById("details-modal");
const closeModalBtn = document.getElementById("close-modal");
const buyBtn = document.getElementById("buy-btn");

const avatarFile = document.getElementById("avatar-file");
const avatarImg = document.getElementById("avatar-img");
const avatarFrame = document.getElementById("avatar-frame");
const avatarZoom = document.getElementById("avatar-zoom");
const shapeChips = document.querySelectorAll(".shape-chip");
const profileForm = document.getElementById("profile-form");
const customerName = document.getElementById("customer-name");
const customerAddress = document.getElementById("customer-address");
const profileSaved = document.getElementById("profile-saved");

let currentProduct = null;

function setItem(key, val) {
  try {
    localStorage.setItem(key, val);
  } catch (e) {}
}

function getItem(key) {
  try {
    return localStorage.getItem(key);
  } catch (e) {
    return null;
  }
}

function enterStore(email = "") {
  setItem("loggedIn", "true");
  if (email) setItem("userEmail", email);
  loginPage.classList.add("hidden");
  appShell.classList.remove("hidden");
  renderProducts();
  loadProfile();
}

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  enterStore(document.getElementById("email").value.trim());
});

googleBtn.addEventListener("click", () => {
  enterStore("google@gmail.com");
});

logoutBtn.addEventListener("click", () => {
  try {
    localStorage.removeItem("loggedIn");
  } catch (e) {}
  appShell.classList.add("hidden");
  loginPage.classList.remove("hidden");
});

document.querySelectorAll(".menu-btn[data-page]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document
      .querySelectorAll(".menu-btn")
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const page = btn.dataset.page;
    homePage.classList.add("hidden");
    profilePage.classList.add("hidden");
    document.getElementById(page).classList.remove("hidden");
  });
});

function renderProducts() {
  productsList.innerHTML = "";
  products.forEach((item) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/260x230/ffe3ec/d6336c?text=${encodeURIComponent(item.name)}'" />
      <div class="card-body">
        <h3>${item.name}</h3>
        <button type="button" class="btn btn-pink full" onclick="showDetails(${item.id})">عرض التفاصيل</button>
      </div>
    `;
    productsList.appendChild(card);
  });
}

window.showDetails = function (id) {
  currentProduct = products.find((p) => p.id === id);
  if (!currentProduct) return;

  document.getElementById("detail-img").src = currentProduct.image;
  document.getElementById("detail-name").textContent = currentProduct.name;
  document.getElementById("detail-sar").textContent =
    `${currentProduct.sar} ريال`;
  document.getElementById("detail-egp").textContent =
    `${currentProduct.egp} جنيه`;
  detailsModal.classList.remove("hidden");
};

closeModalBtn.addEventListener("click", () =>
  detailsModal.classList.add("hidden"),
);
detailsModal.addEventListener("click", (e) => {
  if (e.target === detailsModal) detailsModal.classList.add("hidden");
});

buyBtn.addEventListener("click", () => {
  if (!currentProduct) return;
  const saved = JSON.parse(getItem("profileInfo") || "{}");
  const name = saved.name || "غير مكتوب";
  const address = saved.address || "غير مكتوب";
  const email = getItem("userEmail") || "غير مسجل";

  const text = `طلب شراء جديد من متجر الخرز 🌸
المنتج: ${currentProduct.name}
السعر: ${currentProduct.sar} ريال / ${currentProduct.egp} جنيه
------------------
الاسم: ${name}
العنوان: ${address}
البريد: ${email}`;

  window.open(
    `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`,
    "_blank",
  );
});

avatarFile.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    avatarImg.src = ev.target.result;
    setItem("avatarPic", ev.target.result);
  };
  reader.readAsDataURL(file);
});

shapeChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    shapeChips.forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    avatarFrame.className = "avatar-frame " + chip.dataset.shape;
    setItem("avatarShape", chip.dataset.shape);
  });
});

avatarZoom.addEventListener("input", () => {
  avatarImg.style.transform = `scale(${avatarZoom.value})`;
  setItem("avatarZoom", avatarZoom.value);
});

profileForm.addEventListener("submit", (e) => {
  e.preventDefault();
  setItem(
    "profileInfo",
    JSON.stringify({
      name: customerName.value.trim(),
      address: customerAddress.value.trim(),
    }),
  );
  profileSaved.classList.remove("hidden");
  setTimeout(() => profileSaved.classList.add("hidden"), 2500);
});

function loadProfile() {
  const saved = JSON.parse(getItem("profileInfo") || "null");
  if (saved) {
    customerName.value = saved.name || "";
    customerAddress.value = saved.address || "";
  }
  const pic = getItem("avatarPic");
  if (pic) avatarImg.src = pic;

  const shape = getItem("avatarShape");
  if (shape) {
    avatarFrame.className = "avatar-frame " + shape;
    shapeChips.forEach((c) =>
      c.classList.toggle("active", c.dataset.shape === shape),
    );
  }

  const zoom = getItem("avatarZoom");
  if (zoom) {
    avatarZoom.value = zoom;
    avatarImg.style.transform = `scale(${zoom})`;
  }
}

if (getItem("loggedIn") === "true") {
  enterStore();
}
