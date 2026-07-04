const tabs = document.querySelectorAll(".tab-button");
const panels = document.querySelectorAll(".tab-panel");
const dayLinks = document.querySelectorAll(".day-jump a");

function activateTab(tabId) {
  tabs.forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.tab === tabId);
  });
  panels.forEach((panel) => {
    panel.classList.toggle("active", panel.id === tabId);
  });
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    activateTab(tab.dataset.tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

document.querySelectorAll("input[data-save]").forEach((input) => {
  const key = `tokyo2026:${input.dataset.save}`;
  input.checked = localStorage.getItem(key) === "true";
  input.addEventListener("change", () => {
    localStorage.setItem(key, input.checked ? "true" : "false");
  });
});

const imageQueries = {
  "steam-eye": "蒸気でホットアイマスク 商品",
  foundation: "DECORTE Shiseido foundation Japan product",
  "cezanne-blue": "CEZANNE blue tone up base product",
  "cezanne-powder": "CEZANNE highlighting powder product",
  rosyrosa: "Rosy Rosa makeup sponge product",
  canmake: "CANMAKE creamy touch liner product",
  "fancl-oil": "FANCL mild cleansing oil product",
  "fancl-clay": "FANCL pore clay gel product",
  eczema: "Japan eczema cream product",
  mommy: "KissMe Mommy UV Aqua Milk sunscreen product",
  sofina: "SOFINA Primavista face wash gel product",
  biore: "Biore The Face yellow bottle pore mousse product",
  carte: "Carte HD cleansing gel product",
  "cle-de-peau": "Cle de Peau Beaute primer product",
  "n2-perfume": "Loft N2 perfume oil product",
  shiro: "SHIRO fragrance skincare product Japan",
  hachigo: "Ginza Hachigo ramen",
  kayanoya: "Kayanoya dashi pack product",
  kombu: "塩昆布 日本 商品",
  "egg-sauce": "卵かけご飯 醤油 たれ 商品",
  seasoning: "日本 万能調味料 商品",
  ippodo: "Ippodo matcha product",
  mintia: "Mintia candy product",
  "lawson-crab": "Lawson crab stick Japan product",
  "banana-cake": "Tokyo Banana cake product",
  "3coins-box": "3COINS microwave container product",
  "3coins-cup": "3COINS car drink holder product",
  "3coins-pouch": "3COINS 三つ折り 化粧ポーチ product",
  "standard-products": "Standard Products Japan lifestyle goods",
  montbell: "mont-bell Japan outdoor goods",
  "muji-peeler": "MUJI peeler Japan product",
  "muji-draining-spoon": "無印良品 水切りスプーン product",
  "muji-incense": "MUJI incense Japan product",
  "muji-underwear": "MUJI women boxer shorts product",
  "muji-period-shorts": "無印良品 サニタリーショーツ ボクサー product",
  "muji-jewelry": "MUJI jewelry storage pouch product",
  panasonic: "Panasonic hair dryer Japan product",
  uniqlo: "UNIQLO Tokyo t-shirt underwear HEATTECH cashmere product",
  "camera-shops": "Kitamura Camera Map Camera Shinjuku",
  anime: "Yamashiroya Animate anime goods",
};

document.querySelectorAll("#shopping input[data-save]").forEach((input) => {
  const query = imageQueries[input.dataset.save];
  const label = input.closest("label");
  if (!query || !label) return;

  const link = document.createElement("a");
  link.className = "image-ref";
  link.href = `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(query)}`;
  link.target = "_blank";
  link.rel = "noreferrer";
  link.textContent = "看圖片";
  link.addEventListener("click", (event) => event.stopPropagation());
  label.appendChild(link);
});

const dayPlaceMap = {
  day1: [[0], [1], [], []],
  day2: [[0, 1], [2, 3, 4], [5], [6, 7, 8, 9, 10], [11, 12, 13], [14]],
  day3: [[0, 3, 4, 5, 6], [1, 2], [7, 8, 9, 10, 11], [12]],
  day4: [[0], [1, 2, 3, 4], [5, 6, 7, 8, 9, 10], [11]],
  day5: [[], [], [0, 1, 2], []],
};

Object.entries(dayPlaceMap).forEach(([dayId, blockMap]) => {
  const day = document.getElementById(dayId);
  if (!day) return;

  const blocks = [...day.querySelectorAll(".time-blocks > div")];
  const cards = [...day.querySelectorAll(".place-grid .place-card")];

  blockMap.forEach((cardIndexes, blockIndex) => {
    const block = blocks[blockIndex];
    if (!block) return;

    cardIndexes.forEach((cardIndex) => {
      const card = cards[cardIndex];
      if (card) block.appendChild(card);
    });
  });
});

const dayObserver = new IntersectionObserver(
  (entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!visible) return;

    dayLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${visible.target.id}`);
    });
  },
  {
    rootMargin: "-42% 0px -48% 0px",
    threshold: [0.1, 0.25, 0.5],
  },
);

document.querySelectorAll(".day-section").forEach((section) => {
  dayObserver.observe(section);
});

document.querySelectorAll(".speak-button").forEach((button) => {
  button.addEventListener("click", () => {
    const text = button.dataset.say;
    if (!text || !("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "ja-JP";
    utterance.rate = 0.82;
    window.speechSynthesis.speak(utterance);
  });
});

const exchangeDialog = document.querySelector(".exchange-dialog");
const exchangeOpenButton = document.querySelector("[data-exchange-open]");
const exchangeCloseButton = document.querySelector("[data-exchange-close]");

exchangeOpenButton?.addEventListener("click", () => {
  if (!exchangeDialog) return;
  exchangeDialog.showModal();
});

exchangeCloseButton?.addEventListener("click", () => {
  exchangeDialog?.close();
});

exchangeDialog?.addEventListener("click", (event) => {
  if (event.target === exchangeDialog) {
    exchangeDialog.close();
  }
});
