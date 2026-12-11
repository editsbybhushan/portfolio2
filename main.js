document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealElements.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("visible"));
  }

  // Projects Page Filter Buttons
  const filterBtns = document.querySelectorAll(".filter-btn[data-filter]");
  const projectCards = document.querySelectorAll("#projectsGrid .project-card");
  if (filterBtns.length > 0 && projectCards.length > 0) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const filter = btn.getAttribute("data-filter");

        projectCards.forEach((card) => {
          const categories = card.getAttribute("data-category") || "";
          card.style.display = filter === "all" || categories.includes(filter) ? "flex" : "none";
        });
      });
    });
  }

  // Project Details Page Dynamic Content
  const projectTitleEl = document.getElementById("projectTitle");
  if (projectTitleEl) {
    const projectData = {
      cloudclear: {
        title: "CloudClear",
        subtitle: "Generative AI-based cloud removal and reconstruction concept for LISS-IV satellite imagery.",
        overview:
          "CloudClear explores how generative deep learning architectures can reconstruct ground features obscured by clouds in high-resolution optical LISS-IV satellite imagery.",
        problem:
          "Optical satellite captures frequently suffer from partial or dense cloud cover, limiting reliable land-cover observation and downstream remote sensing analysis.",
        approach: [
          "Detect cloud and cloud-shadow masks within optical LISS-IV scenes.",
          "Investigate conditional generative reconstruction methods to restore obscured surface structures.",
          "Evaluate reconstructed outputs transparently against cloud-free ground truth imagery."
        ],
        domain: "Remote Sensing & Generative AI",
        honesty:
          "CloudClear is currently documented as a project concept. No fabricated accuracy scores or production deployment claims are made."
      },
      railflow: {
        title: "RailFlow AI",
        subtitle: "Dynamic forecasting concept for estimating coaching train arrival times.",
        overview:
          "RailFlow AI is a conceptual framework aimed at improving Expected Time of Arrival (ETA) estimation for coaching trains using dynamic operational patterns.",
        problem:
          "Static schedule offsets often fail to reflect cascading route congestion, dwell time variations, and corridor-level delays.",
        approach: [
          "Structure historical and sequential station-to-station transit intervals.",
          "Explore predictive modeling techniques to update arrival forecasts dynamically as a train progresses.",
          "Design clear passenger-facing arrival confidence ranges."
        ],
        domain: "Transit Analytics & Forecasting",
        honesty:
          "RailFlow AI is currently a project concept. Live railway API integration and benchmark metrics will only be listed once implemented and verified."
      },
      wellora: {
        title: "WELLORA",
        subtitle: "AI-supported mental wellness companion project concept.",
        overview:
          "WELLORA is envisioned as a calm, accessible mental wellness companion concept designed to encourage daily reflection, mindful check-ins, and healthy routines.",
        problem:
          "Many digital tools feel overwhelming or clinical, creating friction for students and young adults looking for gentle daily emotional check-ins.",
        approach: [
          "Design a clean, low-clutter interface centered on calm typography and supportive prompts.",
          "Outline AI-assisted journaling reflections while keeping clear boundaries that the tool is not a medical substitute.",
          "Prioritize user privacy and simple daily habit tracking."
        ],
        domain: "Digital Wellness & Human-Centered AI",
        honesty:
          "WELLORA is currently a project concept. It is not a clinical diagnosis tool and has not been released as a live public app."
      }
    };

    const params = new URLSearchParams(window.location.search);
    const key = (params.get("project") || "cloudclear").toLowerCase();
    const selected = projectData[key] || projectData.cloudclear;
    const activeKey = projectData[key] ? key : "cloudclear";

    document.title = `${selected.title} | Project Details — Bhushan Pandit`;
    projectTitleEl.textContent = selected.title;
    document.getElementById("projectSubtitle").textContent = selected.subtitle;
    document.getElementById("projectOverview").textContent = selected.overview;
    document.getElementById("projectProblem").textContent = selected.problem;
    document.getElementById("projectHonestyNote").textContent = selected.honesty;

    const approachList = document.getElementById("projectApproach");
    approachList.innerHTML = selected.approach.map((step) => `<li>${step}</li>`).join("");

    const metaList = document.getElementById("projectMetaList");
    metaList.innerHTML = `
      <li><strong>Current Stage:</strong> Project Concept</li>
      <li><strong>Domain:</strong> ${selected.domain}</li>
      <li><strong>Creator:</strong> Bhushan Pandit (SRIT Jabalpur)</li>
      <li><strong>GitHub:</strong> <a href="https://github.com/editsbybhushan" target="_blank" rel="noopener noreferrer">github.com/editsbybhushan</a></li>
    `;

    document.querySelectorAll(".switch-pill").forEach((pill) => {
      if (pill.getAttribute("data-proj") === activeKey) {
        pill.classList.add("active");
      }
    });
  }
});
