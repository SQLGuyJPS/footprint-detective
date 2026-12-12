/*
 * Snapgram profile page: renders window.FOOTPRINT (data/profile.js).
 * Plain script, no modules, no fetch: works from file:// and over HTTP.
 * Nothing here stores, sends, or collects anything. Like/follow only toggle on screen.
 */
(function () {
  "use strict";

  var data = window.FOOTPRINT;
  if (!data || !data.profile || !Array.isArray(data.posts)) {
    document.getElementById("main").insertAdjacentHTML(
      "beforeend",
      '<p class="noscript">Could not load the profile data (data/profile.js).</p>'
    );
    return;
  }

  var profile = data.profile;
  var PHOTO_DIR = "assets/photos/";
  var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var MONTHS = ["January", "February", "March", "April", "May", "June", "July",
    "August", "September", "October", "November", "December"];

  // Newest first, as in the grid. Post IDs are 1..8 in date order.
  var posts = data.posts.slice().sort(function (a, b) { return b.id - a.id; });
  var postsById = {};
  posts.forEach(function (p) { postsById[p.id] = p; });

  // Visual-only state, kept in memory for this page view.
  var liked = {};

  /* ---------- helpers ---------- */

  function $(id) { return document.getElementById(id); }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function icon(name) {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    var use = document.createElementNS(ns, "use");
    use.setAttribute("href", "#i-" + name);
    svg.appendChild(use);
    return svg;
  }

  // "2026-07-10" -> "Friday, July 10, 2026" (built by hand so it never shifts with time zones or locales).
  function longDate(iso) {
    var parts = iso.split("-");
    var d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    return DAYS[d.getDay()] + ", " + MONTHS[d.getMonth()] + " " + d.getDate() + ", " + d.getFullYear();
  }

  function formatCount(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  /*
   * Photo slots: try <slot>.jpg first, fall back to <slot>.svg.
   * The workshop lead can drop in real photos with no code changes.
   * Each slot is probed once and the result is reused for every <img>.
   */
  var photoState = {};

  function resolvePhoto(slot, callback) {
    var state = photoState[slot];
    if (state && state.url) { callback(state.url); return; }
    if (state) { state.waiting.push(callback); return; }
    state = photoState[slot] = { url: null, waiting: [callback] };
    var base = PHOTO_DIR + slot;
    var probe = new Image();
    function done(url) {
      state.url = url;
      var waiting = state.waiting;
      state.waiting = [];
      waiting.forEach(function (fn) { fn(url); });
    }
    probe.onload = function () { done(base + ".jpg"); };
    probe.onerror = function () { done(base + ".svg"); };
    probe.src = base + ".jpg";
  }

  function setPhoto(img, slot) {
    img.dataset.slot = slot;
    img.classList.remove("is-loaded");
    img.onload = function () { img.classList.add("is-loaded"); };
    img.onerror = function () { img.classList.add("is-loaded"); };
    resolvePhoto(slot, function (url) {
      if (img.dataset.slot !== slot) return; // a newer photo was requested meanwhile
      if (img.getAttribute("src") === url && img.complete) { img.classList.add("is-loaded"); return; }
      img.src = url;
    });
  }

  // Stable color per commenter, from a small teal/coral-friendly palette.
  var AVATAR_COLORS = ["#0b7f77", "#d9483b", "#3d5a80", "#7a5c2e", "#6a4c93", "#2a7a3b", "#b5486b", "#455a64"];
  function colorFor(name) {
    var h = 0;
    for (var i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
    return AVATAR_COLORS[h % AVATAR_COLORS.length];
  }

  /* ---------- notice strip height (the modal sits above it) ---------- */

  function syncNoticeHeight() {
    var h = $("notice").offsetHeight;
    document.documentElement.style.setProperty("--notice-h", h + "px");
  }

  /* ---------- profile header ---------- */

  function renderProfile() {
    var avatar = $("profile-avatar");
    avatar.alt = profile.displayName + "'s profile picture";
    setPhoto(avatar, profile.photo);

    $("profile-name").textContent = profile.displayName;
    $("profile-handle").textContent = "@" + profile.handle;
    $("profile-public").hidden = !profile.isPublic;
    $("profile-bio").textContent = profile.bio;

    var stats = [
      [formatCount(posts.length), "posts"],
      [formatCount(profile.followers), "followers"],
      [formatCount(profile.following), "following"]
    ];
    var list = $("profile-stats");
    stats.forEach(function (s) {
      var li = el("li");
      li.appendChild(el("strong", null, s[0]));
      li.appendChild(el("span", null, s[1]));
      list.appendChild(li);
    });

    var follow = $("follow-btn");
    follow.addEventListener("click", function () {
      var on = follow.getAttribute("aria-pressed") !== "true";
      follow.setAttribute("aria-pressed", String(on));
      follow.textContent = on ? "Following" : "Follow";
    });
  }

  function renderHighlights() {
    var list = $("highlights");
    (profile.highlights || []).forEach(function (h) {
      var li = el("li", "highlight");
      var ring = el("span", "highlight__ring");
      var img = el("img", "highlight__img photo");
      img.alt = "";
      img.width = 62;
      img.height = 62;
      setPhoto(img, h.photo);
      ring.appendChild(img);
      li.appendChild(ring);
      li.appendChild(el("span", "highlight__label", h.label));
      list.appendChild(li);
    });
    if (!list.children.length) list.parentNode.hidden = true;
  }

  /* ---------- grid ---------- */

  var lastTile = null;
  var openedFromPage = false;

  function renderGrid() {
    var grid = $("grid");
    posts.forEach(function (p) {
      var li = el("li");
      var a = el("a", "tile");
      a.href = "#post-" + p.id;
      a.id = "tile-" + p.id;
      a.setAttribute("aria-label", "Open post: " + p.alt);

      var img = el("img", "photo");
      img.alt = "";
      img.width = 360;
      img.height = 360;
      img.loading = "lazy";
      setPhoto(img, p.photo);
      a.appendChild(img);

      var hover = el("span", "tile__hover");
      hover.setAttribute("aria-hidden", "true");
      var likes = el("span");
      likes.appendChild(icon("heart-fill"));
      likes.appendChild(document.createTextNode(formatCount(p.likes)));
      var comments = el("span");
      comments.appendChild(icon("comment"));
      comments.appendChild(document.createTextNode(String(p.comments.length)));
      hover.appendChild(likes);
      hover.appendChild(comments);
      a.appendChild(hover);

      a.addEventListener("click", function () {
        lastTile = a;
        openedFromPage = true;
      });

      li.appendChild(a);
      grid.appendChild(li);
    });
  }

  /* ---------- post detail view ---------- */

  var modal = $("modal");
  var dialog = $("modal-dialog");
  var current = null;

  function commentItem(user, text, opts) {
    var li = el("li", "comment" + (opts && opts.caption ? " comment--caption" : ""));
    var av = el("span", "comment__avatar");
    av.setAttribute("aria-hidden", "true");
    if (opts && opts.photo) {
      var img = el("img", "photo");
      img.alt = "";
      setPhoto(img, opts.photo);
      av.appendChild(img);
    } else {
      av.textContent = user.charAt(0).toUpperCase();
      av.style.background = colorFor(user);
    }
    var body = el("p", "comment__text");
    body.appendChild(el("span", "comment__user", user));
    body.appendChild(document.createTextNode(text));
    li.appendChild(av);
    li.appendChild(body);
    return li;
  }

  function renderLike(post) {
    var btn = $("like-btn");
    var on = !!liked[post.id];
    btn.setAttribute("aria-pressed", String(on));
    btn.setAttribute("aria-label", on ? "Unlike" : "Like");
    var count = post.likes + (on ? 1 : 0);
    $("post-likes").textContent = formatCount(count) + (count === 1 ? " like" : " likes");
  }

  function fillPost(post) {
    current = post;
    var index = posts.indexOf(post);

    $("post-user").textContent = profile.handle;
    setPhoto($("post-avatar"), profile.photo);

    var loc = $("post-location");
    loc.hidden = !post.location;
    loc.querySelector("span").textContent = post.location || "";

    var tagged = $("post-tagged");
    var people = post.tagged || [];
    tagged.hidden = !people.length;
    tagged.querySelector("span").textContent = people.length ? "with " + people.join(", ") : "";

    var photo = $("post-photo");
    photo.alt = post.alt;
    setPhoto(photo, post.photo);

    renderLike(post);
    var dateEl = $("post-date");
    dateEl.dateTime = post.date;
    dateEl.textContent = longDate(post.date);

    var list = $("post-comments");
    list.textContent = "";
    list.appendChild(commentItem(profile.handle, post.caption, { caption: true, photo: profile.photo }));
    post.comments.forEach(function (c) { list.appendChild(commentItem(c.user, c.text)); });

    $("nav-prev").disabled = index <= 0;
    $("nav-next").disabled = index >= posts.length - 1;
    // If the focused arrow just became disabled, keep focus inside the dialog.
    if (document.activeElement && document.activeElement.disabled) dialog.focus();

    dialog.scrollTop = 0;
    var body = dialog.querySelector(".post__body");
    if (body) body.scrollTop = 0;
  }

  function openPost(post) {
    var wasOpen = !modal.hidden;
    fillPost(post);
    if (!wasOpen) {
      modal.hidden = false;
      document.documentElement.classList.add("modal-open");
      setBackgroundInert(true);
      dialog.focus();
    }
  }

  function hideModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    document.documentElement.classList.remove("modal-open");
    setBackgroundInert(false);
    // Return focus to the tile of the post that was last shown.
    var tile = current ? $("tile-" + current.id) : lastTile;
    if (tile) tile.focus({ preventScroll: false });
    current = null;
    openedFromPage = false;
  }

  // Hide the page behind the modal from keyboard and screen readers.
  function setBackgroundInert(on) {
    ["main", "appbar"].forEach(function (id) {
      var node = $(id);
      if (!node) return;
      node.inert = on;
      if (on) node.setAttribute("aria-hidden", "true");
      else node.removeAttribute("aria-hidden");
    });
  }

  function clearHash() {
    try {
      history.replaceState(null, "", location.pathname + location.search);
      route();
    } catch (e) {
      location.hash = "";
    }
  }

  function closePost() {
    if (openedFromPage) {
      openedFromPage = false;
      history.back(); // returns to the grid entry; hashchange closes the modal
    } else {
      clearHash();
    }
  }

  function step(delta) {
    if (!current) return;
    var next = posts[posts.indexOf(current) + delta];
    if (!next) return;
    // Replace, so Back still goes straight to the grid.
    location.replace("#post-" + next.id);
  }

  function route() {
    var m = /^#post-(\d+)$/.exec(location.hash);
    var post = m && postsById[m[1]];
    if (post) openPost(post);
    else hideModal();
  }

  // Tab cycles through the dialog's own buttons only (close, arrows, like).
  function trapFocus(e) {
    var items = Array.prototype.filter.call(
      dialog.querySelectorAll("button:not(:disabled), [href]"),
      function (n) { return n.getClientRects().length > 0; }
    );
    if (!items.length) return;
    e.preventDefault();
    var i = items.indexOf(document.activeElement);
    var next = e.shiftKey
      ? items[i <= 0 ? items.length - 1 : i - 1]
      : items[i < 0 || i >= items.length - 1 ? 0 : i + 1];
    next.focus();
  }

  function bindModal() {
    modal.addEventListener("click", function (e) {
      if (e.target.closest("[data-close]")) closePost();
    });
    $("nav-prev").addEventListener("click", function () { step(-1); });
    $("nav-next").addEventListener("click", function () { step(1); });
    $("like-btn").addEventListener("click", function () {
      if (!current) return;
      liked[current.id] = !liked[current.id];
      renderLike(current);
    });

    document.addEventListener("keydown", function (e) {
      if (modal.hidden) return;
      if (e.key === "Escape") { e.preventDefault(); closePost(); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
      else if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
      else if (e.key === "Tab") trapFocus(e);
    });

    window.addEventListener("hashchange", route);
  }

  /* ---------- start ---------- */

  syncNoticeHeight();
  window.addEventListener("resize", syncNoticeHeight);
  renderProfile();
  renderHighlights();
  renderGrid();
  bindModal();
  route();
})();
