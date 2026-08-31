const pages = {
  projects: {
    title: "Tech Projects",
    kicker: "Engineering Work",
    intro: "Kumpulan proyek teknis yang berfokus pada pemecahan masalah nyata melalui sistem web, otomasi proses, dan desain arsitektur aplikasi.",
    content: `
      <div class="grid gap-3 sm:grid-cols-2">
        ${projectCard("Digitalisasi Sistem Inventori Bengkel", "Sistem pencatatan stok, monitoring barang masuk-keluar, dan pengelolaan data inventori agar operasional bengkel lebih efisien.", "Web System")}
        ${projectCard("Web App Internships", "Aplikasi web untuk alur magang, mulai dari pendataan peserta, status pengajuan, sampai dokumentasi kegiatan.", "Internship Platform")}
        ${projectCard("Academic Dashboard Prototype", "Eksplorasi dashboard akademik dengan fokus pada struktur data, hierarki informasi, dan pengalaman pengguna.", "Dashboard")}
        ${projectCard("Reusable Frontend Components", "Kumpulan komponen UI responsif berbasis HTML, Tailwind, dan JavaScript untuk mempercepat pengembangan web.", "Frontend")}
      </div>
    `,
  },
  research: {
    title: "Research & Articles",
    kicker: "Academic Notes",
    intro: "Ruang untuk riset, publikasi, dan tulisan akademik seputar informatika, sistem informasi, dan pengembangan teknologi digital.",
    content: `
      <div class="space-y-3">
        ${articleItem("JATI ITN Malang", "Referensi kanal publikasi akademik untuk topik teknologi informasi, sistem informasi, dan kajian implementasi software.")}
        ${articleItem("Software Architecture Notes", "Catatan pembelajaran tentang pemisahan layer aplikasi, struktur database, dan maintainability kode.")}
        ${articleItem("Web Development Research", "Eksplorasi praktik pengembangan web modern, performa frontend, dan pola integrasi backend.")}
        ${articleItem("Digital Transformation Case Study", "Kajian penerapan sistem digital untuk meningkatkan efisiensi workflow pada organisasi atau UMKM.")}
      </div>
    `,
  },
  github: {
    title: "GitHub Activity",
    kicker: "Code Repository",
    intro: "Lihat repository, eksperimen kode, dan aktivitas pengembangan terbaru melalui profil GitHub Hifni.",
    content: `
      <div class="rounded-2xl border border-slate-800 bg-white/[0.045] p-5">
        <p class="text-sm leading-6 text-slate-300">
          Profil GitHub berisi dokumentasi proyek, source code latihan, dan pengembangan aplikasi web yang sedang dikerjakan.
        </p>
        <a
          href="https://github.com/Hipniardhan"
          target="_blank"
          rel="noopener"
          class="mt-5 inline-flex w-full items-center justify-center rounded-2xl border border-cyan-300/30 bg-cyan-300 px-5 py-3 text-sm font-extrabold text-night transition hover:-translate-y-0.5 hover:bg-cyan-200 sm:w-auto"
        >
          Buka GitHub Repository
        </a>
      </div>
    `,
  },
  contact: {
    title: "Contact & Connect",
    kicker: "Collaboration",
    intro: "Hubungi untuk diskusi proyek web, kolaborasi teknologi, riset, atau kesempatan pengembangan profesional.",
    content: `
      <form id="contactForm" class="space-y-4">
        <label class="block">
          <span class="mb-2 block text-sm font-bold text-slate-200">Nama</span>
          <input class="w-full rounded-2xl border border-slate-800 bg-night/70 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-300/70" type="text" name="name" placeholder="Nama lengkap" required />
        </label>
        <label class="block">
          <span class="mb-2 block text-sm font-bold text-slate-200">Email</span>
          <input class="w-full rounded-2xl border border-slate-800 bg-night/70 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-300/70" type="email" name="email" placeholder="nama@email.com" required />
        </label>
        <label class="block">
          <span class="mb-2 block text-sm font-bold text-slate-200">Pesan</span>
          <textarea class="min-h-32 w-full resize-none rounded-2xl border border-slate-800 bg-night/70 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-300/70" name="message" placeholder="Tulis kebutuhan proyek atau pesan kolaborasi..." required></textarea>
        </label>
        <button class="w-full rounded-2xl border border-emerald-300/30 bg-emerald-300 px-5 py-3 text-sm font-extrabold text-night transition hover:-translate-y-0.5 hover:bg-emerald-200" type="submit">Kirim Pesan</button>
        <p id="formMessage" class="hidden rounded-2xl border border-emerald-300/20 bg-emerald-300/10 px-4 py-3 text-sm font-semibold text-emerald-100">Gmail atau email client akan terbuka untuk mengirim pesan.</p>
      </form>
    `,
  },
};

const homePage = document.getElementById("homePage");
const detailPage = document.getElementById("detailPage");
const detailContent = document.getElementById("detailContent");
const backButton = document.getElementById("backButton");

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

function projectCard(title, description, tag) {
  return `
    <article class="rounded-2xl border border-slate-800 bg-white/[0.045] p-4">
      <div class="mb-8 h-24 rounded-xl bg-gradient-to-br from-cyan-400/25 via-slate-800 to-emerald-300/25"></div>
      <p class="text-xs font-bold uppercase tracking-[0.16em] text-cyan-200">${tag}</p>
      <h3 class="mt-2 text-lg font-extrabold text-white">${title}</h3>
      <p class="mt-2 text-sm leading-6 text-slate-400">${description}</p>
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
  const message = formData.get("message").trim();
  const subject = `Portfolio Contact - ${name}`;
  const body = [
    `Nama: ${name}`,
    `Email: ${email}`,
    "",
    "Pesan:",
    message,
  ].join("\n");
  const mailtoUrl = `mailto:hifnia75@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  window.location.href = mailtoUrl;
  document.getElementById("formMessage").classList.remove("hidden");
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
