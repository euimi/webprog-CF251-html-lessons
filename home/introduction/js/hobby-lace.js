(function () {
  const PIC = "https://i.pinimg.com/1200x/a1/eb/6e/a1eb6e5f2f3a7e951cbcd1332ee30da7.jpg";
  const HOBBIES = {
    games: [
      ["playing now", "Fortnite", "", "", "assets/media/games/fortnite.jpg"],
      ["playing now", "Mobile Legends", "", "", "assets/media/games/mlbb.jpg"],
      ["playing now", "Roblox", "", "", "assets/media/games/roblox.jpg"],
      ["playing now", "Valorant", "", "", "assets/media/games/valorant.jpg"],
      ["played", "Assassin's Creed: Brotherhood", "", "", "assets/media/games/ac-brotherhood.png"],
      ["played", "Assassin's Creed II", "", "", "assets/media/games/ac-2.png"],
      ["played", "Assassin's Creed: Revelations", "", "", "assets/media/games/ac-revelations.png"],
      ["played", "Assassin's Creed Valhalla", "", "", "assets/media/games/ac-valhalla.png"],
      ["played", "Call of Duty: Modern Warfare II", "", "", "assets/media/games/cod-mw2.png"],
      ["played", "Dead by Daylight", "", "", "assets/media/games/dead-by-daylight.jpg"],
      ["played", "Detroit: Become Human", "", "", "assets/media/games/detroit-become-human.png"],
      ["played", "Grand Theft Auto V", "", "", "assets/media/games/gta-v.jpg"],
      ["played", "Left 4 Dead 2", "", "", "assets/media/games/left-4-dead-2.png"],
      ["played", "Marvel Rivals", "", "", "assets/media/games/marvel-rivals.jpg"],
      ["played", "Minecraft", "", "", "assets/media/games/minecraft.jpg"],
      ["played", "Overwatch", "", "", "assets/media/games/overwatch.jpg"],
      ["played", "Red Dead Redemption 2", "", "", "assets/media/games/rdr2.jpg"],
      ["played", "Rob Run", "", "", "assets/media/games/rob-run.jpg"],
      ["played", "Street Fighter V", "", "", "assets/media/games/street-fighter-5.jpg"],
      ["played", "Tekken 6", "", "", "assets/media/games/tekken-6.jpg"],
      ["played", "Tekken 7", "", "", "assets/media/games/tekken-7.jpg"],
      ["played", "The Walking Dead: Season Two", "", "", "assets/media/games/walking-dead.jpg"],
      ["played", "XDefiant", "", "", "assets/media/games/xdefiant.png"],
      ["screenshots", "Minecraft", "", "", "assets/media/games/screenshots/minecraft.jpg"],
      ["screenshots", "Roblox", "", "", "assets/media/games/screenshots/roblox.jpg"],
      ["screenshots", "Street Fighter", "", "", "assets/media/games/screenshots/street-fighter.jpg"],
      ["screenshots", "Valorant (defeat)", "", "", "assets/media/games/screenshots/valorant-defeat.jpg"],
      ["screenshots", "Valorant (lobby)", "", "", "assets/media/games/screenshots/valorant-lobby.jpg"]
    ],
    cooking: [],

    collecting: [
      ["collection", "My collection", "", "", "assets/media/collection/1.png"],
      ["collection", "My collection", "", "", "assets/media/collection/2.png"],
      ["collection", "My collection", "", "", "assets/media/collection/3.png"],
      ["collection", "My collection", "", "", "assets/media/collection/4.png"]
    ],

    music: [
      ["albums", "The Black Parade", "My Chemical Romance", "", "assets/media/albums/the-black-parade.png", "0FZK97MXMm5mUQ8mtudjuK"],
      ["albums", "Wiped Out!", "The Neighbourhood", "", "assets/media/albums/wiped-out.png", "18iFxjZugvKhuNNMbLjZJF"],
      ["albums", "Cigarettes After Sex", "Cigarettes After Sex", "", "assets/media/albums/cigarettes-after-sex.png", "5OVcAB06ttNop0LKRUUKKD"],
      ["albums", "?", "XXXTENTACION", "", "assets/media/albums/question-mark.png", "2Ti79nwTsont5ZHfdxIzAm"],
      ["albums", "Take Care", "Drake", "", "assets/media/albums/take-care.png", "6X1x82kppWZmDzlXXK3y3q"],
      ["albums", "Rodeo", "Travis Scott", "", "assets/media/albums/album-no-title.png", []],
      ["albums", "PARTYNEXTDOOR", "PARTYNEXTDOOR", "", "assets/media/albums/partynextdoor.png", "1q4B7r3dzzwkarZ1B9bk9e"],
      ["albums", "American Dream", "21 Savage", "", "assets/media/albums/american-dream.png", "2RRYaYHY7fIIdvFlvgb5vq"],
      ["albums", "D>E>A>T>H>M>E>T>A>L", "Panchiko", "", "assets/media/albums/deathmetal.png", "2MASm01cgG0a0CgioQpe6Q"],
      ["albums", "jar", "Superheaven", "", "assets/media/albums/jar.png", "6JLO3HVtVEKLHqbgs6ujdw"],
      ["albums", "Ours Is Chrome", "Superheaven", "", "assets/media/albums/ours-is-chrome.png", "2D2fnA0gaDp5ITUIvsHCmE"],
      ["albums", "\"Awaken, My Love!\"", "Childish Gambino", "", "assets/media/albums/album-no-title-2.png", []],
      ["albums", "DAMN.", "Kendrick Lamar", "", "assets/media/albums/damn.png", "4eLPsYPBmXABThSJ821sqY"],
      ["albums", "good kid, m.A.A.d city", "Kendrick Lamar", "", "assets/media/albums/good-kid-maad-city.png", "6PBZN8cbwkqm1ERj2BGXJ1"]
    ]
  };

  const TRACKS = {
    "0FZK97MXMm5mUQ8mtudjuK": ["The End.", "Dead!", "This Is How I Disappear", "The Sharpest Lives", "Welcome to the Black Parade", "I Don't Love You", "House of Wolves", "Cancer", "Mama", "Sleep", "Teenagers", "Disenchanted", "Famous Last Words", "Blood"],
    "18iFxjZugvKhuNNMbLjZJF": ["A Moment of Silence", "Prey", "Cry Baby", "Wiped Out!", "The Beach", "Daddy Issues", "Baby Came Home 2 / Valentines", "Greetings from Califournia", "Ferrari", "Single", "R.I.P. 2 My Youth"],
    "5OVcAB06ttNop0LKRUUKKD": ["K.", "Each Time You Fall in Love", "Sunsetz", "Apocalypse", "Flash", "Sweet", "Opera House", "Truly", "John Wayne", "Young & Dumb"],
    "2Ti79nwTsont5ZHfdxIzAm": ["Introduction (instructions)", "ALONE, PART 3", "Moonlight", "SAD!", "the remedy for a broken heart", "Floor 555", "NUMB", "infinity (888)", "going down!", "Pain = BESTFRIEND", "$$$", "love yourself (interlude)", "SMASH!", "I don’t even speak spanish lol", "changes", "Hope", "schizophrenia", "before I close my eyes"],
    "6X1x82kppWZmDzlXXK3y3q": ["Over My Dead Body", "Shot For Me", "Headlines", "Crew Love", "Take Care", "Marvins Room", "Buried Alive Interlude", "Under Ground Kings", "We'll Be Fine", "Make Me Proud", "Lord Knows", "Cameras / Good Ones Go", "Doing It Wrong", "The Real Her", "Look What You've Done", "HYFR", "Practice", "The Ride", "The Motto"],
    "1q4B7r3dzzwkarZ1B9bk9e": ["Welcome to the Party", "Wild Bitches", "Relax with Me", "Right Now", "Make a Mil", "Break from Toronto", "TBH", "Wus Good / Curious", "Over Here", "Ballin'"],
    "2RRYaYHY7fIIdvFlvgb5vq": ["american dream", "all of me", "redrum", "n.h.i.e.", "sneaky", "pop ur shit", "letter to my brudda", "dangerous", "née-nah", "see the real", "prove it", "should've wore a bonnet", "just like me", "red sky", "dark days"],
    "2MASm01cgG0a0CgioQpe6Q": ["D>E>A>T>H>M>E>T>A>L", "Stabilisers For Big Boys", "Laputa", "The Eyes of Ibad", "CUT", "Sodium Chloride", "Kicking Cars", "D>E>A>T>H>M>E>T>A>L_R>O>T", "Stabilisers For Big Boys_R>O>T", "Laputa_R>O>T", "The Eyes of Ibad_R>O>T"],
    "6JLO3HVtVEKLHqbgs6ujdw": ["Sponge", "Life In A Jar", "Outside Of Me", "Sheltered", "Crawl", "Last October", "Youngest Daughter", "Knew", "No One's Deserving", "Hole In The Ground", "In On It", "Around The Railing"],
    "2D2fnA0gaDp5ITUIvsHCmE": ["I've Been Bored", "Next to Nothing", "Room", "All the Pain", "Leach", "Downswing", "Blur", "Gushin' Blood", "Dig Into Me", "From the Chest Down", "Poor Aileen"],
    "4eLPsYPBmXABThSJ821sqY": ["BLOOD.", "DNA.", "YAH.", "ELEMENT.", "FEEL.", "LOYALTY.", "PRIDE.", "HUMBLE.", "LUST.", "LOVE.", "XXX.", "FEAR.", "GOD.", "DUCKWORTH."],
    "6PBZN8cbwkqm1ERj2BGXJ1": ["Sherane a.k.a Master Splinter’s Daughter", "Bitch, Don’t Kill My Vibe", "Backseat Freestyle", "The Art of Peer Pressure", "Money Trees", "Poetic Justice", "good kid", "m.A.A.d city", "Swimming Pools (Drank)", "Sing About Me, I'm Dying Of Thirst", "Real", "Compton", "Bitch, Don’t Kill My Vibe (Remix)"]
  };

  const YT_PLAYLISTS = {
  };

  const $ = id => document.getElementById(id);
  const items = HOBBIES[document.body.dataset.hobby];
  let filter = "all";

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }
  function picture(img, src, alt) {
    img.referrerPolicy = "no-referrer";
    img.onerror = () => { img.hidden = true; };
    img.hidden = false;
    img.src = src || PIC;
    img.alt = alt;
  }

  const sp = { player: null, ready: false, list: null, loaded: null, want: null, names: [], timer: null, skips: 0 };
  function fmt(sec) {
    if (!isFinite(sec) || sec < 0) sec = 0;
    return Math.floor(sec / 60) + ":" + String(Math.floor(sec % 60)).padStart(2, "0");
  }
  function initYT() {
    if (sp.player) return;
    sp.player = new YT.Player("spMount", {
      width: 200, height: 200,
      playerVars: { playsinline: 1, rel: 0, controls: 0 },
      events: {
        onReady: () => { sp.ready = true; if (sp.want !== null) { const i = sp.want; sp.want = null; playTrack(i); } },
        onStateChange: onState,
        onError: onYTError
      }
    });
  }
  function loadYT() {
    if (window.YT && window.YT.Player) { initYT(); return; }
    if (document.getElementById("ytApi")) return;
    window.onYouTubeIframeAPIReady = initYT;
    const s = document.createElement("script");
    s.id = "ytApi"; s.async = true;
    s.src = "https://www.youtube.com/iframe_api";
    document.body.append(s);
  }

  function onYTError(e) {
    const code = e.data;
    if ((code === 100 || code === 101 || code === 150) && sp.skips < 3) {
      sp.skips++;
      try { sp.player.nextVideo(); } catch (err) {}
      return;
    }
    const onFile = location.protocol === "file:";
    const why = onFile ? "buksan ang page sa http (hal. Live Server), hindi file:// (error " + code + ")"
      : code === 153 ? "error 153, walang referrer. i-check ang referrer-policy ng site/hosting"
      : code === 2 ? "error 2, mali o hindi gumagana ang playlist ID"
      : code === 101 || code === 150 ? "hindi pinapayagan ng YouTube i-embed ang mga video na to"
      : "error " + code;
    $("spNow").textContent = "ayaw mag-play: " + why + " \u2661";
  }
  function setBarIcon(playing) { $("spPlay").textContent = playing ? "\u23F8" : "\u25B6"; }
  function resetBar() {
    $("spBar").value = 0; $("spBar").style.setProperty("--progress", "0%");
    $("spCur").textContent = "0:00"; $("spDur").textContent = "0:00";
    setBarIcon(false);
  }
  function tick() {
    const p = sp.player;
    if (!sp.ready || !p || !p.getDuration) return;
    const cur = p.getCurrentTime(), dur = p.getDuration();
    if (!dur || !isFinite(dur)) return;
    const pct = Math.min(100, cur / dur * 100);
    $("spBar").value = pct; $("spBar").style.setProperty("--progress", pct + "%");
    $("spCur").textContent = fmt(cur); $("spDur").textContent = fmt(dur);
  }
  function markActive() {
    let i = -1;
    try { i = sp.player.getPlaylistIndex(); } catch (e) {}
    document.querySelectorAll("#dSongs .sp-row").forEach((b, n) => b.classList.toggle("on", n === i));
    $("spNow").textContent = i >= 0 && sp.names[i] ? sp.names[i] : "pick a song \u2661";
  }
  function onState(e) {
    const playing = e.data === 1;
    if (playing) sp.skips = 0;
    setBarIcon(playing);
    if (playing || e.data === 3) markActive();
    clearInterval(sp.timer);
    if (playing) { sp.timer = setInterval(tick, 500); tick(); }
  }
  function playTrack(i) {
    if (!sp.list) { $("spNow").textContent = "no link yet \u2661"; return; }
    if (!sp.ready) { sp.want = i; loadYT(); return; }
    resetBar(); sp.skips = 0;
    if (sp.loaded === sp.list) sp.player.playVideoAt(i);
    else { sp.loaded = sp.list; sp.player.loadPlaylist({ listType: "playlist", list: sp.list, index: i }); }
  }
  function stopPlayer() {
    clearInterval(sp.timer);
    if (sp.ready && sp.player) { try { sp.player.stopVideo(); } catch (e) {} }
    sp.list = null; sp.loaded = null; sp.want = null; sp.names = [];
  }
  function wireBar() {
    $("spPlay").onclick = () => {
      if (!sp.loaded) return playTrack(0);
      if (sp.player.getPlayerState() === 1) sp.player.pauseVideo(); else sp.player.playVideo();
    };
    $("spPrev").onclick = () => { if (!sp.loaded) playTrack(0); else sp.player.previousVideo(); };
    $("spNext").onclick = () => { if (!sp.loaded) playTrack(0); else sp.player.nextVideo(); };
    $("spBar").oninput = () => {
      if (!sp.loaded) return;
      const dur = sp.player.getDuration();
      if (dur) sp.player.seekTo($("spBar").value / 100 * dur, true);
    };
  }
  function showPlayer(title, id, artist, cover) {
    const list = $("dSongs");
    const old = document.getElementById("dPlayer");
    if (old) old.remove();
    stopPlayer();
    list.className = "";
    $("dBar").hidden = true;
    list.hidden = false;
    if (!TRACKS[id]) {
      list.replaceChildren(el("li", "none", "no songs added yet . ."));
      return;
    }

    sp.list = YT_PLAYLISTS[id] || null;
    sp.names = TRACKS[id];
    list.className = "sp";
    const head = el("li", "sp-head");
    head.append(el("span", "sp-n", "#"), el("span", "", "Title"));
    list.replaceChildren(head, ...TRACKS[id].map((name, i) => {
      const li = el("li"), b = el("button", "sp-row"), txt = el("span", "sp-tt");
      b.type = "button";
      txt.append(el("span", "sp-t", name), el("span", "sp-a", artist || ""));
      b.append(el("span", "sp-n", String(i + 1)), txt);
      b.onclick = () => playTrack(i);
      li.append(b);
      return li;
    }));
    $("dBar").hidden = false;
    resetBar(); markActive(); wireBar();
    if (sp.list) loadYT();
    if (sp.list && location.protocol === "file:") $("spNow").textContent = "buksan ang page sa http (hal. Live Server), hindi file:// \u2661";
  }
  function show(details) {
    $("details").hidden = !details;
    $("collection").hidden = details;
  }
  function open([category, title, text, thoughts, src, extra]) {
    picture($("dCover"), src, title);
    $("dTitle").textContent = title;
    if ($("dMeta")) $("dMeta").textContent = category;
    $("dText").textContent = text;
    if ($("dReview")) $("dReview").textContent = thoughts || "nothing written yet . .";
    if ($("dSongs")) showPlayer(title, extra, text);
    if ($("dShots")) {
      $("dShots").replaceChildren(...(extra && extra.length ? extra.map(path => {
        const link = el("a", "shot"), im = el("img");
        link.href = path; link.target = "_blank"; link.rel = "noopener";
        picture(im, path, title + " screenshot");
        link.append(im);
        return link;
      }) : [el("p", "none", "no screenshots yet . .")]));
    }
    show(true);
  }

  let lb;
  function lightbox(list, current) {
    let n = Math.max(0, list.indexOf(current));
    if (!lb) {
      lb = el("div", "lb");
      lb.hidden = true;
      lb.img = el("img", "lb-img");
      lb.img.referrerPolicy = "no-referrer";
      lb.prev = el("button", "lb-nav lb-prev");
      lb.next = el("button", "lb-nav lb-next");
      lb.count = el("div", "lb-count");
      [lb.prev, lb.next].forEach(b => { b.type = "button"; });
      lb.prev.setAttribute("aria-label", "Previous");
      lb.next.setAttribute("aria-label", "Next");
      lb.append(lb.img, lb.prev, lb.next, lb.count);
      document.body.append(lb);
      lb.onclick = e => { if (e.target === lb) close(); };
      document.addEventListener("keydown", e => {
        if (lb.hidden) return;
        if (e.key === "Escape") close();
        if (e.key === "ArrowLeft") lb.prev.click();
        if (e.key === "ArrowRight") lb.next.click();
      });
    }
    function close() { lb.hidden = true; document.body.style.overflow = ""; }
    function showShot() {
      lb.img.src = list[n][4] || PIC;
      lb.img.alt = list[n][1];
      lb.count.textContent = (n + 1) + " / " + list.length;
    }
    lb.prev.onclick = () => { n = (n - 1 + list.length) % list.length; showShot(); };
    lb.next.onclick = () => { n = (n + 1) % list.length; showShot(); };
    lb.prev.hidden = lb.next.hidden = list.length < 2;
    showShot();
    lb.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function render() {
    $("filters").hidden = new Set(items.map(i => i[0])).size < 2;
    $("filters").replaceChildren(...["all", ...items.map(i => i[0])].filter((v, n, a) => a.indexOf(v) === n).map(name => {
      const b = el("button", name === filter ? "active" : "", name);
      b.type = "button";
      b.onclick = () => { filter = name; render(); };
      return b;
    }));
    $("grid").replaceChildren(...items.filter(i => filter === "all" || i[0] === filter).map(item => {
      const card = el("button", "lace card"), frame = el("span", "frame"), img = el("img");
      card.type = "button";
      picture(img, item[4], item[1]);
      frame.append(img);
      const picturesOnly = document.body.dataset.hobby === "collecting";
      const isShot = item[0] === "screenshots";
      const noDetails = picturesOnly || isShot;
      if (isShot) card.classList.add("wide");
      if (!picturesOnly && !isShot) frame.append(el("span", "hover", item[1]));
      card.append(frame);
      if (isShot) card.onclick = () => lightbox(items.filter(i => i[0] === "screenshots"), item);
      else if (!noDetails) card.onclick = () => open(item);
      return card;
    }));
    if (!items.length) {
      const empty = el("p", "", "nothing here yet . .");
      empty.style.cssText = "grid-column: 1 / -1; text-align: center; margin: 48px 0; opacity: .7;";
      $("grid").append(empty);
    }
  }
  $("back").onclick = () => {
    const player = document.getElementById("dPlayer");
    if (player) player.remove();
    stopPlayer();
    show(false);
  };
  render();
})();
