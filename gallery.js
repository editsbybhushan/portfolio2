document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll("[data-gallery-filter]");
  const galleryCards = document.querySelectorAll("#creativeGallery .gallery-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const target = btn.getAttribute("data-gallery-filter");

      galleryCards.forEach((card) => {
        const type = card.getAttribute("data-type");
        card.style.display = target === "all" || type === target ? "block" : "none";
      });
    });
  });

  const modal = document.getElementById("lightboxModal");
  const modalImg = document.getElementById("modalImage");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const closeBtn = document.getElementById("closeLightbox");

  document.querySelectorAll(".lightbox-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      if (!modal) return;
      modalImg.src = trigger.getAttribute("data-img") || "";
      modalImg.alt = trigger.getAttribute("data-title") || "Preview";
      modalTitle.textContent = trigger.getAttribute("data-title") || "Preview";
      modalDesc.textContent = trigger.getAttribute("data-desc") || "";
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    });
  });

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  };

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
});
