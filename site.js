(function () {
  const NEWS_SHOWN = 5;
  const ONLINE = location.hostname.endsWith("github.io");
  const $ = id => document.getElementById(id);
  const make = (tag, cls, ...inside) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    el.append(...inside.filter(Boolean));
    return el;
  };
  const makeLink = (href, text) => {
    const a = make("a", "", text);
    a.href = href;
    return a;
  };
  const niceDate = d => {
    const m = /^(\d{4})-(\d{2})/.exec(d || "");
    if (!m) return d || "";
    return new Date(+m[1], +m[2] - 1, 1).toLocaleDateString("en-GB", { month: "long", year: "numeric" });
  };
  const newestFirst = list => list.slice().sort((a, b) => (b.date || "").localeCompare(a.date || ""));

  document.title = SITE.name + ", " + SITE.role;
  $("brand").textContent = SITE.name;
  $("name").textContent = SITE.name;
  $("role").textContent = SITE.role;
  $("intro").textContent = SITE.intro;
  $("contact-line").textContent = SITE.contactLine;

  const links = [
    [SITE.email && "mailto:" + SITE.email, "Email me", SITE.email],
    [SITE.linkedin, "LinkedIn", "LinkedIn"],
    [SITE.github, "GitHub", "GitHub"],
    [SITE.cv, "Download CV", "Download my CV (PDF)"]
  ].filter(l => l[0]);
  links.forEach(([href, short, long]) => {
    $("buttons").append(makeLink(href, short));
    $("contact-list").append(make("li", "", makeLink(href, long)));
  });

  SITE.examsPassed.forEach(e => $("exam-list").append(make("li", "done", e)));
  SITE.examsNext.forEach(e => $("exam-list").append(make("li", "next", e)));

  function openPhoto(photo) {
    $("viewer-img").src = photo.file;
    $("viewer-img").alt = photo.caption || "";
    $("viewer-caption").textContent = photo.caption || "";
    $("viewer").showModal();
  }
  $("viewer-close").addEventListener("click", () => $("viewer").close());
  $("viewer").addEventListener("click", e => { if (e.target === $("viewer")) $("viewer").close(); });

  /* The text, link and photos that any conference or piece of work can have. */
  function details(item) {
    const parts = [];
    if (item.text) parts.push(make("p", "text", item.text));
    if (item.link) parts.push(make("p", "link", makeLink(item.link, item.linkText || "Read more")));
    const photos = (item.photos || []).filter(p => p.file || !ONLINE);
    if (photos.length) {
      parts.push(make("div", "photos", ...photos.map(photo => {
        if (!photo.file) return make("div", "space", photo.caption);
        const img = make("img");
        img.src = photo.file;
        img.alt = photo.caption || "";
        img.loading = "lazy";
        const button = make("button", "", img);
        button.type = "button";
        button.addEventListener("click", () => openPhoto(photo));
        return button;
      })));
    }
    return parts;
  }

  SITE.work.forEach(job => {
    $("work-list").append(make("article", "job",
      make("h3", "", job.place),
      make("p", "when", [job.role, job.when].filter(Boolean).join(", ")),
      job.about && make("p", "about", job.about),
      ...job.pieces.map(piece => make("div", "piece", make("h4", "", piece.title), ...details(piece)))
    ));
  });

  SITE.conferences.forEach((item, i) => { item.id = "conference-" + (i + 1); });
  newestFirst(SITE.conferences).forEach(item => {
    const entry = make("article", "entry",
      make("h3", "", item.title),
      make("p", "when", [item.place, niceDate(item.date)].filter(Boolean).join(", ")),
      ...details(item));
    entry.id = item.id;
    $("conferences-list").append(entry);
  });

  const news = newestFirst([
    ...SITE.otherNews,
    ...SITE.conferences.map(c => ({ date: c.date, title: c.title, link: "#" + c.id }))
  ].filter(n => n.date)).map(n => make("li", "",
    make("span", "", niceDate(n.date)),
    make("span", "", n.link ? makeLink(n.link, n.title) : n.title)));
  $("news-list").append(make("ul", "news", ...news.slice(0, NEWS_SHOWN)));
  if (news.length > NEWS_SHOWN) {
    $("news-list").append(make("details", "",
      make("summary", "", "Earlier news"),
      make("ul", "news", ...news.slice(NEWS_SHOWN))));
  }

  $("skills-list").append(make("dl", "", ...SITE.skills.map(([name, value]) =>
    make("div", "", make("dt", "", name), make("dd", "", value)))));
})();
