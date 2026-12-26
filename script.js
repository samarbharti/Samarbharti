const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
});

document.querySelectorAll("#mainNav a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const programmeData = {
  bsc: {
    tag: "Degree",
    title: "B.Sc. Nursing",
    meta: [
      ["Duration", "4 Years"],
      ["Medium of Instruction", "English"],
      ["Affiliation", "JNRC (Jharkhand Nurses Registration Council), Ranchi"]
    ],
    eligibility: [
      "10+2 passed with Physics, Chemistry, Biology and English",
      "Candidate must appear in the combined entrance exam conducted by the Jharkhand Government for admission",
      "Minimum 40% aggregate marks in 10+2 from a recognised board",
      "5% marks relaxation for SC/ST candidates"
    ]
  },
  gnm: {
    tag: "Diploma",
    title: "General Nursing & Midwifery (GNM)",
    meta: [
      ["Duration", "3 Years"],
      ["Medium of Instruction", "Hindi / English"],
      ["Affiliation", "JNRC (Jharkhand Nurses Registration Council), Ranchi"]
    ],
    eligibility: [
      "10+2 passed in any stream with English",
      "Candidate must appear in the combined entrance exam conducted by the Jharkhand Government for admission",
      "Minimum 40% aggregate marks in 10+2 from a recognised board",
      "5% marks relaxation for SC/ST candidates"
    ]
  },
  anm: {
    tag: "Diploma",
    title: "Auxiliary Nurse Midwifery (ANM)",
    meta: [
      ["Duration", "2 Years"],
      ["Medium of Instruction", "Hindi / English"],
      ["Affiliation", "JNRC (Jharkhand Nurses Registration Council), Ranchi"]
    ],
    eligibility: [
      "10+2 passed in any stream",
      "Candidate must appear in the combined entrance exam conducted by the Jharkhand Government for admission",
      "Minimum 40% aggregate marks in 10+2 from a recognised board",
      "5% marks relaxation for SC/ST candidates"
    ]
  }
};

document.querySelectorAll(".programme-open").forEach((button) => {
  const programmeKey = button.dataset.programme;
  const programme = programmeData[programmeKey];
  const card = button.closest(".programme-card");
  if (!programme || !card) return;

  const details = document.createElement("div");
  details.className = "programme-dropdown";
  details.setAttribute("aria-hidden", "true");
  details.innerHTML = `
    <div class="programme-dropdown-inner">
      <div class="dropdown-meta">
        ${programme.meta.map(([label, value]) => `
          <div class="dropdown-meta-item">
            <span>${label}</span>
            <strong>${value}</strong>
          </div>`).join("")}
      </div>
      <div class="dropdown-eligibility">
        <h4>Eligibility Criteria</h4>
        <ul class="programme-list">
          ${programme.eligibility.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </div>
      <div class="source-note dropdown-guidance">
        Please speak with the Admissions Team before applying to confirm the latest eligibility criteria, affiliation details and admission process.
      </div>
      <a href="#contact" class="text-link dropdown-contact">Contact Admissions →</a>
      ${programmeKey === "bsc" ? `<div style="margin-top: 12px;"><a href="bsc-nursing-syllabus.pdf" class="text-link" target="_blank" rel="noopener noreferrer">View Syllabus (PDF) ↗</a></div>` : ""}
    </div>`;

  button.insertAdjacentElement("afterend", details);
  button.setAttribute("aria-expanded", "false");

  button.addEventListener("click", () => {
    const isOpen = card.classList.contains("programme-expanded");

    document.querySelectorAll(".programme-card.programme-expanded").forEach((openCard) => {
      if (openCard !== card) {
        openCard.classList.remove("programme-expanded");
        const openButton = openCard.querySelector(".programme-open");
        const openDetails = openCard.querySelector(".programme-dropdown");
        if (openButton) openButton.setAttribute("aria-expanded", "false");
        if (openDetails) openDetails.setAttribute("aria-hidden", "true");
      }
    });

    card.classList.toggle("programme-expanded", !isOpen);
    button.setAttribute("aria-expanded", !isOpen ? "true" : "false");
    details.setAttribute("aria-hidden", !isOpen ? "false" : "true");
  });
});

/* Scroll reveal styling helpers. These only add animation classes;
   page content and structure remain unchanged. */
document.querySelectorAll(".about-copy, .clinical-image, .accommodation-copy").forEach((item) => {
  item.classList.add("reveal-from-left");
});

document.querySelectorAll(".management-card, .clinical-copy, .accommodation-image").forEach((item) => {
  item.classList.add("reveal-from-right");
});

document.querySelectorAll(".programme-card, .quick-card, .vmv-card, .feature-card").forEach((item) => {
  item.classList.add("reveal-soft-scale");
});

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.14,
      rootMargin: "0px 0px -55px 0px"
    }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}
