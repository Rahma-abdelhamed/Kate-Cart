const cursor = document.getElementById("cursor");
let hasMouse = false;

window.addEventListener(
  "mousemove",
  () => {
    if (!hasMouse) {
      hasMouse = true;
      cursor.classList.add("visible");
      document.body.style.cursor = "none";
    }
  },
  { once: false }
);

document.addEventListener("mousemove", (e) => {
  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";
});

document
  .querySelectorAll("a, button, .shake-card, .ing-card, .hero-pill")
  .forEach((el) => {
    el.addEventListener("mouseenter", () => cursor.classList.add("big"));
    el.addEventListener("mouseleave", () => cursor.classList.remove("big"));
  });


/* ======================================================
     HERO FLAVOR SWITCHER
     ====================================================== */
const heroImg = document.getElementById("heroShakeImg");
const pills = document.querySelectorAll(".hero-pill");
const shakeImgs = [
  "photo/attractive-woman-wearing-hat-posing-black-background_1-removebg-preview.png",
  "photo/image 25.png",
  "photo/g92-2-500x500 1.png",
  "photo/ak-900-01-500x500 1.png"
];
let heroIdx = 0;

function switchFlavor(idx) {
  heroIdx = idx;
  heroImg.style.opacity = "0";
  setTimeout(() => {
    heroImg.src = shakeImgs[heroIdx];
    heroImg.style.opacity = "1";
  }, 220);
  pills.forEach((p, i) => p.classList.toggle("active", i === heroIdx));
}

heroImg.addEventListener("click", () =>
  switchFlavor((heroIdx + 1) % shakeImgs.length)
);
pills.forEach((pill, i) =>
  pill.addEventListener("click", () => switchFlavor(i))
);
