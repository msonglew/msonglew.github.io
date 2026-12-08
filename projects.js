// To add a project, add an object to this list. Fields:
//   title, description, tags (array), category ("Sports Analytics" | "Data Visualization" | "Data Science"),
//   code (repo URL, omit for private repos), demo (live site URL, optional), private (true hides the code link).
const PROJECTS = [
  {
    title: "UCSD Softball Pitching Reports",
    description:
      "A Python pipeline that turns bullpen and game tracking data into PDF pitcher reports and spray charts for the UC San Diego softball team.",
    tags: ["Python", "pandas", "Jupyter", "PDF reports"],
    category: "Sports Analytics",
    private: true,
  },
  {
    title: "wRC & wOBA for D1 Softball",
    description:
      "Recreates the wRC and wOBA scales for Division I softball by scraping game data from stats.ncaa.org for Big West teams.",
    tags: ["Python", "BeautifulSoup", "Web scraping", "Sabermetrics"],
    category: "Sports Analytics",
    private: true,
  },
  {
    title: "UCSD Softball Conference Probabilities",
    description:
      "A web page that estimates UC San Diego softball's chances in the conference standings.",
    tags: ["JavaScript", "D3"],
    category: "Sports Analytics",
    code: "https://github.com/msonglew/ucsd-softball-prob",
  },
  {
    title: "Boston Bike Sox",
    description:
      "An interactive Mapbox map of Boston's Bluebikes traffic. You can filter by time of day and see which stations get more departures or more arrivals.",
    tags: ["JavaScript", "D3", "Mapbox"],
    category: "Data Visualization",
    code: "https://github.com/msonglew/boston-bike-sox",
    demo: "https://msonglew.github.io/boston-bike-sox/",
  },
  {
    title: "Deceptive Visualizations",
    description:
      "Two charts built from the same data that argue opposite sides of a claim about abortion access in California, with notes on each design choice.",
    tags: ["Visualization design", "Data ethics"],
    category: "Data Visualization",
    code: "https://github.com/msonglew/deceptive-vis",
    demo: "https://msonglew.github.io/deceptive-vis/",
  },
  {
    title: "DSC 106 Portfolio",
    description:
      "My portfolio site from DSC 106 (Data Visualization), with interactive D3 charts of my projects and code.",
    tags: ["JavaScript", "D3", "HTML/CSS"],
    category: "Data Visualization",
    code: "https://github.com/msonglew/portfolio-dsc106",
    demo: "https://msonglew.github.io/portfolio-dsc106/",
  },
  {
    title: "Airline Overbooking Simulation",
    description:
      "Simulates profit at each booking level using historical no-show and compensation data to find the profit-maximizing number of tickets to sell (263 seats).",
    tags: ["Python", "Simulation", "Operations"],
    category: "Data Science",
    private: true,
  },
  {
    title: "Survey Analysis (Likert)",
    description:
      "Cleans and analyzes Likert-scale survey responses, then plots how people answered each question, broken down by group.",
    tags: ["Python", "pandas", "matplotlib"],
    category: "Data Science",
    private: true,
  },
  {
    title: "Meteorite Landings Analysis",
    description:
      "Explores NASA's dataset of known meteorite landings: where and when they fell, how big they were, and whether they were seen falling or found later.",
    tags: ["Python", "Jupyter", "babypandas"],
    category: "Data Science",
    code: "https://github.com/msonglew/Meteorite-Analysis",
  },
  {
    title: "Taylor Swift Song Data Exploration",
    description:
      "Data exploration of Taylor Swift's discography: song features, albums and trends across her career.",
    tags: ["Python", "Jupyter"],
    category: "Data Science",
    code: "https://github.com/msonglew/Taylor-Swift-Song-Data-Exploration",
  },
  {
    title: "Image Processor & KNN Classifier",
    description:
      "An object-oriented image editing library written from scratch (blur, edge detection, tiling, stickers and more) with a k-nearest-neighbors image classifier.",
    tags: ["Python", "OOP", "Machine learning"],
    category: "Data Science",
    code: "https://github.com/msonglew/Image-Processor",
  },
];

function renderProjects() {
  const grid = document.getElementById("project-grid");
  const filters = document.getElementById("filters");
  const categories = ["All", ...new Set(PROJECTS.map((p) => p.category))];

  const draw = (cat) => {
    grid.innerHTML = "";
    for (const p of PROJECTS.filter((p) => cat === "All" || p.category === cat)) {
      const card = document.createElement("article");
      card.className = "card";

      const head = document.createElement("div");
      head.className = "card-head";
      const h3 = document.createElement("h3");
      h3.textContent = p.title;
      head.append(h3);
      if (p.private) {
        const badge = document.createElement("span");
        badge.className = "badge";
        badge.textContent = "Private";
        head.append(badge);
      }

      const cat_ = document.createElement("p");
      cat_.className = "category";
      cat_.textContent = p.category;

      const desc = document.createElement("p");
      desc.className = "desc";
      desc.textContent = p.description;

      const tags = document.createElement("ul");
      tags.className = "tags";
      for (const t of p.tags) {
        const li = document.createElement("li");
        li.textContent = t;
        tags.append(li);
      }

      const links = document.createElement("div");
      links.className = "links";
      if (p.demo) links.append(link("Live demo ↗", p.demo, "primary"));
      if (p.code && !p.private) links.append(link("Code", p.code));

      card.append(head, cat_, desc, tags);
      if (links.children.length) card.append(links);
      grid.append(card);
    }
  };

  for (const cat of categories) {
    const b = document.createElement("button");
    b.textContent = cat;
    b.setAttribute("aria-pressed", cat === "All");
    b.addEventListener("click", () => {
      filters.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
      draw(cat);
    });
    filters.append(b);
  }
  draw("All");
}

function link(text, href, cls) {
  const a = document.createElement("a");
  a.textContent = text;
  a.href = href;
  a.target = "_blank";
  a.rel = "noopener";
  if (cls) a.className = cls;
  return a;
}

document.getElementById("year").textContent = new Date().getFullYear();
renderProjects();
