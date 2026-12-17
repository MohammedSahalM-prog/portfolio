/* =====================================================
   RETRO PORTFOLIO SCRIPT (vanilla JavaScript only)
   PART 1: YOUR DATA  (edit this part to personalise)
   PART 2: Helper functions
   PART 3: Rendering the sections from the data
   PART 4: Interactivity (menu, scroll, theme, form...)
   ===================================================== */

/* ================= PART 1: YOUR DATA ================= */

// Typing animation lines in the hero section
const TYPING_LINES = [
  "BCA 1st-Year Student",
  "Curious Problem Solver",
  "Learning Python, C & Web",
  "Building one project at a time"
];

// Skills: level is a number from 0 to 100 (be honest, you are learning!)
const DEFAULT_SKILLS = {
  "Programming Languages": [["C", 40], ["Python", 40], ["Java", 25], ["JavaScript", 30]],
  "Web Development": [["HTML", 55], ["CSS", 45], ["JavaScript", 30]],
  "CS Fundamentals": [["Data Structures & Algorithms", 20], ["Object-Oriented Programming", 25], ["Database Management Systems", 20], ["Computer Networks", 15], ["Operating Systems", 15]],
  "Tools & Platforms": [["Git & GitHub", 35], ["VS Code", 60], ["MySQL", 20], ["Linux basics", 20]]
};

// Achievement categories (key -> label)
const ACH_CATEGORIES = {
  academic: "Academic",
  programming: "Programming",
  project: "Project",
  event: "Technical Event",
  learning: "Learning",
  leadership: "Leadership & Community"
};

// SAMPLE achievements. Replace with real ones. "link" can be "" if you have none.
// "sample: true" shows the SAMPLE label. Remove that part when the item is real.
const ACHIEVEMENTS = [
  { cat: "academic", title: "Semester Result Highlight", desc: "Replace with your real semester result or subject recognition.", date: "Add date / year", link: "", sample: true },
  { cat: "academic", title: "Department Recognition", desc: "Add any academic award or recognition you receive.", date: "Add date / year", link: "", sample: true },
  { cat: "programming", title: "HackerRank Problem Solving", desc: "Write how many problems you solved and in which language.", date: "Add date / year", link: "https://www.hackerrank.com/", sample: true },
  { cat: "programming", title: "Beginner Coding Challenge", desc: "Describe a challenge or competition you completed.", date: "Add date / year", link: "", sample: true },
  { cat: "project", title: "Personal Portfolio Website", desc: "This website! Built with HTML, CSS and JavaScript.", date: "Add date / year", link: "https://github.com/MohammedSahalM-prog", sample: true },
  { cat: "project", title: "First Python Mini Project", desc: "Describe the project you built and what you learned.", date: "Add date / year", link: "", sample: true },
  { cat: "event", title: "Hackathon or Coding Event", desc: "Add the event name, your role and what you built.", date: "Add date / year", link: "", sample: true },
  { cat: "event", title: "Technical Workshop Attended", desc: "Add the workshop topic and the organiser.", date: "Add date / year", link: "", sample: true },
  { cat: "learning", title: "Online Programming Course", desc: "Add the course name and platform (for example NPTEL).", date: "Add date / year", link: "", sample: true },
  { cat: "learning", title: "Learned a New Language", desc: "Which language did you pick up and what did you build with it?", date: "Add date / year", link: "", sample: true },
  { cat: "leadership", title: "Volunteered at a College Event", desc: "Describe what you helped with and the team you worked with.", date: "Add date / year", link: "", sample: true },
  { cat: "leadership", title: "Peer-Learning Session", desc: "Add a topic you helped classmates understand.", date: "Add date / year", link: "", sample: true }
];

// Projects. github / demo: put your real links, or "" if not ready yet.
const PROJECTS = [
  { title: "Personal Portfolio Website", desc: "A retro-styled site that shows my skills and journey.", tech: ["HTML", "CSS", "JavaScript"], github: "https://github.com/MohammedSahalM-prog", demo: "" },
  { title: "Simple Calculator", desc: "Add, subtract, multiply and divide with a clean keypad.", tech: ["HTML", "CSS", "JavaScript"], github: "", demo: "" },
  { title: "Student Record Management", desc: "Add, search, update and delete student records.", tech: ["Python"], github: "", demo: "" },
  { title: "To-Do List App", desc: "Add tasks, tick them off and remove them.", tech: ["JavaScript"], github: "", demo: "" },
  { title: "Library Management System", desc: "Track books and members using a database.", tech: ["Python", "MySQL"], github: "", demo: "" },
  { title: "Number Guessing Game", desc: "Guess the secret number with hints.", tech: ["Python"], github: "", demo: "" },
  { title: "Tic-Tac-Toe Game", desc: "Two-player game in the browser.", tech: ["HTML", "CSS", "JavaScript"], github: "", demo: "" }
];

// Certificates (SAMPLES). "link" is the certificate URL or image path, or "".
const CERTIFICATES = [
  { title: "Programming Fundamentals Certificate", org: "Add issuing organisation", date: "Add date", link: "" },
  { title: "Python Certification", org: "Add issuing organisation", date: "Add date", link: "" },
  { title: "Web Development Certificate", org: "Add issuing organisation", date: "Add date", link: "" },
  { title: "Database (SQL) Certificate", org: "Add issuing organisation", date: "Add date", link: "" },
  { title: "Technical Workshop Certificate", org: "Add issuing organisation", date: "Add date", link: "" },
  { title: "Online Course Completion", org: "Add issuing organisation", date: "Add date", link: "" }
];

// Activities timeline (SAMPLES)
const ACTIVITIES = [
  { when: "Add date", title: "College Workshop", text: "Add the topic and what you learned." },
  { when: "Add date", title: "Technical Seminar", text: "Add the speaker or subject." },
  { when: "Add date", title: "Coding Bootcamp", text: "Add the bootcamp name and duration." },
  { when: "Add date", title: "Hackathon", text: "Add the team, the idea and the result." },
  { when: "Add date", title: "Department Activity / Tech Fest", text: "Add your role." },
  { when: "Add date", title: "Volunteering & Peer Learning", text: "Add how you helped others." }
];

/* ================= PART 2: HELPERS ================= */

const $ = (selector) => document.querySelector(selector);

// Draws a placeholder picture as an SVG so we do not need image files.
function placeholder(label, w, h) {
  const svg = "<svg xmlns='http://www.w3.org/2000/svg' width='" + w + "' height='" + h + "'>" +
    "<rect width='100%' height='100%' fill='#1C2541'/>" +
    "<rect x='6' y='6' width='" + (w - 12) + "' height='" + (h - 12) + "' fill='none' stroke='#FF7A30' stroke-width='4' stroke-dasharray='10 6'/>" +
    "<text x='50%' y='50%' fill='#F4A261' font-family='monospace' font-size='" + Math.round(w / 14) + "' text-anchor='middle' dominant-baseline='middle'>" + label + "</text></svg>";
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

// Shows a small message at the bottom of the screen.
let toastTimer;
function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

// Safe localStorage (some browsers block it for local files)
function save(key, value) { try { localStorage.setItem(key, value); } catch (e) { /* ignore */ } }
function load(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }

// Makes an element with optional class and text (text is safe from HTML injection).
function make(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

// Creates a card for a list item and marks it for the reveal animation.
function makeCard(extraClass) {
  return make("article", "card reveal " + (extraClass || ""));
}

// Creates a link-style button. If there is no link yet, it shows a hint instead.
function makeLinkButton(text, url, missingMessage, alt) {
  const className = "btn btn-small" + (alt ? " btn-alt" : "");
  if (url) {
    const a = make("a", className, text);
    a.href = url; a.target = "_blank"; a.rel = "noopener";
    return a;
  }
  const b = make("button", className, text);
  b.type = "button";
  b.addEventListener("click", () => showToast(missingMessage));
  return b;
}

// Opens the preview popup.
function openModal(title, imgSrc, alt, text) {
  $("#modalTitle").textContent = title;
  $("#modalImg").src = imgSrc;
  $("#modalImg").alt = alt;
  $("#modalText").textContent = text;
  $("#modal").hidden = false;
  $("#modalClose").focus();
}
function closeModal() { $("#modal").hidden = true; }

/* ================= PART 3: RENDER SECTIONS ================= */

// ----- Skills (editable and saved in the browser) -----
let skills = JSON.parse(JSON.stringify(DEFAULT_SKILLS));
const savedSkills = load("portfolioSkills");
if (savedSkills) { try { skills = JSON.parse(savedSkills); } catch (e) { /* use defaults */ } }

function renderSkills() {
  const grid = $("#skillsGrid");
  grid.textContent = "";
  grid.classList.toggle("editing", $("#editSkills").getAttribute("aria-pressed") === "true");

  Object.keys(skills).forEach((group) => {
    const card = make("article", "card skill-group reveal show");
    card.appendChild(make("h3", "", group));
    skills[group].forEach((item, index) => {
      const row = make("div", "skill");
      row.appendChild(make("span", "", item[0] + " (" + item[1] + "%)"));
      const remove = make("button", "remove", "×");
      remove.type = "button";
      remove.setAttribute("aria-label", "Remove " + item[0]);
      remove.addEventListener("click", () => {
        skills[group].splice(index, 1);   // remove this skill
        save("portfolioSkills", JSON.stringify(skills));
        renderSkills();
      });
      row.appendChild(remove);
      const bar = make("div", "bar");
      const fill = make("b");
      fill.style.width = item[1] + "%";
      bar.appendChild(fill);
      row.appendChild(bar);
      card.appendChild(row);
    });
    grid.appendChild(card);
  });

  // Fill the group dropdown for adding skills
  const select = $("#skillGroup");
  select.textContent = "";
  Object.keys(skills).forEach((g) => select.appendChild(new Option(g, g)));
}

function setupSkillEditing() {
  const editBtn = $("#editSkills");
  editBtn.addEventListener("click", () => {
    const on = editBtn.getAttribute("aria-pressed") !== "true";
    editBtn.setAttribute("aria-pressed", String(on));
    editBtn.textContent = on ? "✔ DONE" : "✎ EDIT SKILLS";
    $("#addSkillForm").hidden = !on;
    $("#resetSkills").hidden = !on;
    renderSkills();
  });
  $("#resetSkills").addEventListener("click", () => {
    skills = JSON.parse(JSON.stringify(DEFAULT_SKILLS));
    save("portfolioSkills", JSON.stringify(skills));
    renderSkills();
    showToast("Skills reset to the original list.");
  });
  $("#addSkillForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const name = $("#skillName").value.trim();
    if (!name) { showToast("Type a skill name first."); return; }
    skills[$("#skillGroup").value].push([name, 10]);  // new skills start at 10%
    save("portfolioSkills", JSON.stringify(skills));
    $("#skillName").value = "";
    renderSkills();
  });
}

// ----- Achievements with category filter -----
function renderAchievements(filter) {
  const grid = $("#achGrid");
  grid.textContent = "";
  ACHIEVEMENTS.filter((a) => filter === "all" || a.cat === filter).forEach((a) => {
    const card = makeCard("show");
    const img = make("img");
    img.src = placeholder("PROOF IMAGE", 400, 200);
    img.alt = "Proof image placeholder for " + a.title;
    img.width = 400; img.height = 200;
    card.appendChild(img);
    card.appendChild(make("span", "badge", ACH_CATEGORIES[a.cat]));
    if (a.sample) card.appendChild(make("span", "badge sample", "SAMPLE: REPLACE ME"));
    card.appendChild(make("h4", "", a.title));
    card.appendChild(make("p", "", a.desc));
    card.appendChild(make("span", "meta", "Date: " + a.date));
    const row = make("div", "btn-row");
    const view = make("button", "btn btn-small btn-alt", "View proof");
    view.type = "button";
    view.addEventListener("click", () => openModal(a.title, placeholder("PROOF IMAGE", 520, 360), "Proof image placeholder for " + a.title, "Replace this with your certificate or photo."));
    row.appendChild(view);
    if (a.link) row.appendChild(makeLinkButton("Link", a.link, "", true));
    card.appendChild(row);
    grid.appendChild(card);
  });
}

function setupAchievementFilters() {
  const box = $("#achFilters");
  const options = [["all", "All"]].concat(Object.entries(ACH_CATEGORIES));
  options.forEach(([key, label]) => {
    const b = make("button", "btn btn-small", label);
    b.type = "button";
    b.setAttribute("aria-pressed", key === "all" ? "true" : "false");
    b.addEventListener("click", () => {
      box.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", "false"));
      b.setAttribute("aria-pressed", "true");
      renderAchievements(key);
    });
    box.appendChild(b);
  });
  renderAchievements("all");
}

// ----- Projects -----
function renderProjects() {
  const grid = $("#projectGrid");
  PROJECTS.forEach((p) => {
    const card = makeCard("project");
    const img = make("img");
    img.src = placeholder("PREVIEW", 400, 200);
    img.alt = "Preview placeholder for " + p.title;
    img.width = 400; img.height = 200;
    card.appendChild(img);
    card.appendChild(make("h4", "", p.title));
    card.appendChild(make("p", "", p.desc));
    const tags = make("div", "tags");
    p.tech.forEach((t) => tags.appendChild(make("span", "", t)));
    card.appendChild(tags);
    const row = make("div", "btn-row");
    row.appendChild(makeLinkButton("GitHub", p.github, "Add your GitHub link for this project in script.js", false));
    row.appendChild(makeLinkButton("Live Demo", p.demo, "No live demo yet. Add the link in script.js", true));
    card.appendChild(row);
    grid.appendChild(card);
  });
}

// ----- Certificates -----
function renderCertificates() {
  const grid = $("#certGrid");
  CERTIFICATES.forEach((c) => {
    const card = makeCard();
    const img = make("img");
    img.src = placeholder("CERTIFICATE", 400, 260);
    img.alt = "Certificate placeholder for " + c.title;
    img.width = 400; img.height = 260;
    card.appendChild(img);
    card.appendChild(make("h4", "", c.title));
    card.appendChild(make("p", "", "Issued by: " + c.org));
    card.appendChild(make("span", "meta", "Completed: " + c.date));
    const row = make("div", "btn-row");
    const view = make("button", "btn btn-small", "View Certificate");
    view.type = "button";
    view.addEventListener("click", () => {
      // If you add a real image path in "link", it is shown. Otherwise the placeholder shows.
      const src = c.link ? c.link : placeholder("CERTIFICATE", 520, 360);
      openModal(c.title, src, "Certificate preview: " + c.title, c.org + " · " + c.date);
    });
    row.appendChild(view);
    card.appendChild(row);
    grid.appendChild(card);
  });
}

// ----- Activities timeline -----
function renderActivities() {
  const list = $("#activityTimeline");
  ACTIVITIES.forEach((a) => {
    const li = make("li");
    li.appendChild(make("b", "", a.when));
    li.appendChild(make("h4", "", a.title));
    li.appendChild(make("p", "muted", a.text));
    list.appendChild(li);
  });
}

/* ================= PART 4: INTERACTIVITY ================= */

// ----- Mobile hamburger menu -----
function setupMenu() {
  const nav = $("#nav");
  const btn = $("#menuToggle");
  btn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(open));
  });
}

// ----- Smooth scrolling (also closes the mobile menu) -----
function setupSmoothScroll() {
  document.querySelectorAll("[data-scroll]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const target = document.querySelector(link.getAttribute("href"));
      if (target) target.scrollIntoView({ behavior: "smooth" });
      $("#nav").classList.remove("open");
      $("#menuToggle").setAttribute("aria-expanded", "false");
    });
  });
}

// ----- Reveal sections when they scroll into view -----
function setupReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("show"); observer.unobserve(entry.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal:not(.show)").forEach((el) => observer.observe(el));
}

// ----- Highlight the nav link of the section you are viewing -----
function setupActiveNav() {
  const links = document.querySelectorAll("#nav a");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + entry.target.id));
      }
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  document.querySelectorAll("main section[id]").forEach((s) => observer.observe(s));
}

// ----- Typing animation in the hero -----
function setupTyping() {
  const el = $("#typed");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = TYPING_LINES[0]; return; }
  let line = 0, char = 0, deleting = false;
  function tick() {
    const text = TYPING_LINES[line];
    char += deleting ? -1 : 1;
    el.textContent = text.slice(0, char);
    let delay = deleting ? 40 : 90;
    if (!deleting && char === text.length) { deleting = true; delay = 1400; }
    else if (deleting && char === 0) { deleting = false; line = (line + 1) % TYPING_LINES.length; delay = 400; }
    setTimeout(tick, delay);
  }
  tick();
}

// ----- Dark / light mode (remembers your choice) -----
function setupTheme() {
  const btn = $("#themeToggle");
  function apply(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    btn.textContent = theme === "dark" ? "☀ LIGHT" : "☾ DARK";
  }
  apply(load("portfolioTheme") || "dark");
  btn.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    apply(next);
    save("portfolioTheme", next);
  });
}

// ----- Back-to-top button -----
function setupBackToTop() {
  const btn = $("#toTop");
  window.addEventListener("scroll", () => { btn.hidden = window.scrollY < 500; });
  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

// ----- Popup close actions -----
function setupModal() {
  $("#modalClose").addEventListener("click", closeModal);
  $("#modal").addEventListener("click", (e) => { if (e.target.id === "modal") closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });
}

// ----- Contact form validation -----
// There is no server, so a valid form opens the visitor's email app (mailto link).
function setupContactForm() {
  const form = $("#contactForm");
  const fields = [
    { id: "cName", err: "errName", test: (v) => v.length >= 2, msg: "Please enter your name (at least 2 letters)." },
    { id: "cEmail", err: "errEmail", test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), msg: "Please enter a valid email, like name@example.com." },
    { id: "cSubject", err: "errSubject", test: (v) => v.length >= 3, msg: "Please add a subject (at least 3 characters)." },
    { id: "cMessage", err: "errMessage", test: (v) => v.length >= 10, msg: "Please write a message (at least 10 characters)." }
  ];
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let allGood = true;
    fields.forEach((f) => {
      const value = $("#" + f.id).value.trim();
      const ok = f.test(value);
      $("#" + f.err).textContent = ok ? "" : f.msg;
      if (!ok) allGood = false;
    });
    if (!allGood) { showToast("Please fix the highlighted fields."); return; }
    const to = $("#emailLink").textContent.trim();
    const subject = encodeURIComponent($("#cSubject").value.trim());
    const body = encodeURIComponent($("#cMessage").value.trim() + "\n\nFrom: " + $("#cName").value.trim() + " (" + $("#cEmail").value.trim() + ")");
    window.location.href = "mailto:" + to + "?subject=" + subject + "&body=" + body;
    showToast("Opening your email app...");
  });
}

// ----- Profile photo placeholder and visit counter -----
function setupHeroExtras() {
  $("#profilePhoto").src = placeholder("YOUR PHOTO", 260, 260);
  const visits = (parseInt(load("portfolioVisits"), 10) || 0) + 1;
  save("portfolioVisits", String(visits));
  $("#visitCount").textContent = visits;
}

/* ================= START EVERYTHING ================= */
renderSkills();
setupSkillEditing();
setupAchievementFilters();
renderProjects();
renderCertificates();
renderActivities();
setupMenu();
setupSmoothScroll();
setupReveal();
setupActiveNav();
setupTyping();
setupTheme();
setupBackToTop();
setupModal();
setupContactForm();
setupHeroExtras();
