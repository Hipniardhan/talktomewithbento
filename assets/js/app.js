const projectsData = [
  {
    title: "Tacsys Fitment",
    description: "A catalog and supply website for automotive & industrial fasteners (bolts, nuts, and engineering parts) with product search, categories, cart, and consultation.",
    tag: "Web Catalog",
    image: "assets/img/tacsys-fitment.jpg",
    demo: "",
    repo: "https://github.com/Hipniardhan/tacsys-fitment",
  },
  {
    title: "MoneyGemen",
    description: "A personal finance web app to track income, expenses, category breakdowns with donut charts, and transaction history.",
    tag: "Finance App",
    image: "assets/img/moneygemen.png",
    demo: "",
    repo: "https://github.com/Hipniardhan/moneygemen",
  },
  {
    title: "RTECH Inspect",
    description: "An inspection monitoring admin dashboard for scheduling inspector orders, tracking active orders, viewing recaps, and managing staff data.",
    tag: "Admin Dashboard",
    image: "assets/img/rtech-inspect.png",
    demo: "",
    repo: "https://github.com/Hipniardhan/Rtech-Inspect",
  },
  {
    title: "Kontrakanku",
    description: "A rental property management system to monitor occupied/vacant units, rent billing status, payment history, and WhatsApp billing reminders.",
    tag: "Property Management",
    image: "assets/img/kontrakanku.png",
    demo: "",
    repo: "https://github.com/Hipniardhan/kontrakanku",
  },
];

const pages = {
  projects: {
    title: "Tech Projects",
    kicker: "Engineering Work",
    intro: "A collection of technical projects focused on solving real-world problems through web systems, process automation, and application architecture.",
    content: `
      <div class="grid gap-3 sm:grid-cols-2">
        ${projectsData.map((project) => projectCard(project)).join("")}
      </div>
      <a
        href="https://github.com/Hipniardhan"
        target="_blank"
        rel="noopener"
        class="bento-link group mt-4 flex w-full items-center gap-4 rounded-2xl border border-slate-800 bg-white/[0.045] p-5 text-left focus:outline-none"
      >
        <span class="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-slate-700/80 bg-white/[0.06] text-2xl">&#9889;</span>
        <span class="min-w-0 flex-1">
          <span class="block font-bold text-white">GitHub Activity</span>
          <span class="mt-1 block text-sm leading-5 text-slate-400">Explore more repositories, code experiments, and contributions on GitHub.</span>
        </span>
        <span class="arrow text-xl text-slate-400 transition duration-200">&rarr;</span>
      </a>
    `,
  },
  research: {
    title: "Research & Articles",
    kicker: "Academic Notes",
    intro: "A space for research, publications, and academic writings on informatics, information systems, and digital technology development.",
    content: `
      <div class="space-y-3">
        ${articleItem("JATI ITN Malang", "An academic publication reference covering information technology, information systems, and software implementation studies.")}
        ${articleItem("Software Architecture Notes", "Study notes on application layer separation, database structure, and code maintainability.")}
        ${articleItem("Web Development Research", "Exploring modern web development practices, frontend performance, and backend integration patterns.")}
        ${articleItem("Digital Transformation Case Study", "Case studies on applying digital systems to improve workflow efficiency in organizations and SMEs.")}
      </div>
    `,
  },
  github: {
    title: "GitHub Activity",
    kicker: "Code Repository",
    intro: "Explore repositories, code experiments, and recent development activity on Hifni's GitHub profile.",
    content: `
      <div class="rounded-2xl border border-slate-800 bg-white/[0.045] p-5">
        <p class="text-sm leading-6 text-slate-300">
          The GitHub profile contains project documentation, practice source code, and ongoing web application development.
        </p>
        <a
          href="https://github.com/Hipniardhan"
          target="_blank"
          rel="noopener"
          class="mt-5 inline-flex w-full items-center justify-center rounded-2xl border border-cyan-300/30 bg-cyan-300 px-5 py-3 text-sm font-extrabold text-night transition hover:-translate-y-0.5 hover:bg-cyan-200 sm:w-auto"
        >
          Open GitHub Repository
        </a>
      </div>
    `,
  },
  contact: {
    title: "Contact & Connect",
    kicker: "Collaboration",
    intro: "Get in touch to discuss web projects, tech collaborations, research, or professional development opportunities.",
    content: `
      <form id="contactForm" class="space-y-4">
        <label class="block">
          <span class="mb-2 block text-sm font-bold text-slate-200">Name</span>
          <input class="w-full rounded-2xl border border-slate-800 bg-night/70 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-300/70" type="text" name="name" placeholder="Full name" required />
        </label>
        <label class="block">
          <span class="mb-2 block text-sm font-bold text-slate-200">Email</span>
          <input class="w-full rounded-2xl border border-slate-800 bg-night/70 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-300/70" type="email" name="email" placeholder="name@email.com" required />
        </label>
        <button class="w-full rounded-2xl border border-emerald-300/30 bg-emerald-300 px-5 py-3 text-sm font-extrabold text-night transition hover:-translate-y-0.5 hover:bg-emerald-200" type="submit">Connect</button>
        <p id="formMessage" class="hidden rounded-2xl border border-emerald-300/20 bg-emerald-300/10 px-4 py-3 text-sm font-semibold text-emerald-100">Gmail or your default email client will open to send the message.</p>
      </form>
    `,
  },
};

const homePage = document.getElementById("homePage");
const detailPage = document.getElementById("detailPage");
const detailContent = document.getElementById("detailContent");
const backButton = document.getElementById("backButton");
const featuredProjectsList = document.getElementById("featuredProjectsList");

if (featuredProjectsList) {
  featuredProjectsList.innerHTML = projectsData
    .slice(0, 3)
    .map((project) => featuredProjectItem(project))
    .join("");
}

const homeContactForm = document.getElementById("contactForm");
if (homeContactForm) {
  homeContactForm.addEventListener("submit", handleContactSubmit);
}

document.querySelectorAll("[data-route]").forEach((button) => {
  button.addEventListener("click", () => openPage(button.dataset.route));
});

backButton.addEventListener("click", closePage);

function openPage(pageKey, push = true) {
  const page = pages[pageKey];
  if (!page) return;

  detailContent.innerHTML = `
    <div class="mb-6">
      <p class="text-xs font-extrabold uppercase tracking-[0.24em] text-emerald-200">${page.kicker}</p>
      <h2 class="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">${page.title}</h2>
      <p class="mt-3 text-sm leading-6 text-slate-300 sm:text-base">${page.intro}</p>
    </div>
    ${page.content}
  `;

  swapViews(homePage, detailPage);

  if (push) {
    history.pushState({ page: pageKey }, "", `#${pageKey}`);
  }

  window.scrollTo({ top: 0, behavior: "smooth" });

  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", handleContactSubmit);
  }
}

function closePage() {
  swapViews(detailPage, homePage);
  history.pushState(null, "", location.pathname);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function swapViews(fromView, toView) {
  fromView.classList.remove("is-active");
  fromView.classList.add("is-hidden");
  toView.classList.remove("is-hidden");
  requestAnimationFrame(() => toView.classList.add("is-active"));
}

function featuredProjectItem({ title, description, tag, image, repo }) {
  const thumb = image
    ? `<img src="${image}" alt="${title}" class="aspect-video w-full shrink-0 rounded-xl border border-slate-700/80 object-cover object-top sm:w-44" />`
    : `<span class="aspect-video w-full shrink-0 rounded-xl border border-slate-700/80 bg-gradient-to-br from-cyan-400/25 via-slate-800 to-emerald-300/25 sm:w-44"></span>`;

  const repoAction = repo
    ? `
      <a
        href="${repo}"
        target="_blank"
        rel="noopener"
        aria-label="GitHub Repository ${title}"
        title="View Repository on GitHub"
        class="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-700/80 bg-white/[0.04] text-slate-300 transition hover:-translate-y-0.5 hover:border-cyan-300/50 hover:text-cyan-200 sm:inline-flex"
      >
        <svg class="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11.03 11.03 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.38-5.26 5.67.42.36.79 1.07.79 2.16 0 1.56-.01 2.82-.01 3.2 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/>
        </svg>
      </a>
    `
    : "";

  return `
    <div class="bento-link group flex w-full flex-col gap-3.5 rounded-2xl border border-slate-800 bg-white/[0.045] p-3.5 sm:flex-row sm:items-center">
      <button
        type="button"
        data-route="projects"
        class="flex min-w-0 flex-1 flex-col gap-3.5 text-left focus:outline-none sm:flex-row sm:items-center"
      >
        ${thumb}
        <span class="min-w-0 flex-1">
          <span class="flex flex-wrap items-center gap-2">
            <span class="font-bold text-white">${title}</span>
            <span class="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-2.5 py-0.5 text-[11px] font-bold text-cyan-200">${tag}</span>
          </span>
          <span class="mt-1.5 line-clamp-2 block text-xs leading-5 text-slate-400 sm:text-sm">${description}</span>
        </span>
      </button>
      ${repoAction}
    </div>
  `;
}

function projectCard({ title, description, tag, image, demo, repo }) {
  const preview = image
    ? `<img src="${image}" alt="${title}" class="mb-5 aspect-video w-full rounded-xl border border-slate-800 object-cover object-top" />`
    : `<div class="mb-5 aspect-video w-full rounded-xl bg-gradient-to-br from-cyan-400/25 via-slate-800 to-emerald-300/25"></div>`;

  const links = [
    demo ? `<a href="${demo}" target="_blank" rel="noopener" class="rounded-lg border border-cyan-300/30 bg-cyan-300/10 px-3 py-1.5 text-xs font-bold text-cyan-100 transition hover:bg-cyan-300/20">Live Demo</a>` : "",
    repo ? `<a href="${repo}" target="_blank" rel="noopener" class="rounded-lg border border-slate-700 bg-white/[0.05] px-3 py-1.5 text-xs font-bold text-slate-200 transition hover:border-slate-500">GitHub</a>` : "",
  ].filter(Boolean).join("");

  return `
    <article class="flex flex-col rounded-2xl border border-slate-800 bg-white/[0.045] p-4">
      ${preview}
      <p class="text-xs font-bold uppercase tracking-[0.16em] text-cyan-200">${tag}</p>
      <h3 class="mt-2 text-lg font-extrabold text-white">${title}</h3>
      <p class="mt-2 flex-1 text-sm leading-6 text-slate-400">${description}</p>
      ${links ? `<div class="mt-4 flex flex-wrap gap-2">${links}</div>` : ""}
    </article>
  `;
}

function articleItem(title, description) {
  return `
    <article class="rounded-2xl border border-slate-800 bg-white/[0.045] p-4">
      <h3 class="text-lg font-extrabold text-white">${title}</h3>
      <p class="mt-2 text-sm leading-6 text-slate-400">${description}</p>
    </article>
  `;
}

function handleContactSubmit(event) {
  event.preventDefault();

  const form = event.currentTarget;
  const formData = new FormData(form);
  const name = formData.get("name").trim();
  const email = formData.get("email").trim();
  const subject = `Portfolio Connect - ${name}`;
  const body = [
    `Name: ${name}`,
    `Email: ${email}`,
    "",
    "I would like to connect with you.",
  ].join("\n");
  const mailtoUrl = `mailto:hifnia75@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  window.location.href = mailtoUrl;
  const formMessage = form.querySelector("[data-form-message]") || document.getElementById("formMessage");
  if (formMessage) {
    formMessage.classList.remove("hidden");
  }
}

window.addEventListener("popstate", () => {
  const pageKey = location.hash.replace("#", "");

  if (pages[pageKey]) {
    openPage(pageKey, false);
    return;
  }

  swapViews(detailPage, homePage);
});

const initialPage = location.hash.replace("#", "");
if (pages[initialPage]) {
  openPage(initialPage, false);
}
