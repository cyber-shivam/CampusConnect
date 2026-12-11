const btn = document.getElementById("theme-btn");

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  btn.textContent = "Light Mode";
}

btn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  btn.textContent = isDark ? "Light Mode" : "Dark Mode";
});

// Click-to-expand any gallery, campus, mess, or club image in a Bootstrap modal
const expandableImages = document.querySelectorAll(".card-photo, .card-photo-sm, .mess-banner-photo, .club-logo-img");

if (expandableImages.length > 0 && typeof bootstrap !== "undefined") {
  let modalEl = document.getElementById("imageModal");

  if (!modalEl) {
    modalEl = document.createElement("div");
    modalEl.className = "modal fade";
    modalEl.id = "imageModal";
    modalEl.tabIndex = -1;
    modalEl.setAttribute("aria-labelledby", "imageModalLabel");
    modalEl.setAttribute("aria-hidden", "true");
    modalEl.innerHTML =
      '<div class="modal-dialog modal-dialog-centered modal-lg">' +
        '<div class="modal-content custom-card rounded-4">' +
          '<div class="modal-header border-0">' +
            '<h5 class="modal-title card-title-text mb-0" id="imageModalLabel">Photo Preview</h5>' +
            '<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>' +
          '</div>' +
          '<div class="modal-body text-center">' +
            '<img id="modal-preview-img" class="img-fluid rounded-3" alt="Expanded photo">' +
          '</div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(modalEl);
  }

  const previewImg = document.getElementById("modal-preview-img");
  const modalTitle = document.getElementById("imageModalLabel");
  const imageModal = new bootstrap.Modal(modalEl);

  expandableImages.forEach((img) => {
    img.addEventListener("click", () => {
      previewImg.src = img.src;
      previewImg.alt = img.alt || "Expanded photo";
      modalTitle.textContent = img.alt || "Photo Preview";
      imageModal.show();
    });
  });
}
