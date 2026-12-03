(() => {
  const grid = document.getElementById("home-band-grid");
  const pool = document.getElementById("home-band-pool");

  if (!grid || !pool) return;

  const bands = Array.from(pool.content.querySelectorAll(".home-band-card"));

  for (let index = bands.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [bands[index], bands[randomIndex]] = [bands[randomIndex], bands[index]];
  }

  const featuredBands = bands.slice(0, 4).map((band) => {
    const card = band.cloneNode(true);
    card.querySelectorAll("img[data-src]").forEach((image) => {
      image.src = image.dataset.src;
      image.removeAttribute("data-src");
    });
    return card;
  });

  if (featuredBands.length === 4) grid.replaceChildren(...featuredBands);
})();
