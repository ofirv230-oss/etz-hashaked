/* כניסה לאתר תמיד מתחילה מראש העמוד:
   בלי שחזור מיקום גלילה מביקור קודם ובלי קפיצה לעוגן (#) בקישור */
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
if (location.hash) history.replaceState(null, "", location.pathname + location.search);
window.scrollTo(0, 0);

/* =========================================================
   עץ השקד – הגדרות (לשנות כאן!)
   ========================================================= */
const CONFIG = {
  // מספר וואטסאפ בפורמט בינלאומי בלי + ובלי 0 בהתחלה. לדוגמה: 972501234567
  whatsapp: "972543272855",   // שקד
  // טלפון לתצוגה ולחיוג
  phoneDisplay: "054-3272855",
  phoneDial: "+972543272855",
};

/* העמדות – כל שורה היא כרטיס באתר וגם כפתור בטופס.
   cat: "salty" מלוחים | "sweet" מתוקים | "drinks" שתייה
   media: שם הסרטון מתוך assets/video (בלי .mp4). null = עוד אין סרטון (מוצג רקע עם הלוגו)
   wide: true = כרטיס רחב (הבר)                                                     */
const STATIONS = [
  { title: "עמדת בופה חלבי", short: "בופה חלבי", cat: "salty", media: "dairy-6",
    desc: "שולחן שפע חלבי מעוצב עם מאפים טריים, גבינות, סלטים, פירות וקינוחים. מושלם לבראנץ', בריתות ואירועי בוקר – גם טעים וגם מרשים בעין.", tags: ["חלבי", "שולחן שפע"] },
  { title: "עמדת המבורגר עם תוספות", short: "המבורגר", cat: "salty", media: "burger-5",
    desc: "המבורגר עסיסי שנצלה על הפלנצ'ה מול האורחים, בלחמנייה רכה ועם קיר תוספות ורטבים שכל אחד מרכיב לפי הטעם שלו. ריח של על האש שמושך את כל האירוע לעמדה.", tags: ["מוכן מול האורחים", "בשרי"] },
  { title: "עמדת נקניקייה בלחמנייה", short: "נקניקייה", cat: "salty", media: "hotdog-5",
    desc: "הקלאסיקה שכולם אוהבים: נקניקייה חמה בלחמנייה טרייה, עם רטבים ותוספות לבחירה. מושלמת לקבלת פנים, ובעיקר לשעות הקטנות של הלילה – כשכולם רעבים שוב.", tags: ["בשרי", "מושלם לשעות הקטנות"] },
  { title: "עמדת ופל בלגי רגיל / על מקל עם תוספות", short: "ופל בלגי", cat: "sweet", media: "waffle-2",
    desc: "ופל בלגי חם ישר מהמכונה – רגיל או על מקל – עם נוטלה, רטבים ושלל תוספות. ריח מתוק שממלא את האירוע וקינוח שאי אפשר לעבור לידו בלי לעצור.", tags: ["חם מהמכונה", "רגיל / על מקל"] },
  { title: "עמדת גלידה אמריקאית עם תוספות", short: "גלידה אמריקאית", cat: "sweet", media: "gelato-7",
    desc: "גלידה אמריקאית קרמית בגביע או בכוס, עם עשרות תוספות לבחירה – רטבים, סוכריות, עוגיות ושוקולדים. כל אורח בונה לעצמו את הגביע המושלם, ילדים ומבוגרים כאחד.", tags: ["ילדים ומבוגרים", "עשרות תוספות"] },
  { title: "עמדת טוסט עם תוספות לבחירה", short: "טוסט", cat: "salty", media: "toast-6",
    desc: "טוסטים חמים ופריכים שנלחצים במקום, עם מבחר מילויים ותוספות לבחירה – כל אורח בונה את הטוסט שלו. פשוט, טעים ותמיד עם תור.", tags: ["חם ופריך", "תוספות לבחירה"] },
  { title: "עמדת צ'יפס עם תוספות", short: "צ'יפס", cat: "salty", media: "fries-1",
    desc: "צ'יפס טרי וזהוב ישר מהטיגון, מוגש חם עם מגוון רטבים ותוספות. נשנוש שאף אחד לא עומד בפניו – מתאים לכל שלב באירוע ולכל הגילאים.", tags: ["טרי מהטיגון", "רטבים ותוספות"] },
  { title: "מגשי סנדוויצים", short: "מגשי סנדוויצים", cat: "salty", media: "sandwich-28",
    desc: "מגשים מעוצבים ושופעים של סנדוויצים טריים במגוון לחמים ומילויים. פתרון אלגנטי ונוח לקבלת פנים, ישיבות, ימי עיון ואירועי בוקר.", tags: ["טרי", "מגשים מעוצבים"] },
  { title: "עמדת צ'ורוס נוטלה", short: "צ'ורוס נוטלה", cat: "sweet", media: "churros-1",
    desc: "צ'ורוס חמים ופריכים בציפוי סוכר וקינמון, עם הרבה נוטלה. קינוח רחוב שהפך לאהוב על כולם – מוגש טרי מול האורחים.", tags: ["חם ופריך", "נוטלה"] },
  { title: "עמדת מגנום עם תוספות", short: "מגנום", cat: "sweet", media: "magnum-1",
    desc: "בונים מגנום אישי: גלידה על מקל, טבילה בשוקולד ושלל תוספות לבחירה. עמדה חווייתית וצבעונית שכל אורח יוצא ממנה עם יצירה משלו.", tags: ["בונים לבד", "שוקולד ותוספות"] },
  { title: "עמדת קינוחים", short: "קינוחים", cat: "sweet", media: "desserts-1",
    desc: "מגוון קינוחים אישיים ומעוצבים לסיום מתוק של האירוע. מגישים יפה, טועמים מהכל – ומשאירים לאורחים טעם טוב.", tags: ["קינוחים אישיים", "מעוצב"] },
  { title: "עמדת כנאפה", short: "כנאפה", cat: "sweet", media: "kanafe-8",
    desc: "כנאפה חמה ונמסה שנחתכת ומוגשת ישר מהמגש, עם פיסטוקים וסירופ. קינוח חם ומפנק שממלא את כל האירוע בריח מתוק.", tags: ["קינוח חם", "מוגש במקום"] },
  { title: "עמדת בר שתייה קלה / חריפה", short: "בר שתייה", cat: "drinks", media: "bar-3", wide: true,
    desc: "בר מעוצב עם ברמנים מקצועיים, שתייה קלה וחריפה לפי בחירתכם – קוקטיילים, אלכוהול, לימונדות ומשקאות קלים. הבר הוא הלב של המסיבה, ואנחנו דואגים שהוא לא יפסיק לפעום.", tags: ["ברמנים מקצועיים", "קלה / חריפה", "עיצוב בר מלא"] },
  { title: "עמדת שייקים", short: "שייקים", cat: "drinks", media: "shakes-5",
    desc: "שייקים קרים ומרעננים מפירות טריים ותוספות לבחירה, מוכנים במקום מול האורחים. עמדה צבעונית ובריאה שמתאימה במיוחד לאירועי קיץ ובוקר.", tags: ["פירות טריים", "מרענן"] },
  { title: "עמדת פופקורן", short: "פופקורן", cat: "sweet", media: "popcorn-1",
    desc: "פופקורן טרי וחם בשקיות ממותגות – בצבעי האירוע או עם לוגו החברה. נשנוש קליל שכולם לוקחים ביד, ולהיט במיוחד באירועי חברה וימי כיף.", tags: ["מיתוג אישי", "אירועי חברה"] },
  { title: "עמדת סוכר על מקל", short: "סוכר על מקל", cat: "sweet", media: "cotton-1",
    desc: "צמר גפן מתוק שמסתובב מול העיניים ונאסף על מקל. להיט אצל הילדים ורגע של נוסטלגיה למבוגרים – עמדה שמביאה חיוך לכל האירוע.", tags: ["מול האורחים", "להיט אצל ילדים"] },
  { title: "עמדת בורקס טורקי", short: "בורקס טורקי", cat: "salty", media: null,
    desc: "בורקס טורקי אמיתי – בצק עלים פריך במילויים שונים, חם מהתנור ומוגש עם התוספות הקלאסיות. טעם של בית שתמיד מצליח, מבראנץ' ועד סוף הלילה.", tags: ["חם מהתנור", "מילויים לבחירה"] },
  { title: "בר מתוקים עשיר", short: "בר מתוקים", cat: "sweet", media: null,
    desc: "שולחן מתוקים שופע ומעוצב בצבעי האירוע, עם סוכריות, שוקולדים, מרשמלו וממתקים לכל הגילאים. גם קינוח וגם פינת צילום שכולם רוצים להצטלם לידה.", tags: ["בצבעי האירוע", "לכל הגילאים"] },
  { title: "עמדת פיצה", short: "פיצה", cat: "salty", media: null,
    desc: "פיצות אישיות עם בצק טרי ותוספות לבחירה, יוצאות חמות מהתנור.", tags: [] },
  { title: "עמדת פסטה טרייה", short: "פסטה", cat: "salty", media: null,
    desc: "פסטה שמוקפצת במקום ברטבים לבחירה – שמנת פטריות, רוזה או עגבניות.", tags: [] },
  { title: "עמדת שווארמה", short: "שווארמה", cat: "salty", media: null,
    desc: "שווארמה עסיסית בפיתה או בלאפה, עם סלטים ותוספות.", tags: [] },
  { title: "עמדת סושי", short: "סושי", cat: "salty", media: null,
    desc: "רולים טריים שמגולגלים מול האורחים, במגוון מילויים.", tags: [] },
  { title: "עמדת סביח", short: "סביח", cat: "salty", media: null,
    desc: "פיתה עם חציל מטוגן, ביצה, טחינה ועמבה – טעם ישראלי שכולם אוהבים.", tags: [] },
  { title: "עמדת קרפים", short: "קרפים", cat: "sweet", media: null,
    desc: "קרפ דק וחם ממולא מתוק או מלוח, לפי בחירת האורח.", tags: [] },
  { title: "עמדת מיני פנקייק", short: "מיני פנקייק", cat: "sweet", media: null,
    desc: "פנקייקים קטנים וחמים עם סירופ, שוקולד ופירות.", tags: [] },
  { title: "עמדת מלבי", short: "מלבי", cat: "sweet", media: null,
    desc: "מלבי קר בכוסות אישיות עם סירופ, קוקוס ובוטנים.", tags: [] },
  { title: "בר קפה", short: "בר קפה", cat: "drinks", media: null,
    desc: "בריסטה עם מכונת אספרסו – הפוך, אספרסו וקפה קר לאורך כל האירוע.", tags: [] },
  { title: "עמדת ברד ולימונדה", short: "ברד ולימונדה", cat: "drinks", media: null,
    desc: "ברד בטעמים ולימונדה קרה – הכי מרענן לאירועי קיץ.", tags: [] },
];

// סרטוני הגלריה – אפשר להוסיף / להוריד / לשנות סדר
/* כמה סרטונים יש לכל עמדה בתיקייה assets/video (burger-1 ... burger-13).
   בכרטיס העמדה הסרטונים מתחלפים אחד אחרי השני, מתחילים מהסרטון שב-media. */
const CLIPS = { burger: 13, hotdog: 11, toast: 7, fries: 1, sandwich: 28, dairy: 13, gelato: 8, waffle: 6,
  churros: 5, magnum: 2, desserts: 2, kanafe: 9, cotton: 3, popcorn: 6, shakes: 5, bar: 18 };
const CLIP_SECONDS = 6; // כמה שניות כל סרטון מוצג לפני שעוברים לבא

const GALLERY = [
  ["burger-11", "המבורגר עם תוספות"],
  ["bar-14", "אפרול שפריץ ולימונערק בהגשה עצמית"],
  ["sandwich-6", "סנדוויץ' עם ריבה, גבינת קממבר ועלי רוקט"],
  ["kanafe-5", "כנאפה חמה עם פיסטוקים"],
  ["gelato-6", "גלידה אמריקאית ישר מהמכונה"],
  ["churros-5", "צ'ורוס טבול בנוטלה"],
  ["hotdog-7", "נקניקייה בלחמנייה עם רטבים"],
  ["dairy-12", "שקשוקה חמה בבופה החלבי"],
  ["waffle-6", "ופל בלגי על מקל עם שוקולד"],
  ["shakes-3", "שייק פירות טרי מהבלנדר"],
  ["popcorn-5", "דוכן פופקורן ממותג"],
  ["magnum-2", "תוספות למגנום בהרכבה אישית"],
  ["toast-3", "טוסט נקניק נלחץ במקום"],
  ["bar-13", "מזיגת אפרול שפריץ"],
  ["cotton-3", "סוכר על מקל מול העיניים"],
  ["burger-2", "קיר ירקות טריים להמבורגר"],
  ["desserts-2", "מגשי קינוחים ועוגות"],
  ["bar-5", "בר טקילה עם לימונים טריים"],
  ["sandwich-25", "סנדוויץ' בלחם בייגלה עם רוקט"],
  ["fries-1", "צ'יפס טרי עם תוספות"],
];/* ========================================================= */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const waUrl = (text) => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;

  // ---- Contact links ----
  $$(".js-wa").forEach((a) => {
    a.href = waUrl(a.dataset.waText || "היי, הגעתי מהאתר ואשמח לשמוע פרטים 🙂");
    a.target = "_blank"; a.rel = "noopener";
  });
  $$(".js-tel").forEach((a) => (a.href = `tel:${CONFIG.phoneDial}`));
  $$(".js-phone-label").forEach((s) => (s.textContent = CONFIG.phoneDisplay));
  $("#year").textContent = new Date().getFullYear();

  // ---- Header ----
  const header = $(".site-header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const toggle = $(".nav-toggle");
  toggle.addEventListener("click", () => {
    const open = document.body.classList.toggle("nav-open");
    toggle.setAttribute("aria-expanded", open);
  });
  $$(".main-nav a").forEach((a) => a.addEventListener("click", () => {
    document.body.classList.remove("nav-open");
    toggle.setAttribute("aria-expanded", "false");
  }));

  // ---- Stations ----
  const grid = $("#stationsGrid"), more = $("#stationsMore");
  STATIONS.filter((s) => !s.media).forEach((s) => {
    const li = document.createElement("li");
    li.className = "reveal";
    li.dataset.cat = s.cat;
    li.innerHTML = `<h3>${s.title}</h3><p>${s.desc}</p>`;
    more.appendChild(li);
  });
  if (!more.children.length) more.closest(".stations-more").hidden = true;
  STATIONS.filter((s) => s.media).forEach((s) => {
    const card = document.createElement("article");
    card.className = `station-card reveal${s.wide ? " station-card--wide" : ""}`;
    card.dataset.cat = s.cat;
    const prefix = s.media.replace(/-\d+$/, ""), total = CLIPS[prefix] || 1;
    const clips = [s.media, ...Array.from({ length: total }, (_, k) => `${prefix}-${k + 1}`).filter((c) => c !== s.media)];
    const media = `<div class="clip-rotator" data-clips="${clips.join(",")}">
      <video class="is-on" poster="assets/img/${s.media}.jpg" muted playsinline preload="none"></video>
      <video muted playsinline preload="none"></video>
      ${clips.length > 1 ? `<span class="clip-count" aria-hidden="true"><b>1</b> / ${clips.length}</span>` : ""}</div>`;
    card.innerHTML = `<div class="station-media">${media}</div>
      <div class="station-body"><h3>${s.title}</h3><p>${s.desc}</p>
      <ul class="tags">${s.tags.map((t) => `<li>${t}</li>`).join("")}</ul></div>`;
    grid.appendChild(card);
  });
  $$(".js-station-count").forEach((el) => {
    if (el.dataset.count) el.dataset.count = STATIONS.length; else el.textContent = STATIONS.length;
  });
  $$(".station-filters button").forEach((btn) => btn.addEventListener("click", () => {
    $$(".station-filters button").forEach((b) => b.setAttribute("aria-pressed", b === btn));
    const f = btn.dataset.filter;
    $$(".station-card, .stations-more li").forEach((c) => (c.hidden = f !== "all" && c.dataset.cat !== f));
  }));
  const chips = $("#stationChips");
  STATIONS.forEach((s) => {
    const l = document.createElement("label");
    l.innerHTML = `<input type="checkbox" name="stations" value="${s.short}"><span>${s.short}</span>`;
    chips.appendChild(l);
  });
  const otherChip = document.createElement("label");
  otherChip.innerHTML = `<input type="checkbox" name="stations" value="אחר"><span>אחר</span>`;
  chips.appendChild(otherChip);
  const otherBox = document.createElement("label");
  otherBox.className = "other-station";
  otherBox.hidden = true;
  otherBox.innerHTML = `איזו עמדה תרצו?<input type="text" name="otherStation" placeholder="ספרו לנו מה בא לכם – נבנה את זה בשבילכם">`;
  chips.after(otherBox);
  $("input", otherChip).addEventListener("change", (e) => {
    otherBox.hidden = !e.target.checked;
    if (e.target.checked) $("input", otherBox).focus();
  });

  // ---- Gallery ----
  const reels = $("#reels");
  GALLERY.forEach(([id, label]) => {
    const b = document.createElement("button");
    b.className = "reel";
    b.type = "button";
    b.dataset.full = `assets/video/${id}.mp4`;
    b.setAttribute("aria-label", `צפייה בסרטון: ${label}`);
    b.innerHTML = `<video data-src="assets/video/${id}.mp4" poster="assets/img/${id}.jpg" muted loop playsinline preload="none"></video><span class="reel-label">${label}</span>`;
    reels.appendChild(b);
  });
  $$(".reels-btn").forEach((btn) => btn.addEventListener("click", () => {
    const step = reels.clientWidth * 0.8 * Number(btn.dataset.dir);
    reels.scrollBy({ left: step, behavior: "smooth" });
  }));

  // ---- Lazy videos: load + play only while visible ----
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const vidObs = new IntersectionObserver((entries) => {
    entries.forEach(({ target: v, isIntersecting }) => {
      if (isIntersecting) {
        if (!v.src && v.dataset.src) v.src = v.dataset.src;
        if (!reduce) v.play().catch(() => {});
      } else if (!v.paused) {
        v.pause();
      }
    });
  }, { rootMargin: "200px 0px", threshold: 0.15 });
  $$("video[data-src]").forEach((v) => vidObs.observe(v));

  // ---- Station cards: play the station's clips one after another (crossfade) ----
  const makeRotator = (box) => {
    const list = box.dataset.clips.split(","), vids = $$("video", box), count = $(".clip-count b", box);
    const url = (k) => `assets/video/${list[k]}.mp4`;
    let i = 0, on = 0, visible = false, ready = false, pending = false, prepped = false;
    if (list.length === 1) vids[0].loop = true;
    // preload the next clip into the hidden video so the switch is instant
    const prep = () => {
      if (list.length < 2) return;
      const v = vids[1 - on];
      v.pause();
      ready = false;
      v.oncanplay = () => { v.oncanplay = null; ready = true; if (pending) swap(); };
      v.src = url((i + 1) % list.length);
      v.load();
    };
    const swap = () => {
      pending = false;
      const incoming = vids[1 - on], outgoing = vids[on];
      incoming.currentTime = 0;
      if (visible && !reduce) incoming.play().catch(() => {});
      incoming.classList.add("is-on");
      outgoing.classList.remove("is-on");
      on = 1 - on; i = (i + 1) % list.length;
      if (count) count.textContent = i + 1;
      setTimeout(prep, 750); // after the crossfade finishes
    };
    const next = () => {
      if (list.length < 2 || pending) return;
      ready ? swap() : (pending = true);
    };
    vids.forEach((v) => {
      v.addEventListener("ended", () => v === vids[on] && next());
      v.addEventListener("timeupdate", () => v === vids[on] && v.currentTime >= CLIP_SECONDS && next());
    });
    return {
      play() {
        visible = true;
        const v = vids[on];
        if (!v.getAttribute("src")) v.src = url(i);
        if (!prepped) { prepped = true; prep(); }
        if (!reduce) v.play().catch(() => {});
      },
      pause() { visible = false; vids.forEach((v) => v.pause()); },
    };
  };
  const rotObs = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      const r = target._rot || (target._rot = makeRotator(target));
      isIntersecting ? r.play() : r.pause();
    });
  }, { rootMargin: "100px 0px", threshold: 0.2 });
  $$(".clip-rotator").forEach((b) => rotObs.observe(b));

  // hero videos: pause when out of view
  const heroObs = new IntersectionObserver((entries) => {
    entries.forEach(({ target: v, isIntersecting }) => (isIntersecting && !reduce ? v.play().catch(() => {}) : v.pause()));
  });
  $$(".hero-vid").forEach((v) => {
    if (reduce) v.removeAttribute("autoplay");
    heroObs.observe(v);
  });

  // ---- Lightbox ----
  const lb = $("#lightbox"), lbv = $("#lbVideo");
  const closeLb = () => { lb.hidden = true; lbv.pause(); lbv.removeAttribute("src"); lbv.load(); document.body.style.overflow = ""; };
  reels.addEventListener("click", (e) => {
    const r = e.target.closest(".reel");
    if (!r) return;
    lbv.src = r.dataset.full;
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    lbv.play().catch(() => {});
  });
  $(".lb-close").addEventListener("click", closeLb);
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !lb.hidden) closeLb(); });

  // ---- Reveal on scroll ----
  const revObs = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); revObs.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  $$(".reveal").forEach((el, i) => {
    el.style.transitionDelay = `${(i % 3) * 90}ms`;
    revObs.observe(el);
  });

  // ---- Counters ----
  const fmt = new Intl.NumberFormat("he-IL");
  const cntObs = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target, end = Number(el.dataset.count), t0 = performance.now(), dur = 1600;
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
        el.textContent = fmt.format(Math.round(end * e));
        if (p < 1) requestAnimationFrame(tick);
      };
      reduce ? (el.textContent = fmt.format(end)) : requestAnimationFrame(tick);
      cntObs.unobserve(el);
    });
  }, { threshold: 0.5 });
  $$("[data-count]").forEach((el) => cntObs.observe(el));

  // ---- Lead form -> WhatsApp ----
  const form = $("#leadForm"), err = $(".form-error", form);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const name = (d.get("name") || "").trim(), phone = (d.get("phone") || "").trim();
    form.elements.name.classList.toggle("invalid", !name);
    const phoneOk = /^[0-9+\-\s()]{9,}$/.test(phone);
    form.elements.phone.classList.toggle("invalid", !phoneOk);
    if (!name || !phoneOk) {
      err.textContent = "נא למלא שם ומספר טלפון תקין";
      err.hidden = false;
      return;
    }
    err.hidden = true;
    const other = (d.get("otherStation") || "").trim();
    const stations = d.getAll("stations").map((s) => (s === "אחר" && other ? `אחר: ${other}` : s));
    const date = d.get("date") ? new Date(d.get("date")).toLocaleDateString("he-IL") : "";
    const lines = [
      "היי עץ השקד! 🌸 אשמח לקבל הצעת מחיר:",
      `שם: ${name}`,
      `טלפון: ${phone}`,
      date && `תאריך: ${date}`,
      d.get("type") && `סוג אירוע: ${d.get("type")}`,
      d.get("guests") && `מספר אורחים: ${d.get("guests")}`,
      d.get("location") && `מיקום: ${d.get("location")}`,
      stations.length && `עמדות: ${stations.join(", ")}`,
      d.get("notes") && `הערות: ${d.get("notes")}`,
    ].filter(Boolean);
    window.open(waUrl(lines.join("\n")), "_blank", "noopener");
  });
})();
