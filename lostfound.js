const lostForm = document.getElementById("lost-form");
const foundForm = document.getElementById("found-form");
const lostList = document.getElementById("lost-list");
const foundList = document.getElementById("found-list");
const modalPreviewImg = document.getElementById("modal-preview-img");
const imageModalElement = document.getElementById("imageModal");

// Helper function to create and append a list item with optional photo preview and remove button
function addItemToList(listElement, label, item, savedArray, storageKey) {
  const li = document.createElement("li");
  li.className = "memo-line d-flex justify-content-between align-items-start gap-2";

  const textBox = document.createElement("div");

  const title = document.createElement("strong");
  title.textContent = label + ": " + item.name;

  const desc = document.createElement("p");
  desc.className = "muted-text small mb-0";
  desc.textContent = item.details;

  textBox.appendChild(title);
  textBox.appendChild(desc);

  const btnGroup = document.createElement("div");
  btnGroup.className = "d-flex gap-2 flex-shrink-0";

  if (item.image) {
    const viewBtn = document.createElement("button");
    viewBtn.type = "button";
    viewBtn.className = "btn btn-sm accent-btn";
    viewBtn.textContent = "View Photo";
    viewBtn.addEventListener("click", () => {
      modalPreviewImg.src = item.image;
      const modal = new bootstrap.Modal(imageModalElement);
      modal.show();
    });
    btnGroup.appendChild(viewBtn);
  }

  const removeBtn = document.createElement("button");
  removeBtn.type = "button";
  removeBtn.className = "btn btn-sm btn-outline-danger";
  removeBtn.textContent = "Remove";
  removeBtn.addEventListener("click", () => {
    li.remove();
    const index = savedArray.indexOf(item);
    if (index > -1) {
      savedArray.splice(index, 1);
      localStorage.setItem(storageKey, JSON.stringify(savedArray));
    }
  });
  btnGroup.appendChild(removeBtn);

  li.appendChild(textBox);
  li.appendChild(btnGroup);
  listElement.appendChild(li);
}

// Helper to save a new item and display it
function saveAndDisplayItem(listElement, label, item, savedArray, storageKey, form) {
  savedArray.push(item);
  localStorage.setItem(storageKey, JSON.stringify(savedArray));
  addItemToList(listElement, label, item, savedArray, storageKey);
  form.reset();
}

// Shared submit handler for Lost and Found forms
function handleFormSubmit(form, nameId, detailsId, imageId, listElement, label, savedArray, storageKey) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById(nameId).value.trim();
    const details = document.getElementById(detailsId).value.trim();
    const file = document.getElementById(imageId).files[0];

    if (!name || !details) return;

    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const newItem = { name, details, image: reader.result };
        saveAndDisplayItem(listElement, label, newItem, savedArray, storageKey, form);
      };
      reader.readAsDataURL(file);
    } else {
      const newItem = { name, details, image: "" };
      saveAndDisplayItem(listElement, label, newItem, savedArray, storageKey, form);
    }
  });
}

// Load saved items from localStorage on page load
const savedLost = JSON.parse(localStorage.getItem("lostItems") || "[]");
savedLost.forEach((item) => {
  addItemToList(lostList, "Lost", item, savedLost, "lostItems");
});

const savedFound = JSON.parse(localStorage.getItem("foundItems") || "[]");
savedFound.forEach((item) => {
  addItemToList(foundList, "Found", item, savedFound, "foundItems");
});

// Hide pre-filled sample items that were already removed earlier
const hiddenSamples = JSON.parse(localStorage.getItem("hiddenSamples") || "[]");
hiddenSamples.forEach((sampleId) => {
  const sampleItem = document.getElementById(sampleId);
  if (sampleItem) sampleItem.remove();
});

// Attach Remove button listeners for pre-filled sample items and remember removal
document.querySelectorAll(".sample-remove-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const li = btn.closest("li");
    if (li.id && !hiddenSamples.includes(li.id)) {
      hiddenSamples.push(li.id);
      localStorage.setItem("hiddenSamples", JSON.stringify(hiddenSamples));
    }
    li.remove();
  });
});

// Connect both forms
handleFormSubmit(lostForm, "lost-name", "lost-details", "lost-image", lostList, "Lost", savedLost, "lostItems");
handleFormSubmit(foundForm, "found-name", "found-details", "found-image", foundList, "Found", savedFound, "foundItems");
