(() => {
  const grid = document.getElementById("home-band-grid");
  const pool = document.getElementById("home-band-pool");

  if (!grid || !pool) return;

  const bands = Array.from(pool.content.querySelectorAll(".home-band-card"));
  const tagColorClasses = [
    "lineup-tag--storm",
    "lineup-tag--coral",
    "lineup-tag--cream",
  ];

  const shuffled = (items) => {
    const result = [...items];
    for (let index = result.length - 1; index > 0; index -= 1) {
      const randomIndex = Math.floor(Math.random() * (index + 1));
      [result[index], result[randomIndex]] = [result[randomIndex], result[index]];
    }
    return result;
  };

  const balancedTagColorSequence = (count) => {
    const colorOrder = shuffled(tagColorClasses);
    const colorCounts = new Map(colorOrder.map((color) => [color, Math.floor(count / colorOrder.length)]));
    for (let index = 0; index < count % colorOrder.length; index += 1) {
      const color = colorOrder[index];
      colorCounts.set(color, colorCounts.get(color) + 1);
    }

    const sequence = [];
    let previousColor = null;
    while (sequence.length < count) {
      const available = colorOrder.filter((color) => colorCounts.get(color) > 0 && color !== previousColor);
      const candidates = available.length
        ? available
        : colorOrder.filter((color) => colorCounts.get(color) > 0);
      const maxRemaining = Math.max(...candidates.map((color) => colorCounts.get(color)));
      const mostAvailable = candidates.filter((color) => colorCounts.get(color) === maxRemaining);
      const color = mostAvailable[Math.floor(Math.random() * mostAvailable.length)];

      sequence.push(color);
      colorCounts.set(color, colorCounts.get(color) - 1);
      previousColor = color;
    }

    return sequence;
  };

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

  const tagColors = balancedTagColorSequence(featuredBands.length);
  featuredBands.forEach((card, index) => {
    const tag = card.querySelector(".home-band-tag");
    if (!tag) return;
    tag.classList.remove(...tagColorClasses);
    tag.classList.add(tagColors[index]);
  });

  if (featuredBands.length === 4) grid.replaceChildren(...featuredBands);
})();
