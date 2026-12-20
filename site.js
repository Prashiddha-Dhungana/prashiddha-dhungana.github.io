(function () {
  const NEWS_LIMIT = 10;
  const ONLINE = location.hostname.endsWith("github.io");
  const $ = id => document.getElementById(id);
  const make = (tag, cls, text) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text) el.textContent = text;
    return el;
  };
  const makeLink = (href, text) => {
    const a = make("a", "", text);
    a.href = href;
    return a;
  };
  const niceDate = d => {
    const m = /^(\d{4})-(\d{2})/.exec(d || "");
    if (!m) return d || "Month and year";
    return new Date(+m[1], +m[2] - 1, 1).toLocaleDateString("en-GB", { month: "long", year: "numeric" });
  };
  const newestFirst = list => list.slice().sort((a, b) => (b.date || "").localeCompare(a.date || ""));

  document.title = SITE.name;
  document.querySelector('meta[name="description"]').content = SITE.intro;
  $("name").textContent = SITE.name;
  $("intro").textContent = SITE.intro;

  function openPhoto(photo) {
    $("viewer-img").src = photo.file;
    $("viewer-img").alt = photo.caption || "";
    $("viewer-caption").textContent = photo.caption || "";
    $("viewer").showModal();
  }
  $("viewer-close").addEventListener("click", () => $("viewer").close());
  $("viewer").addEventListener("click", e => { if (e.target === $("viewer")) $("viewer").close(); });

  function showEntries(key) {
    if (SITE[key + "Intro"]) $(key + "-list").append(make("p", "lead", SITE[key + "Intro"]));
    SITE[key].forEach((item, i) => { item.id = key + "-" + (i + 1); });
    newestFirst(SITE[key]).forEach(item => {
      const entry = make("article", "entry");
      entry.id = item.id;
      entry.append(make("h3", "", item.title));
      entry.append(make("p", "when", [item.place, item.when || niceDate(item.date)].filter(Boolean).join(", ")));
      if (item.text) entry.append(make("p", "text", item.text));
      if (item.link) {
        const p = make("p", "link");
        p.append(makeLink(item.link, "Read more about " + item.title));
        entry.append(p);
      }
      const photos = (item.photos || []).filter(photo => photo.file || !ONLINE);
      if (photos.length) {
        const row = make("div", "photos");
        photos.forEach(photo => {
          if (!photo.file) { row.append(make("div", "space", photo.caption)); return; }
          const button = make("button");
          button.type = "button";
          const img = make("img");
          img.src = photo.file;
          img.alt = photo.caption || "";
          img.loading = "lazy";
          button.append(img);
          button.addEventListener("click", () => openPhoto(photo));
          row.append(button);
        });
        entry.append(row);
      }
      $(key + "-list").append(entry);
    });
  }
  showEntries("conferences");
  showEntries("work");

  const news = newestFirst([
    ...SITE.otherNews,
    ...SITE.conferences.map(c => ({ date: c.date, title: c.title, link: "#" + c.id })),
    ...SITE.work.map(w => ({ date: w.date, title: w.title, link: "#" + w.id }))
  ].filter(item => item.date)).slice(0, NEWS_LIMIT);
  news.forEach(item => {
    const li = make("li");
    li.append(make("span", "", niceDate(item.date)));
    const headline = make("span", "headline");
    headline.append(item.link ? makeLink(item.link, item.title) : item.title);
    li.append(headline);
    $("news-list").append(li);
  });

  [
    [SITE.email, SITE.email.includes("@") ? "mailto:" + SITE.email : "", SITE.email],
    [SITE.linkedin, SITE.linkedin, "LinkedIn"],
    [SITE.github, SITE.github, "GitHub"],
    [SITE.cv, SITE.cv, "Download my CV (PDF)"]
  ].forEach(([value, href, label]) => {
    if (!value) return;
    const li = make("li");
    li.append(href ? makeLink(href, label) : label);
    $("contact-list").append(li);
  });
})();
