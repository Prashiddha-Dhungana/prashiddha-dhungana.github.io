(function () {
  const page = document.body.dataset.page;
  const PAGES = [
    ["home", "index.html", "Home"],
    ["experience", "experience.html", "Experience"],
    ["projects", "projects.html", "Projects"],
    ["conferences", "conferences.html", "Conferences"],
    ["leadership", "leadership.html", "Leadership"],
    ["education", "education.html", "Education and skills"]
  ];

  const make = (tag, cls, ...inside) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    el.append(...inside.flat().filter(Boolean));
    return el;
  };
  const link = (href, text, cls) => {
    const a = make("a", cls, text);
    a.href = href;
    return a;
  };
  const button = (text, label, action) => {
    const b = make("button", "", text);
    b.type = "button";
    if (label) b.setAttribute("aria-label", label);
    b.addEventListener("click", action);
    return b;
  };
  /* Turns [words](address) inside a sentence into a link. */
  const withLinks = text => text.split(/(\[[^\]]+\]\([^)]+\))/).map(part => {
    const m = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    return m ? link(m[2], m[1]) : part;
  });

  /* Photos */
  const viewer = make("dialog", "");
  const openPhoto = photo => {
    const img = make("img");
    img.src = photo.file;
    img.alt = photo.caption || "";
    viewer.replaceChildren(img, make("p", "", photo.caption), button("Close", "", () => viewer.close()));
    viewer.showModal();
  };
  viewer.addEventListener("click", e => { if (e.target === viewer) viewer.close(); });
  const photoButton = photo => {
    const img = make("img");
    img.src = photo.file;
    img.alt = photo.caption || "";
    img.loading = "lazy";
    const b = button(img, "", () => openPhoto(photo));
    img.addEventListener("error", () => {
      const holder = b.closest(".strip, .photos, .entry-photos");
      (b.closest("figure") || b).remove();
      if (!holder || holder.children.length) return;
      if (holder.classList.contains("strip") && holder.closest("section.wide")) holder.closest("section.wide").remove();
      else { holder.closest(".has-photos")?.classList.remove("has-photos"); holder.remove(); }
    });
    return b;
  };
  /* Puts entries in date order, latest first. Reads dates such as
     "17 December 2026", "24 to 25 April 2026", "October 2026" or "2019 to 2023". */
  const MONTHS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];
  const dateValue = text => {
    const words = String(text || "").toLowerCase().split(/[^a-z0-9]+/);
    let year = 0, month = 0, day = 0;
    words.forEach((w, i) => {
      if (/^\d{4}$/.test(w)) year = +w;
      const m = MONTHS.indexOf(w);
      if (m >= 0) { month = m + 1; day = /^\d{1,2}$/.test(words[i - 1]) ? +words[i - 1] : 0; }
    });
    return year * 10000 + month * 100 + day;
  };
  const latestFirst = list => list.slice().sort((a, b) => dateValue(b.date) - dateValue(a.date));

  /* Everything an entry can have below its title. */
  function details(item) {
    const more = [
      item.more && make("ul", "points", item.more.map(point => make("li", "", point))),
      (item.sections || []).map(sec => [make("h3", "more-head", sec.title), make("ul", "points", sec.points.map(point => make("li", "", point)))])
    ].flat(2).filter(Boolean);
    return [
      item.text && make("p", "text", item.text),
      (item.documents || []).map(d => make("p", "link", link(d.file, d.name))),
      item.link && make("p", "link", link(item.link, item.linkText || "Read more")),
      more.length && make("details", "",
        make("summary", "", make("span", "closed", "See more"), make("span", "opened", "See less"),
          make("span", "hidden", " about " + item.title)),
        more)
    ].flat();
  }
  const entry = item => make("article", "entry",
    make("h2", "", item.title),
    make("p", "when", [item.place, item.date].filter(Boolean).join(", ")),
    details(item));

  /* An entry with its photos in a second column. */
  const entryWithPhotos = item => {
    const photos = item.photos || [];
    if (!photos.length) return entry(item);
    return make("article", "entry has-photos",
      make("div", "entry-main", make("h2", "", item.title),
        make("p", "when", [item.place, item.date].filter(Boolean).join(", ")), details(item)),
      make("div", "entry-photos", photos.map(photoButton)));
  };

  const exams = () => make("div", "exams",
    make("ul", "", SITE.examsPassed.map(e => make("li", "done", e)), SITE.examsNext.map(e => make("li", "next", e))),
    make("p", "key", make("span", "done"), "Passed ", make("span", "next"), "Through my MSc, subject to results"));

  const openAll = open => {
    document.querySelectorAll("details").forEach(d => { d.open = open; });
    const b = document.getElementById("open-all");
    if (b) b.textContent = open ? "Close all details" : "Open all details";
  };
  window.addEventListener("beforeprint", () => openAll(true));

  /* The top of every page except the home page. */
  function pageTop(title, text) {
    const b = button("Open all details", "", () => openAll(b.textContent === "Open all details"));
    b.id = "open-all";
    return make("div", "page-top", make("div", "", make("h1", "", title), make("p", "", text)), b);
  }

  function gallery() {
    const photos = latestFirst(SITE.photos || []);
    if (!photos.length) return null;
    const strip = make("div", "strip", photos.map(p => make("figure", "", photoButton(p), make("figcaption", "", p.date && make("span", "date", p.date), p.caption))));
    const move = way => strip.scrollBy({ left: way * strip.clientWidth * 0.8, behavior: "smooth" });
    return make("section", "wide", make("div", "gallery-top", make("h2", "", "Photos"),
      make("div", "arrows", button("‹", "Earlier photos", () => move(-1)), button("›", "More photos", () => move(1)))), strip);
  }

  const views = {
    home() {
      let portrait = make("div", "initials", SITE.name.split(" ").map(n => n[0]).join(""));
      if (SITE.photo) {
        portrait = make("img");
        portrait.src = SITE.photo;
        portrait.alt = SITE.name;
      }
      return [
        make("section", "hero",
          make("div", "portrait", portrait, SITE.cv && link(SITE.cv, "View CV", "cv")),
          make("div", "",
            make("h1", "", SITE.name),
            make("p", "role", SITE.role),
            make("ul", "degrees", SITE.degrees.map(d => make("li", "", d))),
            make("p", "", "Email: ", link("mailto:" + SITE.email, SITE.email)),
            make("p", "intro", SITE.intro),
            make("p", "buttons", link("experience.html", "See my experience"), link(SITE.linkedin, "LinkedIn"), link(SITE.github, "GitHub")))),
        SITE.about && make("section", "about-me",
          make("div", "", make("h2", "", "About me"), SITE.about.map(p => make("p", "", p))),
          make("aside", "",
            SITE.bring && [make("h3", "", "What I bring"), make("ul", "points", SITE.bring.map(b => make("li", "", b)))],
            SITE.heading && [make("h3", "", "Where I am heading"), make("ul", "steps", SITE.heading.map(([when, what]) => make("li", "", make("strong", "", when), make("span", "", what))))])),
        make("section", "wide", make("h2", "", "IFoA exams"), exams()),
        make("section", "news", make("h2", "", "News"),
          make("ul", "", latestFirst(SITE.news).map(n => make("li", "", make("strong", "", n.date), make("p", "", withLinks(n.text)))))),
        gallery()
      ];
    },
    experience: () => [
      pageTop("Experience", "What I worked on, what I did myself, and what changed because of it."),
      make("section", "body", SITE.work.map(job => make("article", "job",
        make("div", "job-top", make("h2", "", job.place), make("p", "when", job.role), make("p", "when", job.when)),
        make("div", "",
          job.about && make("p", "about", job.about),
          job.pieces.map(piece => make("div", "piece", make("h3", "", piece.title), details(piece)))))))
    ],
    projects: () => [
      pageTop("Projects", "A selection of the models and tools I built at PrabhuMahalaxmi Life Insurance, with how I built them, what went wrong and how I fixed it. The workbooks belong to the company, so I leave out all figures, assumptions and policy data."),
      make("section", "body", (SITE.projects || []).map(entry))
    ],
    conferences: () => [
      pageTop("Conferences", "Events and training I have attended, and what I took away from them."),
      make("section", "body", latestFirst(SITE.conferences).map(entryWithPhotos))
    ],
    leadership: () => [
      pageTop("Leadership", "Leading, mentoring and speaking up for others."),
      make("section", "body", SITE.leadership.map(entry))
    ],
    education: () => [
      pageTop("Education and skills", "Degrees, professional qualifications, courses and the tools I use."),
      (() => {
        const academic = SITE.education.filter(item => item.category === "academic").map(entry);
        const skills = make("aside", "skills-card", make("h2", "", "Skills and interests"),
          make("dl", "", SITE.skills.map(([name, value]) => make("div", "", make("dt", "", name), make("dd", "", value)))));
        return make("section", "body edu",
          make("h2", "section-heading", "Academic"),
          academic.slice(0, 1), skills, academic.slice(1),
          make("h2", "section-heading", "Non-academic"),
          make("article", "entry", make("h2", "", "IFoA exams"), exams()),
          SITE.education.filter(item => item.category === "non-academic").map(entry));
      })()
    ]
  };

  const menu = make("nav", "", PAGES.map(([id, href, name]) => {
    const a = link(href, name);
    if (id === page) a.setAttribute("aria-current", "page");
    return a;
  }), link("#contact", "Contact"));
  menu.setAttribute("aria-label", "Main");

  const footer = make("footer", "", make("h2", "", SITE.contactLine), make("ul", "",
    make("li", "", link("mailto:" + SITE.email, SITE.email)),
    make("li", "", link(SITE.linkedin, "LinkedIn")),
    make("li", "", link(SITE.github, "GitHub"))));
  footer.id = "contact";

  document.body.prepend(
    make("header", "bar", link("index.html", SITE.name, "brand"), menu),
    make("main", "", views[page]().filter(Boolean)), footer, viewer);
})();
