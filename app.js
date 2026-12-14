/*
 * FM231 Selling Lab — UI. Vanilla JS, no libraries.
 * All learning content lives in content.js; all questions in questions.js.
 */
(function () {
  "use strict";

  const C = window.FM231.content;
  const Q = window.FM231.questions;
  const app = document.getElementById("app");

  /* ───────────────────────── Storage (always try/catch) ───────────────────────── */
  const STORE_KEY = "fm231-selling-lab:v1";
  const state = { reviewed: {}, best: {} };
  let storageOK = true;

  function loadStore() {
    try {
      const raw = window.localStorage.getItem(STORE_KEY);
      if (raw) {
        const data = JSON.parse(raw);
        if (data && typeof data === "object") {
          state.reviewed = data.reviewed && typeof data.reviewed === "object" ? data.reviewed : {};
          state.best = data.best && typeof data.best === "object" ? data.best : {};
        }
      }
    } catch (e) {
      storageOK = false;
    }
  }
  function saveStore() {
    try {
      window.localStorage.setItem(STORE_KEY, JSON.stringify(state));
    } catch (e) {
      storageOK = false;
      showStorageNotice();
    }
  }
  function saveBest(key, score, total) {
    const prev = state.best[key];
    const pct = total ? score / total : 0;
    if (!prev || pct > prev.score / prev.total) {
      state.best[key] = { score: score, total: total };
      saveStore();
      return true;
    }
    return false;
  }
  function bestText(key) {
    const b = state.best[key];
    return b ? "Best: " + b.score + "/" + b.total : "Not tried yet";
  }
  function showStorageNotice() {
    const el = document.getElementById("storage-notice");
    if (el && !storageOK) el.hidden = false;
  }

  /* ───────────────────────── Helpers ───────────────────────── */
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
  // Escape, then allow **bold** and *italic*.
  function fmt(s) {
    return esc(s)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.+?)\*/g, "<em>$1</em>");
  }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i];
      a[i] = a[j];
      a[j] = t;
    }
    return a;
  }
  const topicBySlug = (slug) => C.topics.find((t) => t.slug === slug);
  const topicById = (id) => C.topics.find((t) => t.id === id);
  const weekInfo = (n) => C.weeks.find((w) => w.n === n);
  const topicsOfWeek = (n) => C.topics.filter((t) => t.week === n);
  const topicLabel = (t) => "Topic " + t.id;

  const ICON = {
    check:
      '<svg class="icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    x: '<svg class="icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M5 5l10 10M15 5L5 15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
    up: '<svg class="icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M5 12l5-5 5 5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    down: '<svg class="icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M5 8l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    arrow: '<svg class="icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    back: '<svg class="icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M16 10H5M9 5l-5 5 5 5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    warn: '<svg class="icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M10 3l8 14H2z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M10 8v4M10 14.5v.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    shuffle: '<svg class="icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M3 6h3c4 0 5 8 9 8h2M3 14h3c1.6 0 2.7-1.3 3.6-2.8M14 4l3 2-3 2M14 12l3 2-3 2M11.4 8.8C12.3 7.3 13.4 6 15 6h2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    flip: '<svg class="icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M4 8a6 6 0 0 1 11-2M16 12a6 6 0 0 1-11 2M15 2v4h-4M5 18v-4h4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  // Correct / wrong / neutral marker — never color alone.
  function mark(kind, text) {
    const icon = kind === "ok" ? ICON.check : kind === "bad" ? ICON.x : "";
    return '<span class="mark mark-' + kind + '">' + icon + "<span>" + esc(text) + "</span></span>";
  }

  /* ───────────────────────── Router ───────────────────────── */
  let firstRender = true;

  function parseHash() {
    const raw = location.hash.replace(/^#\/?/, "");
    const [pathPart, queryPart] = raw.split("?");
    const path = (pathPart || "").split("/").filter(Boolean);
    const query = {};
    (queryPart || "").split("&").forEach((kv) => {
      if (!kv) return;
      const [k, v] = kv.split("=");
      query[decodeURIComponent(k)] = decodeURIComponent(v || "");
    });
    return { path: path, query: query };
  }

  function setNav(section) {
    document.querySelectorAll(".site-nav a").forEach((a) => {
      if (a.dataset.section === section) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }

  function render() {
    const r = parseHash();
    const section = r.path[0] || "home";
    let title = "Home";
    switch (section) {
      case "home":
        title = viewHome();
        break;
      case "learn":
        title = viewLearn(r.path[1]);
        break;
      case "practice":
        title = viewPractice(r.path[1], r.query);
        break;
      case "final-check":
        title = viewFinal();
        break;
      default:
        title = viewNotFound();
    }
    setNav(["home", "learn", "practice", "final-check"].includes(section) ? section : "");
    document.title = title + " · FM231 Selling Lab";
    if (!firstRender) {
      window.scrollTo(0, 0);
      const h1 = app.querySelector("h1");
      if (h1) h1.focus({ preventScroll: true });
    }
    firstRender = false;
  }

  /* ───────────────────────── Home ───────────────────────── */
  function viewHome() {
    const steps = C.sellingProcess
      .map((s) => {
        const weeks = s.weeks.length
          ? s.weeks.map((w) => '<span class="chip chip-w' + w + '">Wk ' + w + "</span>").join("")
          : "";
        return (
          '<li class="step' + (s.focus ? " is-focus" : "") + '">' +
          '<span class="step-n" aria-hidden="true">' + s.n + "</span>" +
          '<span class="step-label"><span class="visually-hidden">Step ' + s.n + ": </span>" + esc(s.label) + "</span>" +
          '<span class="step-weeks">' + weeks + (s.focus ? '<span class="visually-hidden"> (covered in this review)</span>' : "") + "</span>" +
          "</li>"
        );
      })
      .join("");

    const weekCards = C.weeks
      .map((w) => {
        const topics = topicsOfWeek(w.n);
        const done = topics.filter((t) => state.reviewed[t.slug]).length;
        const pct = Math.round((done / topics.length) * 100);
        return (
          '<article class="card week-card w' + w.n + '">' +
          '<p class="eyebrow"><span class="chip chip-w' + w.n + '">Week ' + w.n + "</span> " + esc(w.chapter) + " · " + esc(w.step) + "</p>" +
          "<h3>" + esc(w.title) + "</h3>" +
          '<p class="muted">' + topics.length + (topics.length === 1 ? " topic" : " topics") + ": " +
          topics.map((t) => esc(t.id)).join(", ") + "</p>" +
          '<div class="progress" role="progressbar" aria-label="Week ' + w.n + ' topics reviewed" aria-valuemin="0" aria-valuemax="' + topics.length + '" aria-valuenow="' + done + '">' +
          '<span style="width:' + pct + '%"></span></div>' +
          '<p class="progress-text">' + done + " of " + topics.length + " reviewed</p>" +
          '<div class="btn-row">' +
          '<a class="btn btn-secondary" href="#/learn/week-' + w.n + '">Learn</a>' +
          '<a class="btn btn-ghost" href="#/practice/flashcards?week=' + w.n + '">Practice</a>' +
          "</div></article>"
        );
      })
      .join("");

    const total = C.topics.length;
    const reviewed = C.topics.filter((t) => state.reviewed[t.slug]).length;

    app.innerHTML =
      '<section class="hero">' +
      '<p class="eyebrow">' + esc(C.course.code + " " + C.course.name + " · " + C.course.professor + " · " + C.course.term) + "</p>" +
      '<h1 tabindex="-1">Read it. Practice it. Check it.</h1>' +
      '<p class="lede">An interactive review of ' + esc(C.course.range) + " — 16 topics, from planning the sales call to meeting objections. " +
      reviewed + " of " + total + " topic pages reviewed so far.</p>" +
      '<div class="btn-row"><a class="btn btn-primary" href="#/learn">Start learning</a><a class="btn btn-ghost" href="#/practice">Go to practice</a></div>' +
      "</section>" +
      '<section class="section" aria-labelledby="process-h">' +
      '<h2 id="process-h">Where Weeks 8–12 fit in the selling process</h2>' +
      '<p class="muted">Highlighted: steps 2–7, the focus of this review. ' + esc(C.sellingProcessNote) + "</p>" +
      '<ol class="timeline">' + steps + "</ol>" +
      "</section>" +
      '<section class="section" aria-labelledby="weeks-h">' +
      '<h2 id="weeks-h">Weeks 8–12</h2>' +
      '<div class="week-grid">' + weekCards + "</div>" +
      "</section>" +
      '<section class="cta-band" aria-labelledby="cta-h">' +
      '<div><h2 id="cta-h">Ready to check yourself?</h2><p>20 questions drawn from every topic. ' + esc(bestText("final")) + ".</p></div>" +
      '<a class="btn btn-primary btn-lg" href="#/final-check">Start the Final Check ' + ICON.arrow + "</a>" +
      "</section>";
    return "Home";
  }

  /* ───────────────────────── Learn ───────────────────────── */
  function tocHTML(active) {
    return C.weeks
      .map((w) => {
        const items = topicsOfWeek(w.n)
          .map((t) => {
            const done = state.reviewed[t.slug];
            return (
              '<li><a href="#/learn/' + t.slug + '"' + (active && active.slug === t.slug ? ' aria-current="page"' : "") + ">" +
              '<span class="toc-id">' + esc(t.id) + "</span>" +
              '<span class="toc-title">' + esc(t.title) + "</span>" +
              (done ? '<span class="toc-done">' + ICON.check + '<span class="visually-hidden">reviewed</span></span>' : "") +
              "</a></li>"
            );
          })
          .join("");
        return (
          '<div class="toc-week w' + w.n + '"><p class="toc-week-title"><span class="chip chip-w' + w.n + '">Week ' + w.n + "</span> " + esc(w.title) + "</p>" +
          "<ol>" + items + "</ol></div>"
        );
      })
      .join("");
  }

  function blockHTML(b) {
    switch (b.type) {
      case "p":
        return "<p>" + fmt(b.text) + "</p>";
      case "note":
        return '<p class="note">' + fmt(b.text) + "</p>";
      case "example":
        return (
          '<div class="example"><p class="example-label">' + esc(b.title || "Example") + "</p><p>" + fmt(b.text) + "</p></div>"
        );
      case "list": {
        const tag = b.ordered ? "ol" : "ul";
        return (
          (b.title ? '<h3 class="block-title">' + fmt(b.title) + "</h3>" : "") +
          "<" + tag + ' class="' + (b.ordered ? "olist" : "ulist") + '">' +
          b.items.map((i) => "<li>" + fmt(i) + "</li>").join("") +
          "</" + tag + ">"
        );
      }
      case "table": {
        const head = "<tr>" + b.headers.map((h) => '<th scope="col">' + fmt(h) + "</th>").join("") + "</tr>";
        const body = b.rows
          .map(
            (row) =>
              "<tr>" +
              row
                .map((cell, i) => (b.rowHeaders && i === 0 ? '<th scope="row">' + fmt(cell) + "</th>" : "<td>" + fmt(cell) + "</td>"))
                .join("") +
              "</tr>"
          )
          .join("");
        return (
          '<div class="table-wrap" role="region" aria-label="' + esc(b.caption) + '" tabindex="0">' +
          "<table><caption>" + esc(b.caption) + "</caption><thead>" + head + "</thead><tbody>" + body + "</tbody></table></div>"
        );
      }
      default:
        return "";
    }
  }

  function viewLearn(param) {
    let topic = null;
    if (param && /^week-\d+$/.test(param)) {
      const n = parseInt(param.split("-")[1], 10);
      topic = topicsOfWeek(n)[0];
    } else if (param) {
      topic = topicBySlug(param);
    }
    if (!topic) topic = C.topics[0];

    const idx = C.topics.indexOf(topic);
    const prev = C.topics[idx - 1];
    const next = C.topics[idx + 1];
    const w = weekInfo(topic.week);
    const reviewed = !!state.reviewed[topic.slug];

    const confuse = topic.confuse && topic.confuse.length
      ? '<aside class="confuse" aria-labelledby="confuse-h"><h2 id="confuse-h">' + ICON.warn + " Easy to confuse</h2><ul>" +
        topic.confuse.map((c) => "<li>" + fmt(c) + "</li>").join("") + "</ul></aside>"
      : "";

    app.innerHTML =
      '<div class="learn-layout">' +
      '<nav class="toc toc-desktop" aria-label="Topics">' + tocHTML(topic) + "</nav>" +
      '<article class="topic w' + topic.week + '">' +
      '<details class="toc toc-mobile"><summary>All topics (' + C.topics.length + " pages)</summary>" +
      '<nav aria-label="Topics">' + tocHTML(topic) + "</nav></details>" +
      '<header class="topic-head">' +
      '<p class="eyebrow"><span class="chip chip-w' + topic.week + '">Week ' + topic.week + "</span> " + esc(w.chapter) + " · " + esc(topicLabel(topic)) + "</p>" +
      '<h1 tabindex="-1">' + esc(topic.title) + "</h1>" +
      "</header>" +
      '<div class="takeaway"><p class="takeaway-label">One-line takeaway</p><p class="takeaway-text">' + fmt(topic.takeaway) + "</p></div>" +
      '<div class="topic-body">' + topic.blocks.map(blockHTML).join("") + "</div>" +
      confuse +
      '<div class="topic-actions">' +
      '<button type="button" class="btn ' + (reviewed ? "btn-done" : "btn-secondary") + '" id="review-btn" aria-pressed="' + reviewed + '">' +
      (reviewed ? ICON.check + " Reviewed" : "Mark as reviewed") + "</button>" +
      '<a class="btn btn-ghost" href="' + esc(topic.practice) + '">Practice this topic ' + ICON.arrow + "</a>" +
      "</div>" +
      '<nav class="pager" aria-label="Previous and next topic">' +
      (prev ? '<a href="#/learn/' + prev.slug + '" class="pager-link">' + ICON.back + '<span><small>Previous</small>' + esc(prev.id + ". " + prev.title) + "</span></a>" : "<span></span>") +
      (next ? '<a href="#/learn/' + next.slug + '" class="pager-link pager-next"><span><small>Next</small>' + esc(next.id + ". " + next.title) + "</span>" + ICON.arrow + "</a>" : '<a href="#/final-check" class="pager-link pager-next"><span><small>Finished?</small>Take the Final Check</span>' + ICON.arrow + "</a>") +
      "</nav>" +
      "</article></div>";

    document.getElementById("review-btn").addEventListener("click", function () {
      const now = !state.reviewed[topic.slug];
      if (now) state.reviewed[topic.slug] = true;
      else delete state.reviewed[topic.slug];
      saveStore();
      this.setAttribute("aria-pressed", String(now));
      this.className = "btn " + (now ? "btn-done" : "btn-secondary");
      this.innerHTML = now ? ICON.check + " Reviewed" : "Mark as reviewed";
      // refresh check marks in the tables of contents
      app.querySelectorAll('.toc a[href="#/learn/' + topic.slug + '"]').forEach((a) => {
        const d = a.querySelector(".toc-done");
        if (now && !d) a.insertAdjacentHTML("beforeend", '<span class="toc-done">' + ICON.check + '<span class="visually-hidden">reviewed</span></span>');
        if (!now && d) d.remove();
      });
    });
    return topic.title;
  }

  /* ───────────────────────── Practice hub ───────────────────────── */
  const MODES = [
    { slug: "flashcards", name: "Flashcards", desc: "Terms on the front, definitions and lists on the back. Filter by week; keep a queue of cards to see again.", best: null },
    { slug: "order-it", name: "Order It", desc: "Put the steps that must happen in order back in order — selling process, mental steps, objection handling and more.", best: null },
    { slug: "method-matcher", name: "Method Matcher", desc: "Read a selling situation and pick the right presentation method out of four.", best: "method" },
    { slug: "approach-picker", name: "Approach Picker", desc: "Read an opening line and name the approach technique — and its category.", best: "approach" },
    { slug: "smart-fab", name: "SMART & FAB Fixer", desc: "Spot what a call objective is missing, and choose the FAB that speaks to a reseller.", best: null },
    { slug: "objection-dojo", name: "Objection Dojo", desc: "Classify the objection, name the technique, then see a six-step model answer.", best: "objection", star: true }
  ];

  function practiceHead(title, intro) {
    return (
      '<a class="back-link" href="#/practice">' + ICON.back + " All practice modes</a>" +
      '<h1 tabindex="-1">' + esc(title) + "</h1>" +
      (intro ? '<p class="lede">' + intro + "</p>" : "")
    );
  }

  function viewPractice(mode, query) {
    switch (mode) {
      case "flashcards":
        return viewFlashcards(query);
      case "order-it":
        return viewOrderIt(query);
      case "method-matcher":
        return viewMethod();
      case "approach-picker":
        return viewApproach();
      case "smart-fab":
        return viewSmartFab(query);
      case "objection-dojo":
        return viewDojo();
      case undefined:
        break;
      default:
        return viewNotFound();
    }
    app.innerHTML =
      '<h1 tabindex="-1">Practice</h1>' +
      '<p class="lede">Six ways to practice. Each one draws only on the course content in Learn.</p>' +
      '<div class="mode-grid">' +
      MODES.map(
        (m, i) =>
          '<a class="card mode-card' + (m.star ? " is-star" : "") + '" href="#/practice/' + m.slug + '">' +
          '<span class="mode-n" aria-hidden="true">' + (i + 1) + "</span>" +
          "<h2>" + esc(m.name) + (m.star ? ' <span class="badge">Core mode</span>' : "") + "</h2>" +
          "<p>" + esc(m.desc) + "</p>" +
          (m.best ? '<p class="muted small">' + esc(bestText(m.best)) + "</p>" : "") +
          '<span class="mode-go">Start ' + ICON.arrow + "</span></a>"
      ).join("") +
      "</div>";
    return "Practice";
  }

  /* ───────────────────────── Flashcards ───────────────────────── */
  function viewFlashcards(query) {
    const allCards = [];
    C.topics.forEach((t) => t.cards.forEach((c) => allCards.push({ front: c.front, back: c.back, week: t.week, topic: t })));

    const fc = {
      week: query.week && /^\d+$/.test(query.week) ? parseInt(query.week, 10) : "all",
      topic: query.topic ? topicBySlug(query.topic) : null,
      queue: [],
      flipped: false,
      got: 0,
      again: 0,
      total: 0
    };

    function build(doShuffle) {
      let cards = allCards;
      if (fc.topic) cards = cards.filter((c) => c.topic === fc.topic);
      else if (fc.week !== "all") cards = cards.filter((c) => c.week === fc.week);
      fc.queue = doShuffle ? shuffle(cards) : cards.slice();
      fc.flipped = false;
      fc.got = 0;
      fc.again = 0;
      fc.total = fc.queue.length;
    }

    app.innerHTML =
      practiceHead("Flashcards", "Flip a card, then choose <strong>Got it</strong> (remove it) or <strong>Again</strong> (send it to the back of the queue).") +
      '<div class="toolbar">' +
      '<div class="seg" role="group" aria-label="Filter by week" id="fc-weeks"></div>' +
      '<button type="button" class="btn btn-ghost" id="fc-shuffle">' + ICON.shuffle + " Shuffle</button>" +
      "</div>" +
      '<div id="fc-stage"></div>';

    const weeksEl = document.getElementById("fc-weeks");
    function drawFilters() {
      const opts = [{ v: "all", l: "All weeks" }].concat(C.weeks.map((w) => ({ v: w.n, l: "Week " + w.n })));
      weeksEl.innerHTML = opts
        .map((o) => '<button type="button" data-week="' + o.v + '" aria-pressed="' + (!fc.topic && fc.week === o.v) + '">' + esc(o.l) + "</button>")
        .join("");
    }
    weeksEl.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-week]");
      if (!b) return;
      const v = b.dataset.week;
      fc.week = v === "all" ? "all" : parseInt(v, 10);
      fc.topic = null;
      build(false);
      drawFilters();
      draw();
      weeksEl.querySelector('button[data-week="' + v + '"]').focus();
    });
    document.getElementById("fc-shuffle").addEventListener("click", () => {
      build(true);
      draw();
    });

    const stage = document.getElementById("fc-stage");
    function draw(focusSel) {
      const scope = fc.topic
        ? '<p class="scope-note">Showing ' + esc(topicLabel(fc.topic) + ": " + fc.topic.title) + ' · <a href="#/practice/flashcards">show all cards</a></p>'
        : "";
      if (!fc.queue.length) {
        stage.innerHTML =
          scope +
          '<div class="card done-card" tabindex="-1" id="fc-done">' +
          "<h2>" + ICON.check + " Deck complete</h2>" +
          "<p>You cleared all " + fc.total + " cards" + (fc.again ? " — " + fc.again + " needed another look." : " on the first try.") + "</p>" +
          '<div class="btn-row"><button type="button" class="btn btn-primary" id="fc-restart">Restart deck</button>' +
          '<a class="btn btn-ghost" href="#/practice">Other modes</a></div></div>';
        document.getElementById("fc-restart").addEventListener("click", () => {
          build(true);
          draw("#fc-card");
        });
        document.getElementById("fc-done").focus();
        return;
      }
      const card = fc.queue[0];
      stage.innerHTML =
        scope +
        '<p class="status" aria-live="polite">' + fc.queue.length + " in queue · " + fc.got + " got it · " + fc.total + " total</p>" +
        '<div class="flashcard-scene">' +
        '<button type="button" class="flashcard' + (fc.flipped ? " is-flipped" : "") + '" id="fc-card" aria-label="' +
        esc((fc.flipped ? "Answer: " + card.back : "Term: " + card.front) + ". Press to flip.") + '">' +
        '<span class="face face-front" aria-hidden="true"><span class="face-meta"><span class="chip chip-w' + card.week + '">Week ' + card.week + "</span> " + esc(topicLabel(card.topic)) + "</span>" +
        '<span class="face-text">' + esc(card.front) + '</span><span class="face-hint">' + ICON.flip + " Click or press Enter to flip</span></span>" +
        '<span class="face face-back" aria-hidden="true"><span class="face-meta">' + esc(card.front) + "</span>" +
        '<span class="face-text face-text-sm">' + esc(card.back) + "</span></span>" +
        "</button></div>" +
        '<div class="btn-row center">' +
        (fc.flipped
          ? '<button type="button" class="btn btn-ghost" id="fc-again">' + ICON.flip + " Again</button>" +
            '<button type="button" class="btn btn-primary" id="fc-got">' + ICON.check + " Got it</button>"
          : '<button type="button" class="btn btn-secondary" id="fc-flip">Show answer</button>') +
        "</div>";

      const flip = () => {
        fc.flipped = !fc.flipped;
        draw("#fc-card");
      };
      document.getElementById("fc-card").addEventListener("click", flip);
      const fb = document.getElementById("fc-flip");
      if (fb) fb.addEventListener("click", () => {
        fc.flipped = true;
        draw("#fc-got");
      });
      const got = document.getElementById("fc-got");
      if (got)
        got.addEventListener("click", () => {
          fc.queue.shift();
          fc.got++;
          fc.flipped = false;
          draw("#fc-card");
        });
      const again = document.getElementById("fc-again");
      if (again)
        again.addEventListener("click", () => {
          fc.queue.push(fc.queue.shift());
          fc.again++;
          fc.flipped = false;
          draw("#fc-card");
        });
      if (focusSel) {
        const el = stage.querySelector(focusSel);
        if (el) el.focus();
      }
    }

    build(false);
    drawFilters();
    draw();
    return "Flashcards";
  }

  /* ───────────────────────── Order It ───────────────────────── */
  function viewOrderIt(query) {
    const lists = Q.filter((q) => q.mode === "order");
    const st = { list: lists.find((l) => l.listId === query.list) || lists[0], items: [], checked: false, revealed: false };

    function reset() {
      const items = st.list.choices.map((text, i) => ({ id: i, text: text }));
      let s = shuffle(items);
      let guard = 0;
      while (s.every((it, i) => it.id === i) && guard++ < 10) s = shuffle(items);
      st.items = s;
      st.checked = false;
      st.revealed = false;
    }

    app.innerHTML =
      practiceHead("Order It", "Use the <strong>up / down</strong> buttons (keyboard: Tab to a button, then Enter) to put each list in the right order, then check.") +
      '<div class="seg seg-wrap" role="group" aria-label="Choose a list" id="ord-lists"></div>' +
      '<div id="ord-stage"></div>';

    const listsEl = document.getElementById("ord-lists");
    function drawLists() {
      listsEl.innerHTML = lists
        .map((l) => '<button type="button" data-list="' + l.listId + '" aria-pressed="' + (l === st.list) + '">' + esc(l.title) + "</button>")
        .join("");
    }
    listsEl.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-list]");
      if (!b) return;
      st.list = lists.find((l) => l.listId === b.dataset.list);
      reset();
      drawLists();
      draw();
      listsEl.querySelector('button[data-list="' + st.list.listId + '"]').focus();
    });

    const stage = document.getElementById("ord-stage");
    function draw(focus) {
      const n = st.items.length;
      const correctCount = st.items.filter((it, i) => it.id === i).length;
      const topic = topicById(st.list.topic);
      stage.innerHTML =
        '<div class="card order-card">' +
        "<h2>" + esc(st.list.title) + "</h2>" +
        '<ol class="order-list">' +
        st.items
          .map((it, i) => {
            const ok = it.id === i;
            const status = st.checked
              ? ok
                ? mark("ok", "Correct")
                : mark("bad", "Should be #" + (it.id + 1))
              : "";
            return (
              '<li class="order-item' + (st.checked ? (ok ? " is-ok" : " is-bad") : "") + '">' +
              '<span class="order-n" aria-hidden="true">' + (i + 1) + "</span>" +
              '<span class="order-text">' + esc(it.text) + "</span>" +
              '<span class="order-status">' + status + "</span>" +
              '<span class="order-ctrl">' +
              '<button type="button" class="icon-btn" data-move="up" data-id="' + it.id + '" aria-label="Move ' + esc(it.text) + ' up"' + (i === 0 || st.revealed ? " disabled" : "") + ">" + ICON.up + "</button>" +
              '<button type="button" class="icon-btn" data-move="down" data-id="' + it.id + '" aria-label="Move ' + esc(it.text) + ' down"' + (i === n - 1 || st.revealed ? " disabled" : "") + ">" + ICON.down + "</button>" +
              "</span></li>"
            );
          })
          .join("") +
        "</ol>" +
        '<div class="feedback-slot" id="ord-feedback" tabindex="-1">' +
        (st.checked
          ? '<div class="feedback ' + (correctCount === n ? "is-ok" : "is-bad") + '">' +
            (correctCount === n ? mark("ok", "Perfect order!") : mark("bad", correctCount + " of " + n + " in the right place")) +
            (correctCount === n
              ? ""
              : "<p>Move the items marked “Should be #…” and check again, or show the answer.</p>") +
            (topic ? '<p><a href="#/learn/' + topic.slug + '">Review ' + esc(topicLabel(topic) + ": " + topic.title) + "</a></p>" : "") +
            "</div>"
          : "") +
        "</div>" +
        '<div class="btn-row">' +
        '<button type="button" class="btn btn-primary" id="ord-check"' + (st.revealed ? " disabled" : "") + ">Check order</button>" +
        '<button type="button" class="btn btn-ghost" id="ord-reveal">Show answer</button>' +
        '<button type="button" class="btn btn-ghost" id="ord-shuffle">' + ICON.shuffle + " Shuffle again</button>" +
        "</div></div>";

      stage.querySelectorAll("button[data-move]").forEach((b) =>
        b.addEventListener("click", () => {
          const id = parseInt(b.dataset.id, 10);
          const i = st.items.findIndex((it) => it.id === id);
          const j = b.dataset.move === "up" ? i - 1 : i + 1;
          if (j < 0 || j >= st.items.length) return;
          const t = st.items[i];
          st.items[i] = st.items[j];
          st.items[j] = t;
          st.checked = false;
          draw({ id: id, dir: b.dataset.move });
        })
      );
      document.getElementById("ord-check").addEventListener("click", () => {
        st.checked = true;
        draw("feedback");
      });
      document.getElementById("ord-reveal").addEventListener("click", () => {
        st.items = st.list.choices.map((text, i) => ({ id: i, text: text }));
        st.checked = true;
        st.revealed = true;
        draw("feedback");
      });
      document.getElementById("ord-shuffle").addEventListener("click", () => {
        reset();
        draw();
      });

      if (focus === "feedback") document.getElementById("ord-feedback").focus();
      else if (focus && typeof focus === "object") {
        let el = stage.querySelector('button[data-move="' + focus.dir + '"][data-id="' + focus.id + '"]');
        if (!el || el.disabled) el = stage.querySelector('button[data-id="' + focus.id + '"]:not([disabled])');
        if (el) el.focus();
      }
    }

    reset();
    drawLists();
    draw();
    return "Order It";
  }

  /* ───────────────────────── Generic multiple-choice drill ───────────────────────── */
  /*
   * opts: {
   *   el, pool, bestKey, noun,
   *   promptHTML(q), choiceLabel(q, i), groups(q) -> [{label, idx:[...]}] (optional),
   *   afterHTML(q, chosen) (optional, extra feedback)
   * }
   */
  function drill(opts) {
    const d = { order: shuffle(opts.pool), i: 0, chosen: null, score: 0 };

    function draw(focus) {
      const el = opts.el;
      if (d.i >= d.order.length) {
        const isBest = saveBest(opts.bestKey, d.score, d.order.length);
        el.innerHTML =
          '<div class="card done-card" tabindex="-1" id="drill-done">' +
          "<h2>Round complete</h2>" +
          '<p class="big-score">' + d.score + " / " + d.order.length + "</p>" +
          "<p>" + (isBest ? "New best score!" : esc(bestText(opts.bestKey))) + "</p>" +
          '<div class="btn-row"><button type="button" class="btn btn-primary" id="drill-again">Play again</button>' +
          '<a class="btn btn-ghost" href="#/practice">Other modes</a></div></div>';
        document.getElementById("drill-again").addEventListener("click", () => {
          d.order = shuffle(opts.pool);
          d.i = 0;
          d.chosen = null;
          d.score = 0;
          draw("first");
        });
        document.getElementById("drill-done").focus();
        return;
      }

      const q = d.order[d.i];
      const answered = d.chosen !== null;
      const groups = opts.groups ? opts.groups(q) : [{ label: null, idx: q.choices.map((_, i) => i) }];

      const choiceBtn = (i) => {
        let cls = "choice";
        let tag = "";
        if (answered) {
          if (i === q.answer) {
            cls += " is-ok";
            tag = mark("ok", i === d.chosen ? "Your answer · Correct" : "Correct answer");
          } else if (i === d.chosen) {
            cls += " is-bad";
            tag = mark("bad", "Your answer");
          } else cls += " is-dim";
        }
        return (
          '<button type="button" class="' + cls + '" data-i="' + i + '"' + (answered ? ' aria-disabled="true"' : "") + ">" +
          '<span class="choice-text">' + opts.choiceLabel(q, i) + "</span>" + tag + "</button>"
        );
      };

      el.innerHTML =
        '<p class="status">' + esc(opts.noun) + " " + (d.i + 1) + " of " + d.order.length + " · Score " + d.score + "</p>" +
        '<div class="progress thin" aria-hidden="true"><span style="width:' + Math.round((d.i / d.order.length) * 100) + '%"></span></div>' +
        '<div class="card prompt-card">' + opts.promptHTML(q) + "</div>" +
        groups
          .map(
            (g) =>
              '<div class="choice-group">' +
              (g.label ? '<p class="choice-group-label">' + esc(g.label) + "</p>" : "") +
              '<div class="choices' + (opts.gridClass ? " " + opts.gridClass : "") + '">' + g.idx.map(choiceBtn).join("") + "</div></div>"
          )
          .join("") +
        '<div class="feedback-slot" id="drill-feedback" tabindex="-1">' +
        (answered
          ? '<div class="feedback ' + (d.chosen === q.answer ? "is-ok" : "is-bad") + '">' +
            (d.chosen === q.answer ? mark("ok", "Correct!") : mark("bad", "Not quite.")) +
            (opts.afterHTML ? opts.afterHTML(q, d.chosen) : "") +
            "<p>" + fmt(q.explanation) + "</p>" +
            "</div>" +
            '<div class="btn-row"><button type="button" class="btn btn-primary" id="drill-next">' +
            (d.i + 1 < d.order.length ? "Next " + ICON.arrow : "See results") + "</button></div>"
          : "") +
        "</div>";

      el.querySelectorAll("button.choice").forEach((b) =>
        b.addEventListener("click", () => {
          if (d.chosen !== null) return;
          d.chosen = parseInt(b.dataset.i, 10);
          if (d.chosen === q.answer) d.score++;
          draw("feedback");
        })
      );
      const next = document.getElementById("drill-next");
      if (next)
        next.addEventListener("click", () => {
          d.i++;
          d.chosen = null;
          draw("first");
        });
      if (focus === "feedback") document.getElementById("drill-feedback").focus();
      else if (focus === "first") {
        const f = el.querySelector("button.choice");
        if (f) f.focus();
      }
    }
    draw();
  }

  /* ───────────────────────── Method Matcher ───────────────────────── */
  function viewMethod() {
    app.innerHTML =
      practiceHead("Method Matcher", "Read the situation. Which of the four presentation methods fits best?") +
      '<details class="hint"><summary>Need a refresher?</summary><p>Memorized: short time, simple product. Formula: similar prospects, repeat purchase. Need-satisfaction: first call, gather information. Problem-solution: complex, several calls, analysis and proposal. <a href="#/learn/t9">Topic 9</a></p></details>' +
      '<div id="drill"></div>';
    drill({
      el: document.getElementById("drill"),
      pool: Q.filter((q) => q.mode === "method"),
      bestKey: "method",
      noun: "Situation",
      gridClass: "choices-2",
      promptHTML: (q) => '<p class="prompt-label">Situation</p><p class="prompt-text">' + fmt(q.prompt) + "</p>",
      choiceLabel: (q, i) => esc(q.choices[i])
    });
    return "Method Matcher";
  }

  /* ───────────────────────── Approach Picker ───────────────────────── */
  function viewApproach() {
    app.innerHTML =
      practiceHead("Approach Picker", "Which approach technique is this opening? The nine techniques are grouped by category.") +
      '<div id="drill"></div>';
    const names = [];
    C.approachCategories.forEach((c) => c.techniques.forEach((t) => names.push(t)));
    drill({
      el: document.getElementById("drill"),
      pool: Q.filter((q) => q.mode === "approach"),
      bestKey: "approach",
      noun: "Opening",
      gridClass: "choices-3",
      promptHTML: (q) => '<p class="prompt-label">Opening</p><p class="prompt-text">' + fmt(q.prompt) + "</p>",
      choiceLabel: (q, i) => esc(q.choices[i]),
      groups: () => {
        let k = 0;
        return C.approachCategories.map((c) => {
          const idx = c.techniques.map(() => k++);
          return { label: c.name + " openings", idx: idx };
        });
      },
      afterHTML: (q) => '<p class="answer-line"><strong>' + esc(q.choices[q.answer]) + "</strong> — a <strong>" + esc(q.category) + "</strong> opening.</p>"
    });
    return "Approach Picker";
  }

  /* ───────────────────────── SMART & FAB ───────────────────────── */
  function viewSmartFab(query) {
    const tab = query.tab === "fab" ? "fab" : "smart";
    app.innerHTML =
      practiceHead("SMART & FAB Fixer", "") +
      '<nav class="seg tabs" aria-label="SMART or FAB">' +
      '<a href="#/practice/smart-fab?tab=smart"' + (tab === "smart" ? ' aria-current="page"' : "") + ">SMART objectives</a>" +
      '<a href="#/practice/smart-fab?tab=fab"' + (tab === "fab" ? ' aria-current="page"' : "") + ">FAB for resellers</a>" +
      "</nav>" +
      '<div id="drill"></div>';

    if (tab === "fab") {
      app.querySelector(".tabs").insertAdjacentHTML(
        "afterend",
        '<p class="lede">Two FABs, one buyer. Pick the FAB that connects the benefit to <strong>the buyer’s (reseller’s) business</strong>.</p>'
      );
      const parts = ["Feature", "Advantage", "Benefit"];
      drill({
        el: document.getElementById("drill"),
        pool: Q.filter((q) => q.mode === "fab"),
        bestKey: "fab",
        noun: "Pair",
        gridClass: "choices-2 choices-tall",
        promptHTML: (q) => '<p class="prompt-label">Buyer</p><p class="prompt-text">' + esc(q.buyer) + "</p><p class=\"muted\">" + esc(q.prompt) + "</p>",
        choiceLabel: (q, i) =>
          '<span class="fab-label">FAB ' + (i === 0 ? "A" : "B") + "</span>" +
          '<span class="fab-parts">' +
          q.choices[i]
            .split(" → ")
            .map((p, k) => '<span class="fab-part"><small>' + parts[k] + "</small>" + esc(p) + "</span>")
            .join("") +
          "</span>"
      });
      return "FAB Fixer";
    }

    app.querySelector(".tabs").insertAdjacentHTML(
      "afterend",
      '<p class="lede">Select <strong>every</strong> SMART element the call objective is missing. If nothing is missing, check with nothing selected.</p>'
    );
    const pool = Q.filter((q) => q.mode === "smart");
    const s = { order: shuffle(pool), i: 0, sel: [], checked: false, score: 0 };
    const el = document.getElementById("drill");

    function draw(focus) {
      if (s.i >= s.order.length) {
        const isBest = saveBest("smart", s.score, s.order.length);
        el.innerHTML =
          '<div class="card done-card" tabindex="-1" id="drill-done"><h2>Round complete</h2>' +
          '<p class="big-score">' + s.score + " / " + s.order.length + "</p><p>" + (isBest ? "New best score!" : esc(bestText("smart"))) + "</p>" +
          '<div class="btn-row"><button type="button" class="btn btn-primary" id="smart-again">Play again</button>' +
          '<a class="btn btn-ghost" href="#/practice/smart-fab?tab=fab">Try FAB</a></div></div>';
        document.getElementById("smart-again").addEventListener("click", () => {
          s.order = shuffle(pool);
          s.i = 0;
          s.sel = [];
          s.checked = false;
          s.score = 0;
          draw("first");
        });
        document.getElementById("drill-done").focus();
        return;
      }
      const q = s.order[s.i];
      const missing = q.answer;
      const allRight = s.checked && C.smartLetters.every((_, i) => missing.includes(i) === s.sel.includes(i));

      el.innerHTML =
        '<p class="status">Objective ' + (s.i + 1) + " of " + s.order.length + " · Score " + s.score + "</p>" +
        '<div class="progress thin" aria-hidden="true"><span style="width:' + Math.round((s.i / s.order.length) * 100) + '%"></span></div>' +
        '<div class="card prompt-card"><p class="prompt-label">Call objective</p><p class="prompt-text">“' + esc(q.prompt) + "”</p></div>" +
        '<div class="smart-grid" role="group" aria-label="Missing SMART elements">' +
        C.smartLetters
          .map((L, i) => {
            const on = s.sel.includes(i);
            let res = "";
            let cls = "smart-toggle";
            if (s.checked) {
              const isMissing = missing.includes(i);
              if (isMissing && on) {
                res = mark("ok", "Missing — you caught it");
                cls += " is-ok";
              } else if (isMissing && !on) {
                res = mark("bad", "Missing — you didn’t flag it");
                cls += " is-bad";
              } else if (!isMissing && on) {
                res = mark("bad", "Not missing");
                cls += " is-bad";
              } else {
                res = mark("neutral", "Present");
              }
            }
            return (
              '<button type="button" class="' + cls + '" data-i="' + i + '" aria-pressed="' + on + '"' + (s.checked ? ' aria-disabled="true"' : "") + ">" +
              '<span class="smart-letter" aria-hidden="true">' + L.key + "</span>" +
              '<span class="smart-word">' + L.word + "</span>" +
              '<span class="smart-state">' + (on ? ICON.check + " Missing" : "Not selected") + "</span>" +
              (res ? '<span class="smart-res">' + res + "</span>" : "") +
              "</button>"
            );
          })
          .join("") +
        "</div>" +
        '<div class="feedback-slot" id="smart-feedback" tabindex="-1">' +
        (s.checked
          ? '<div class="feedback ' + (allRight ? "is-ok" : "is-bad") + '">' +
            (allRight ? mark("ok", "Correct!") : mark("bad", "Not quite.")) +
            "<p><strong>Missing:</strong> " + (missing.length ? missing.map((i) => C.smartLetters[i].word).join(", ") : "nothing — this objective is SMART") + "</p>" +
            "<p>" + fmt(q.explanation) + "</p></div>" +
            '<div class="btn-row"><button type="button" class="btn btn-primary" id="smart-next">' + (s.i + 1 < s.order.length ? "Next " + ICON.arrow : "See results") + "</button></div>"
          : '<div class="btn-row"><button type="button" class="btn btn-primary" id="smart-check">Check' + (s.sel.length ? "" : " (nothing missing)") + "</button></div>") +
        "</div>";

      el.querySelectorAll(".smart-toggle").forEach((b) =>
        b.addEventListener("click", () => {
          if (s.checked) return;
          const i = parseInt(b.dataset.i, 10);
          s.sel = s.sel.includes(i) ? s.sel.filter((x) => x !== i) : s.sel.concat(i);
          draw({ toggle: i });
        })
      );
      const check = document.getElementById("smart-check");
      if (check)
        check.addEventListener("click", () => {
          s.checked = true;
          const right = C.smartLetters.every((_, i) => missing.includes(i) === s.sel.includes(i));
          if (right) s.score++;
          draw("feedback");
        });
      const next = document.getElementById("smart-next");
      if (next)
        next.addEventListener("click", () => {
          s.i++;
          s.sel = [];
          s.checked = false;
          draw("first");
        });
      if (focus === "feedback") document.getElementById("smart-feedback").focus();
      else if (focus === "first") el.querySelector(".smart-toggle").focus();
      else if (focus && typeof focus === "object") el.querySelector('.smart-toggle[data-i="' + focus.toggle + '"]').focus();
    }
    draw();
    return "SMART Fixer";
  }

  /* ───────────────────────── Objection Dojo ───────────────────────── */
  function viewDojo() {
    const pool = Q.filter((q) => q.mode === "objection");
    const TYPE_CHOICES = ["Practical", "Psychological", "Not enough info yet"];
    const o = { order: shuffle(pool), i: 0, step: 1, typeChoice: null, techChoice: null, shown: 0, typeScore: 0, techScore: 0, techTotal: 0 };

    app.innerHTML =
      practiceHead(
        "Objection Dojo",
        "One objection, three steps: <strong>classify</strong> it, <strong>name the technique</strong> in the seller’s response, then study a <strong>six-step model answer</strong>."
      ) + '<div id="dojo"></div>';
    const el = document.getElementById("dojo");

    function stepper(cur, hasTech) {
      const steps = ["Classify", "Technique", "Model answer"];
      return (
        '<ol class="stepper" aria-label="Progress through this objection">' +
        steps
          .map((s, i) => {
            const n = i + 1;
            const skipped = n === 2 && !hasTech;
            const st = n < cur ? "done" : n === cur ? "current" : "todo";
            return (
              '<li class="stepper-' + st + (skipped ? " is-skipped" : "") + '"' + (n === cur ? ' aria-current="step"' : "") + ">" +
              '<span class="stepper-n" aria-hidden="true">' + (n < cur ? ICON.check : n) + "</span>" +
              "<span>Step " + n + ": " + s + (skipped ? " (skipped)" : "") + "</span></li>"
            );
          })
          .join("") +
        "</ol>"
      );
    }

    function draw(focus) {
      if (o.i >= o.order.length) {
        const total = o.order.length + o.techTotal;
        const score = o.typeScore + o.techScore;
        const isBest = saveBest("objection", score, total);
        el.innerHTML =
          '<div class="card done-card" tabindex="-1" id="drill-done"><h2>Dojo round complete</h2>' +
          '<p class="big-score">' + score + " / " + total + "</p>" +
          "<p>Classification: " + o.typeScore + "/" + o.order.length + " · Technique: " + o.techScore + "/" + o.techTotal + "</p>" +
          "<p>" + (isBest ? "New best score!" : esc(bestText("objection"))) + "</p>" +
          '<div class="btn-row"><button type="button" class="btn btn-primary" id="dojo-again">Train again</button>' +
          '<a class="btn btn-ghost" href="#/learn/t16c">Review Topic 16-C</a></div></div>';
        document.getElementById("dojo-again").addEventListener("click", () => {
          Object.assign(o, { order: shuffle(pool), i: 0, step: 1, typeChoice: null, techChoice: null, shown: 0, typeScore: 0, techScore: 0, techTotal: 0 });
          draw("first");
        });
        document.getElementById("drill-done").focus();
        return;
      }

      const q = o.order[o.i];
      const hasTech = q.answer !== null && q.response;
      const typeCorrect = q.type || "Not enough info yet";

      let html =
        '<p class="status">Objection ' + (o.i + 1) + " of " + o.order.length + " · Score " + (o.typeScore + o.techScore) + "</p>" +
        stepper(o.step, hasTech) +
        '<div class="card prompt-card objection-card">' +
        '<p class="prompt-label">Buyer says' + (q.context ? " · " + esc(q.context) : "") + "</p>" +
        '<blockquote class="speech speech-buyer">“' + esc(q.prompt) + "”</blockquote>" +
        (o.step >= 2 && hasTech
          ? '<p class="prompt-label">Seller responds</p><blockquote class="speech speech-seller">“' + esc(q.response) + "”</blockquote>"
          : "") +
        "</div>";

      // Step 1 — classify
      const t1Answered = o.typeChoice !== null;
      html +=
        '<section class="dojo-step" aria-labelledby="s1h"><h2 id="s1h" class="step-h">Step 1 · Practical or psychological?</h2>' +
        '<div class="choices choices-3">' +
        TYPE_CHOICES.map((c) => {
          let cls = "choice";
          let tag = "";
          if (t1Answered) {
            if (c === typeCorrect) {
              cls += " is-ok";
              tag = mark("ok", c === o.typeChoice ? "Your answer · Correct" : "Correct answer");
            } else if (c === o.typeChoice) {
              cls += " is-bad";
              tag = mark("bad", "Your answer");
            } else cls += " is-dim";
          }
          return '<button type="button" class="' + cls + '" data-type="' + esc(c) + '"' + (t1Answered ? ' aria-disabled="true"' : "") + '><span class="choice-text">' + esc(c) + "</span>" + tag + "</button>";
        }).join("") +
        "</div>" +
        '<div class="feedback-slot" id="fb1" tabindex="-1">' +
        (t1Answered
          ? '<div class="feedback ' + (o.typeChoice === typeCorrect ? "is-ok" : "is-bad") + '">' +
            (o.typeChoice === typeCorrect ? mark("ok", "Correct!") : mark("bad", "Not quite — it’s " + typeCorrect.toLowerCase() + ".")) +
            "<p>" + fmt(q.typeNote) + "</p></div>" +
            (o.step === 1
              ? '<div class="btn-row"><button type="button" class="btn btn-primary" id="to-step2">' +
                (hasTech ? "Step 2: the seller’s response " : "Skip to the model answer ") + ICON.arrow + "</button></div>"
              : "")
          : "") +
        "</div></section>";

      // Step 2 — technique
      if (o.step >= 2 && hasTech) {
        const t2Answered = o.techChoice !== null;
        html +=
          '<section class="dojo-step" aria-labelledby="s2h"><h2 id="s2h" class="step-h">Step 2 · Which technique did the seller use?</h2>' +
          '<div class="choices choices-3">' +
          q.choices
            .map((c, i) => {
              let cls = "choice";
              let tag = "";
              if (t2Answered) {
                if (i === q.answer) {
                  cls += " is-ok";
                  tag = mark("ok", i === o.techChoice ? "Your answer · Correct" : "Correct answer");
                } else if (i === o.techChoice) {
                  cls += " is-bad";
                  tag = mark("bad", "Your answer");
                } else cls += " is-dim";
              }
              return '<button type="button" class="' + cls + '" data-tech="' + i + '"' + (t2Answered ? ' aria-disabled="true"' : "") + '><span class="choice-text">' + esc(c) + "</span>" + tag + "</button>";
            })
            .join("") +
          "</div>" +
          '<div class="feedback-slot" id="fb2" tabindex="-1">' +
          (t2Answered
            ? '<div class="feedback ' + (o.techChoice === q.answer ? "is-ok" : "is-bad") + '">' +
              (o.techChoice === q.answer ? mark("ok", "Correct!") : mark("bad", "Not quite — it’s " + q.choices[q.answer] + ".")) +
              "<p>" + fmt(q.explanation) + "</p></div>" +
              (o.step === 2 ? '<div class="btn-row"><button type="button" class="btn btn-primary" id="to-step3">Step 3: model answer ' + ICON.arrow + "</button></div>" : "")
            : "") +
          "</div></section>";
      }

      // Step 3 — model answer
      if (o.step >= 3) {
        html +=
          '<section class="dojo-step" aria-labelledby="s3h"><h2 id="s3h" class="step-h">Step 3 · Six-step model answer</h2>' +
          (!hasTech ? '<p class="muted">' + fmt(q.explanation) + "</p>" : "") +
          '<ol class="model-list" id="model-list">' +
          C.objectionSteps
            .map((name, i) =>
              i < o.shown
                ? '<li class="model-item"><span class="model-step">' + (i + 1) + ". " + esc(name) + '</span><span class="model-line">' + esc(q.model[i]) + "</span></li>"
                : '<li class="model-item is-hidden"><span class="model-step">' + (i + 1) + ". " + esc(name) + '</span><span class="model-line muted">Hidden</span></li>'
            )
            .join("") +
          "</ol>" +
          '<div class="btn-row">' +
          (o.shown < 6
            ? '<button type="button" class="btn btn-secondary" id="reveal-one">Reveal step ' + (o.shown + 1) + "</button>" +
              '<button type="button" class="btn btn-ghost" id="reveal-all">Reveal all</button>'
            : "") +
          '<button type="button" class="btn btn-primary" id="next-obj">' + (o.i + 1 < o.order.length ? "Next objection " + ICON.arrow : "See results") + "</button>" +
          "</div></section>";
      }

      el.innerHTML = html;

      el.querySelectorAll("button[data-type]").forEach((b) =>
        b.addEventListener("click", () => {
          if (o.typeChoice !== null) return;
          o.typeChoice = b.dataset.type;
          if (o.typeChoice === typeCorrect) o.typeScore++;
          draw("#fb1");
        })
      );
      el.querySelectorAll("button[data-tech]").forEach((b) =>
        b.addEventListener("click", () => {
          if (o.techChoice !== null) return;
          o.techChoice = parseInt(b.dataset.tech, 10);
          o.techTotal++;
          if (o.techChoice === q.answer) o.techScore++;
          draw("#fb2");
        })
      );
      const s2 = document.getElementById("to-step2");
      if (s2)
        s2.addEventListener("click", () => {
          o.step = hasTech ? 2 : 3;
          draw(hasTech ? "#s2h" : "#s3h");
        });
      const s3 = document.getElementById("to-step3");
      if (s3)
        s3.addEventListener("click", () => {
          o.step = 3;
          draw("#s3h");
        });
      const r1 = document.getElementById("reveal-one");
      if (r1)
        r1.addEventListener("click", () => {
          o.shown++;
          draw(o.shown < 6 ? "#reveal-one" : "#next-obj");
        });
      const ra = document.getElementById("reveal-all");
      if (ra)
        ra.addEventListener("click", () => {
          o.shown = 6;
          draw("#model-list");
        });
      const nx = document.getElementById("next-obj");
      if (nx)
        nx.addEventListener("click", () => {
          o.i++;
          o.step = 1;
          o.typeChoice = null;
          o.techChoice = null;
          o.shown = 0;
          draw("first");
        });

      if (focus === "first") {
        const f = el.querySelector("button[data-type]");
        if (f) f.focus();
      } else if (focus) {
        const f = el.querySelector(focus);
        if (f) {
          if (!f.matches("button, a")) f.setAttribute("tabindex", "-1");
          f.focus();
          if (f.scrollIntoView) f.scrollIntoView({ block: "nearest", behavior: prefersReducedMotion() ? "auto" : "smooth" });
        }
      }
    }
    draw();
    return "Objection Dojo";
  }

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  /* ───────────────────────── Final Check ───────────────────────── */
  const FINAL_N = 20;

  function buildExam() {
    const quiz = Q.filter((q) => q.mode === "quiz");
    const picked = [];
    // one from every topic, then fill from topics not yet doubled
    C.topics.forEach((t) => {
      const pool = quiz.filter((q) => q.topic === t.id);
      if (pool.length) picked.push(shuffle(pool)[0]);
    });
    const extraTopics = shuffle(C.topics.map((t) => t.id));
    let k = 0;
    while (picked.length < FINAL_N && k < extraTopics.length * 3) {
      const tid = extraTopics[k % extraTopics.length];
      const pool = quiz.filter((q) => q.topic === tid && !picked.includes(q));
      if (pool.length) picked.push(shuffle(pool)[0]);
      k++;
    }
    return shuffle(picked.slice(0, FINAL_N)).map((q) => ({ q: q, order: shuffle(q.choices.map((_, i) => i)), chosen: null }));
  }

  function viewFinal() {
    const f = { phase: "intro", exam: [], i: 0 };

    function draw() {
      if (f.phase === "intro") {
        app.innerHTML =
          '<section class="final-intro card">' +
          '<p class="eyebrow">Final Check</p>' +
          '<h1 tabindex="-1">20 questions across all 16 topics</h1>' +
          "<p>A random mock check with at least one question from every topic page. You’ll see your score, accuracy by topic, and an explanation for every miss at the end.</p>" +
          '<p class="muted">' + esc(bestText("final")) + "</p>" +
          '<button type="button" class="btn btn-primary btn-lg" id="final-start">Start the Final Check ' + ICON.arrow + "</button>" +
          "</section>";
        document.getElementById("final-start").addEventListener("click", () => {
          f.exam = buildExam();
          f.i = 0;
          f.phase = "q";
          draw();
          app.querySelector("h1").focus();
        });
        return;
      }

      if (f.phase === "q") {
        const item = f.exam[f.i];
        const t = topicById(item.q.topic);
        app.innerHTML =
          '<p class="eyebrow">Final Check</p>' +
          '<h1 tabindex="-1" class="q-count">Question ' + (f.i + 1) + " of " + f.exam.length + "</h1>" +
          '<div class="progress" aria-hidden="true"><span style="width:' + Math.round((f.i / f.exam.length) * 100) + '%"></span></div>' +
          '<div class="card prompt-card">' +
          '<p class="prompt-label"><span class="chip chip-w' + t.week + '">Week ' + t.week + "</span> " + esc(topicLabel(t)) + "</p>" +
          '<p class="prompt-text" id="final-q">' + fmt(item.q.prompt) + "</p></div>" +
          '<div class="choices" role="radiogroup" aria-labelledby="final-q">' +
          item.order
            .map(
              (ci, k) =>
                '<button type="button" class="choice' + (item.chosen === ci ? " is-selected" : "") + '" role="radio" aria-checked="' + (item.chosen === ci) + '" data-ci="' + ci + '" tabindex="' +
                (item.chosen === ci || (item.chosen === null && k === 0) ? "0" : "-1") + '">' +
                '<span class="choice-key" aria-hidden="true">' + String.fromCharCode(65 + k) + "</span>" +
                '<span class="choice-text">' + fmt(item.q.choices[ci]) + "</span>" +
                (item.chosen === ci ? '<span class="mark mark-neutral">' + ICON.check + "<span>Selected</span></span>" : "") +
                "</button>"
            )
            .join("") +
          "</div>" +
          '<div class="btn-row">' +
          (f.i > 0 ? '<button type="button" class="btn btn-ghost" id="final-prev">' + ICON.back + " Previous</button>" : "") +
          '<button type="button" class="btn btn-primary" id="final-next"' + (item.chosen === null ? " disabled" : "") + ">" +
          (f.i + 1 < f.exam.length ? "Next " + ICON.arrow : "Finish and see results") + "</button>" +
          "</div>";

        const radios = Array.from(app.querySelectorAll('[role="radio"]'));
        const choose = (btn, keepFocus) => {
          item.chosen = parseInt(btn.dataset.ci, 10);
          draw();
          const again = app.querySelector('[role="radio"][data-ci="' + item.chosen + '"]');
          if (again && keepFocus !== false) again.focus();
        };
        radios.forEach((b, k) => {
          b.addEventListener("click", () => choose(b));
          b.addEventListener("keydown", (e) => {
            let nk = null;
            if (e.key === "ArrowDown" || e.key === "ArrowRight") nk = (k + 1) % radios.length;
            if (e.key === "ArrowUp" || e.key === "ArrowLeft") nk = (k - 1 + radios.length) % radios.length;
            if (nk !== null) {
              e.preventDefault();
              choose(radios[nk]);
            }
          });
        });
        const prev = document.getElementById("final-prev");
        if (prev)
          prev.addEventListener("click", () => {
            f.i--;
            draw();
            app.querySelector("h1").focus();
          });
        document.getElementById("final-next").addEventListener("click", () => {
          if (item.chosen === null) return;
          if (f.i + 1 < f.exam.length) {
            f.i++;
            draw();
            app.querySelector("h1").focus();
          } else {
            f.phase = "results";
            draw();
            window.scrollTo(0, 0);
            app.querySelector("h1").focus();
          }
        });
        return;
      }

      // results
      const total = f.exam.length;
      const score = f.exam.filter((it) => it.chosen === it.q.answer).length;
      const isBest = saveBest("final", score, total);
      const byTopic = [];
      C.topics.forEach((t) => {
        const items = f.exam.filter((it) => it.q.topic === t.id);
        if (!items.length) return;
        byTopic.push({ t: t, right: items.filter((it) => it.chosen === it.q.answer).length, n: items.length });
      });
      const weak = byTopic.filter((r) => r.right < r.n);
      const missed = f.exam.filter((it) => it.chosen !== it.q.answer);

      app.innerHTML =
        '<section class="card results-hero">' +
        '<p class="eyebrow">Final Check · Results</p>' +
        '<h1 tabindex="-1">' + score + " / " + total + " correct</h1>" +
        "<p>" + Math.round((score / total) * 100) + "% · " + (isBest ? "New best score!" : esc(bestText("final"))) + "</p>" +
        '<div class="btn-row"><button type="button" class="btn btn-primary" id="final-retake">Take a new set</button>' +
        '<a class="btn btn-ghost" href="#/learn">Back to Learn</a></div></section>' +
        (weak.length
          ? '<section class="section" aria-labelledby="weak-h"><h2 id="weak-h">Topics to review</h2><ul class="weak-list">' +
            weak.map((r) => '<li><a href="#/learn/' + r.t.slug + '">' + esc(topicLabel(r.t) + ": " + r.t.title) + " " + ICON.arrow + "</a></li>").join("") +
            "</ul></section>"
          : '<section class="section"><p class="feedback is-ok">' + mark("ok", "No weak topics this round — every topic answered correctly.") + "</p></section>") +
        '<section class="section" aria-labelledby="acc-h"><h2 id="acc-h">Accuracy by topic</h2>' +
        '<div class="table-wrap" role="region" aria-label="Accuracy by topic" tabindex="0"><table class="acc-table"><caption class="visually-hidden">Accuracy by topic</caption>' +
        '<thead><tr><th scope="col">Topic</th><th scope="col">Correct</th><th scope="col">Accuracy</th></tr></thead><tbody>' +
        byTopic
          .map((r) => {
            const pct = Math.round((r.right / r.n) * 100);
            return (
              '<tr><th scope="row"><a href="#/learn/' + r.t.slug + '">' + esc(r.t.id + ". " + r.t.title) + "</a></th>" +
              "<td>" + (r.right === r.n ? mark("ok", r.right + "/" + r.n) : mark("bad", r.right + "/" + r.n)) + "</td>" +
              '<td><span class="acc-bar"><span style="width:' + pct + '%"></span></span> ' + pct + "%</td></tr>"
            );
          })
          .join("") +
        "</tbody></table></div></section>" +
        '<section class="section" aria-labelledby="miss-h"><h2 id="miss-h">' + (missed.length ? "Questions you missed (" + missed.length + ")" : "Questions you missed") + "</h2>" +
        (missed.length
          ? missed
              .map((it) => {
                const t = topicById(it.q.topic);
                return (
                  '<article class="card miss-card">' +
                  '<p class="prompt-label"><span class="chip chip-w' + t.week + '">Week ' + t.week + "</span> " + esc(topicLabel(t)) + "</p>" +
                  '<h3 class="miss-q">' + fmt(it.q.prompt) + "</h3>" +
                  '<p class="miss-line">' + mark("bad", "Your answer:") + " " + fmt(it.q.choices[it.chosen]) + "</p>" +
                  '<p class="miss-line">' + mark("ok", "Correct answer:") + " " + fmt(it.q.choices[it.q.answer]) + "</p>" +
                  '<p class="miss-exp">' + fmt(it.q.explanation) + "</p>" +
                  '<a href="#/learn/' + t.slug + '">Review ' + esc(topicLabel(t)) + " " + ICON.arrow + "</a></article>"
                );
              })
              .join("")
          : "<p>None — great work.</p>") +
        "</section>";

      document.getElementById("final-retake").addEventListener("click", () => {
        f.exam = buildExam();
        f.i = 0;
        f.phase = "q";
        draw();
        window.scrollTo(0, 0);
        app.querySelector("h1").focus();
      });
    }
    draw();
    return "Final Check";
  }

  /* ───────────────────────── 404 ───────────────────────── */
  function viewNotFound() {
    app.innerHTML = '<h1 tabindex="-1">Page not found</h1><p><a href="#/">Go to Home</a></p>';
    return "Not found";
  }

  /* ───────────────────────── Boot ───────────────────────── */
  loadStore();
  document.getElementById("credits").innerHTML = fmt(C.credits);
  showStorageNotice();
  window.addEventListener("hashchange", render);
  render();
})();
