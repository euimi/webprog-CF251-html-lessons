const LIBRARY = {
  "anime": [
    { title: "The Fragrant Flower Blooms with Dignity", cover: POSTERS.kaoru, status: "", rating: "", fav: false, review: "" },
    { title: "Vinland Saga", cover: POSTERS.vinland, status: "", rating: "", fav: false, review: "" },
    { title: "Tougen Anki", cover: POSTERS.tougen, status: "", rating: "", fav: false, review: "" },
    { title: "Mashle: Magic and Muscles", cover: POSTERS.mashle, status: "", rating: "", fav: false, review: "" },
    { title: "Hunter x Hunter", cover: POSTERS.hxh, status: "", rating: "", fav: false, review: "" },
    { title: "One Punch Man", cover: POSTERS.opm, status: "", rating: "", fav: false, review: "" },
    { title: "Dr. Stone", cover: POSTERS.drstone, status: "", rating: "", fav: false, review: "" },
    { title: "That Time I Got Reincarnated as a Slime", cover: POSTERS.slime, status: "", rating: "", fav: false, review: "" },
    { title: "Food Wars! Shokugeki no Soma", cover: POSTERS.soma, status: "", rating: "", fav: false, review: "" },
    { title: "Overlord III", cover: POSTERS.overlord, status: "", rating: "", fav: false, review: "" },
    { title: "Black Clover", cover: POSTERS.clover, status: "", rating: "", fav: false, review: "" },
    { title: "Bleach", cover: POSTERS.bleach, status: "", rating: "", fav: false, review: "" },
    { title: "The Rising of the Shield Hero", cover: POSTERS.shield, status: "", rating: "", fav: false, review: "" },
    { title: "Gachiakuta", cover: POSTERS.gachi, status: "", rating: "", fav: false, review: "" },
    { title: "Neon Genesis Evangelion", cover: POSTERS.eva, status: "", rating: "", fav: false, review: "" },
    { title: "Frieren: Beyond Journey's End", cover: POSTERS.frieren, status: "", rating: "", fav: false, review: "" },
    { title: "Fruits Basket", cover: POSTERS.furuba, status: "", rating: "", fav: false, review: "" }
  ],
  "kdramas": [
    { title: "Kdrama title 1", cover: "assets/media/kdrama1.jpg", status: "completed", rating: "", fav: false, review: "" }
  ],
  "tv series": [
    { title: "The Body", cover: POSTERS.body, status: "", rating: "", fav: false, review: "" },
    { title: "Emily in Paris", cover: POSTERS.paris, status: "", rating: "", fav: false, review: "" },
    { title: "Ginny & Georgia", cover: POSTERS.ginny, status: "", rating: "", fav: false, review: "" },
    { title: "Law & Order: Special Victims Unit", cover: POSTERS.svu, status: "", rating: "", fav: false, review: "" },
    { title: "The Mentalist", cover: POSTERS.mentalist, status: "", rating: "", fav: false, review: "" },
    { title: "Breaking Bad", cover: POSTERS.bb, status: "", rating: "", fav: false, review: "" },
    { title: "Shameless", cover: POSTERS.shameless, status: "", rating: "", fav: false, review: "" },
    { title: "Stranger Things", cover: POSTERS.stranger, status: "", rating: "", fav: false, review: "" },
    { title: "Suits", cover: POSTERS.suits, status: "", rating: "", fav: false, review: "" }
  ],
  "movies": [
    { title: "Movie title 1", cover: "assets/media/movie1.jpg", status: "plan to watch", rating: "", fav: false, review: "" }
  ]
};

(function () {
  const $ = id => document.getElementById(id);
  let category = "anime";

  const meta = i => [i.status, i.rating ? i.rating + "/10" : ""].filter(Boolean).join(" · ");

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function picture(img, item) {
    img.hidden = false;
    img.onerror = () => { img.hidden = true; };
    img.src = item.cover;
    img.alt = item.title;
  }

  function buttons(box, names, current, pick) {
    box.replaceChildren(...names.map(name => {
      const b = el("button", name === current ? "active" : "", name);
      b.type = "button";
      b.onclick = () => { pick(name); render(); };
      return b;
    }));
  }

  function show(details) {
    $("details").hidden = !details;
    $("collection").hidden = details;
  }

  function open(item) {
    picture($("dCover"), item);
    $("dTitle").textContent = item.title;
    $("dMeta").textContent = meta(item);
    $("dSynopsis").textContent = item.synopsis || "no synopsis available.";
    $("dReview").textContent = item.review || "nothing written yet . .";
    show(true);
  }

  function render() {
    show(false);
    buttons($("tabs"), Object.keys(LIBRARY), category, n => { category = n; });

    const items = LIBRARY[category];

    $("grid").replaceChildren(...items.map(item => {
      const card = el("button", "lace card");
      card.type = "button";
      const frame = el("span", "frame");
      const img = el("img");
      picture(img, item);
      const info = el("span", "hover", item.title);
      info.append(el("small", "", meta(item)));
      frame.append(img, info);
      if (item.fav) frame.append(el("span", "heart", "♡"));
      card.append(frame);
      card.onclick = () => open(item);
      return card;
    }));
    if (!items.length) $("grid").append(el("p", "empty", "nothing here yet ♡"));
  }

  const filters = $("filters");
  if (filters) filters.remove();
  $("back").onclick = () => show(false);
  render();
})();
