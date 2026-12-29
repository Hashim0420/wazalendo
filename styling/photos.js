// Click a gallery photo to enlarge it. Close with X, Esc, or a click outside.
(() => {
  const box = document.getElementById("photo-box");
  if (!box || !box.showModal) return;

  document.querySelectorAll(".photo-tile").forEach((tile) => {
    tile.addEventListener("click", () => {
      const photo = tile.querySelector("img");
      const large = box.querySelector("img");
      large.src = photo.src;
      large.alt = photo.alt;
      box.querySelector("p").textContent = tile.querySelector(".photo-caption").textContent;
      box.showModal();
    });
  });

  box.querySelector("button").addEventListener("click", () => box.close());
  box.addEventListener("click", (e) => {
    if (e.target === box) box.close();
  });
})();
