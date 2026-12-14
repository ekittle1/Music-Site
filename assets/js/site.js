/*
  Shared behaviour for every iteration.
  - Site.cover(song)     <picture> markup for a song's album art
  - Site.nav()           header links from SITE.nav (Photography / Clay stay hidden until true)
  - Music.play(slug)     plays a song in the page's YouTube player (#yt) without leaving the page
  - reveal-on-scroll, light/dark toggle (localStorage), mobile "Menu" toggle
*/
(function () {
  const ROOT = new URL("../../", document.currentScript.src).href;
  document.documentElement.classList.add("js");

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = (n) => String(n).padStart(2, "0");
  const songs = window.SONGS || [];
  const bySlug = Object.fromEntries(songs.map((s, i) => [s.slug, Object.assign(s, { n: i + 1 })]));

  const Site = {
    root: ROOT,
    esc, pad, songs, bySlug,
    cover(song, { sizes = "(min-width: 900px) 50vw, 100vw", eager = false } = {}) {
      const b = ROOT + "assets/covers/" + song.cover;
      const alt = `Album art for ${song.title}${song.artist ? " by " + song.artist : ""}`;
      return `<picture>
        <source type="image/webp" srcset="${b}-500.webp 500w, ${b}.webp 1000w" sizes="${sizes}">
        <img src="${b}.jpg" alt="${esc(alt)}" width="1000" height="1000" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">
      </picture>`;
    },
    byline(song) {
      return [song.artist, song.album].filter(Boolean).map(esc).join(" · ");
    },
    paragraphs(song) {
      return song.text.map((p) => `<p>${esc(p)}</p>`).join("");
    },
    nav(current) {
      const N = (window.SITE && SITE.nav) || {};
      const items = [
        ["about", "About", "index.html#about"],
        ["music", "Music", "index.html#music"],
        ["photography", "Photography", "#"],
        ["clay", "Clay", "#"],
      ];
      return items
        .map(([k, label, href]) => `<a href="${href}"${N[k] ? "" : " hidden"}${current === k ? ' aria-current="page"' : ""}>${label}</a>`)
        .join("");
    },
    ytSearch(song) {
      return "https://www.youtube.com/results?search_query=" + encodeURIComponent(`${song.artist} ${song.title}`.trim());
    },
    playBtn(song, cls = "") {
      return song.youtube
        ? `<button class="${cls}" data-play="${song.slug}" aria-pressed="false">Play</button>`
        : `<a class="${cls}" href="${Site.ytSearch(song)}" target="_blank" rel="noopener">Find on YouTube</a>`;
    },
    // Fills the common slots if a page has them: #nav, #about-text, #statement, #ftr, #np (now-playing)
    fill({ statementClass = "" } = {}) {
      const $ = (id) => document.getElementById(id);
      if ($("nav")) $("nav").innerHTML = Site.nav() + "<button data-theme-toggle>Light / Dark</button>";
      if ($("about-text")) $("about-text").textContent = SITE.about;
      if ($("statement")) $("statement").innerHTML = SITE.statement.map((l, i) => `<span data-reveal style="--i:${i}">${esc(l)}</span>`).join("");
      if ($("marquee")) {
        const names = [...new Set(songs.map((s) => s.artist).filter(Boolean))];
        $("marquee").innerHTML = [...names, ...names].map((n) => `<span>${esc(n)}</span>`).join("");
      }
      if ($("ftr")) {
        const c = SITE.contact || {};
        $("ftr").innerHTML = `
          <div class="cols">
            <div><span class="label">Based</span><span>${esc(SITE.place)}</span></div>
            <div>${c.email ? `<span class="label">Write</span><a href="mailto:${esc(c.email)}">${esc(c.email)}</a>` : ""}</div>
            <div>${c.instagram ? `<span class="label">Follow</span><a href="https://instagram.com/${esc(c.instagram)}">Instagram</a>` : ""}</div>
            <div><span>&copy;${SITE.year}</span></div>
          </div>
          <div class="word" aria-hidden="true">Evan Kittle</div>`;
      }
      if ($("np")) {
        document.addEventListener("music", ({ detail: { song, playing, error } }) => {
          if (!song) { $("np").classList.remove("on"); return; }
          $("np").classList.toggle("blocked", !!error);
          if ($("np-alt")) $("np-alt").innerHTML = error
            ? `<span>YouTube won\u2019t play this one here.</span> <a href="https://www.youtube.com/watch?v=${esc(song.youtube)}" target="_blank" rel="noopener">Listen on YouTube</a>${song.apple ? ` \u00b7 <a href="${esc(song.apple)}" target="_blank" rel="noopener">Apple Music</a>` : ""}`
            : "";
          $("np").classList.toggle("on", !!song.youtube);
          if ($("np-n")) $("np-n").textContent = `${pad(song.n)} / ${pad(songs.length)}`;
          if ($("np-title")) $("np-title").textContent = song.title;
          if ($("np-by")) $("np-by").textContent = song.artist;
          if ($("pp")) $("pp").textContent = playing ? "Pause" : "Play";
        });
      }
    },
  };

  /* ───────── Music: one persistent YouTube player per page ───────── */
  const Music = {
    current: null,
    playing: false,
    _player: null,
    _ready: null,
    _api() {
      if (this._ready) return this._ready;
      this._ready = new Promise((resolve, reject) => {
        if (window.YT && YT.Player) return resolve();
        const prev = window.onYouTubeIframeAPIReady;
        window.onYouTubeIframeAPIReady = () => { prev && prev(); resolve(); };
        const s = document.createElement("script");
        s.src = "https://www.youtube.com/iframe_api";
        s.onerror = reject;
        document.head.appendChild(s);
      });
      return this._ready;
    },
    _emit() {
      document.dispatchEvent(new CustomEvent("music", { detail: { song: this.current, playing: this.playing, error: this.error } }));
      document.querySelectorAll("[data-play]").forEach((b) => {
        const on = this.current && b.dataset.play === this.current.slug;
        b.setAttribute("aria-pressed", on && this.playing ? "true" : "false");
        b.classList.toggle("is-current", !!on);
        if (!("keepLabel" in b.dataset)) b.textContent = on && this.playing ? "Pause" : "Play";
      });
    },
    async play(slug) {
      const song = bySlug[slug];
      if (!song) return;
      if (this.current === song && this._player) return this.toggle();
      this.current = song;
      this.playing = false;
      this.error = null;
      const host = document.getElementById("yt");
      if (!song.youtube || !host) { this._emit(); return; }
      try { await this._api(); } catch (e) { this._emit(); return; }
      if (!this._player) {
        this._player = await new Promise((resolve) => {
          const p = new YT.Player(host, {
            host: "https://www.youtube-nocookie.com",
            videoId: song.youtube,
            playerVars: { autoplay: 1, playsinline: 1, rel: 0, modestbranding: 1 },
            events: {
              onReady: (e) => { e.target.playVideo(); resolve(p); },
              // 100/101/150: removed, or the owner won't allow playback on other sites
              onError: (e) => { this.playing = false; this.error = e.data; this._emit(); },
              onStateChange: (e) => {
                if (e.data === YT.PlayerState.PLAYING) this.playing = true;
                if (e.data === YT.PlayerState.PAUSED) this.playing = false;
                if (e.data === YT.PlayerState.ENDED) { this.playing = false; this.next(); return; }
                this._emit();
              },
            },
          });
        });
      } else {
        this._player.loadVideoById(song.youtube);
      }
      this._emit();
    },
    toggle() {
      if (!this._player) return this.current && this.play(this.current.slug);
      this.playing ? this._player.pauseVideo() : this._player.playVideo();
    },
    step(d) {
      const i = this.current ? songs.indexOf(this.current) : -1;
      const nxt = songs[(i + d + songs.length) % songs.length];
      this.current = null;
      this.play(nxt.slug);
    },
    next() { this.step(1); },
    // Stops the song and clears "now playing" (the page hides its player)
    stop() {
      if (this._player) this._player.stopVideo();
      this.current = null;
      this.playing = false;
      this.error = null;
      this._emit();
    },
    prev() { this.step(-1); },
  };

  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-play]");
    if (b) { e.preventDefault(); Music.play(b.dataset.play); }
    const t = e.target.closest("[data-music]");
    if (t) { e.preventDefault(); Music[t.dataset.music](); }
  });

  /* ───────── Reveal on enter ───────── */
  function observeReveals(scope = document) {
    const els = scope.querySelectorAll("[data-reveal]:not(.is-in), [data-reveal-img]:not(.is-in)");
    if (!("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("is-in")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    els.forEach((el) => io.observe(el));
  }
  Site.observeReveals = observeReveals;

  /* ───────── Theme toggle (optional per iteration) ───────── */
  const THEME_KEY = "theme:" + location.pathname.split("/").slice(-2, -1)[0];
  const saved = localStorage.getItem(THEME_KEY);
  if (saved) document.documentElement.dataset.theme = saved;
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-theme-toggle]");
    if (!t) return;
    const html = document.documentElement;
    const cur = html.dataset.theme || html.dataset.defaultTheme || "light";
    const next = cur === "dark" ? "light" : "dark";
    html.dataset.theme = next;
    localStorage.setItem(THEME_KEY, next);
  });

  /* ───────── Mobile menu ───────── */
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-menu-toggle]");
    if (!t) return;
    const open = document.body.classList.toggle("menu-open");
    t.setAttribute("aria-expanded", open);
  });

  window.Site = Site;
  window.Music = Music;
  document.addEventListener("DOMContentLoaded", () => observeReveals());
})();
