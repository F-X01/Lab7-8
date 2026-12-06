// Lab 7 &8: Campus Cafe page (index.html). Test after each step.
// If you use an AI tool, describe how you used it in a comment here.

// PART B: CHANGE THE PAGE
// - Set the h1 (#pageTitle) text to a title of your choice.
// - Hide note button (#noteBtn): toggle the class d-none on #note,
//   change the button text between "Hide note" and "Show note",
//   and update aria-expanded.
// - Dark mode button (#themeBtn): switch data-bs-theme on <html>
//   between "light" and "dark", change its text, and update aria-pressed.

const pageTitle = document.querySelector("#pageTitle");
pageTitle.textContent = "Campus Cafe Menu";

const noteBtn = document.querySelector("#noteBtn");
const note = document.querySelector("#note");

// Hide or show the note and update the button.
noteBtn.addEventListener("click", () => {
  const isHidden = note.classList.toggle("d-none");

  if (isHidden) {
    noteBtn.textContent = "Show note";
  } else {
    noteBtn.textContent = "Hide note";
  }

  noteBtn.setAttribute("aria-expanded", !isHidden);
});

const themeBtn = document.querySelector("#themeBtn");

// Switch the page theme and update the button.
themeBtn.addEventListener("click", () => {
  const root = document.documentElement;
  const goDark = root.getAttribute("data-bs-theme") !== "dark";

  if (goDark) {
    root.setAttribute("data-bs-theme", "dark");
    themeBtn.textContent = "Light mode";
  } else {
    root.setAttribute("data-bs-theme", "light");
    themeBtn.textContent = "Dark mode";
  }

  themeBtn.setAttribute("aria-pressed", goDark);
});

// PART C: CARDS FROM THE ARRAY
// - priceLabel(price): "Free" if 0, "Under $5" if less than 5, else "$" + price.
// - cardHTML(item): returns the HTML for one card
//   (col-12 md:col-6 lg:col-4, card h-100, card-body).
//   It shows title, category, priceLabel(price) and a Save button with
//   class "save-btn", a data-id, and aria-pressed="false".
// - Draw the cards into #tourList with map and join.
// - Save buttons toggle is-saved, the text Save / Saved and aria-pressed.
//   #savedCount always shows how many items are saved.

// Return the price text for one menu item.
function priceLabel(price) {
  if (price === 0) {
    return "Free";
  } else if (price < 5) {
    return "Under $5";
  }
  return "$" + price;
}

// Build the HTML for one menu card.
function cardHTML(item) {
  return `
    <div class="col-12 md:col-6 lg:col-4">
      <div class="card h-100">
        <div class="card-body">
          <h3 class="card-title">${item.title}</h3>
          <p>${item.category} · ${priceLabel(item.price)}</p>
          <button type="button" class="btn-solid theme-primary save-btn"
            data-id="${item.id}" aria-pressed="false">Save</button>
        </div>
      </div>
    </div>
  `;
}

const tourList = document.querySelector("#tourList");
tourList.innerHTML = items.map(cardHTML).join("");

const savedCount = document.querySelector("#savedCount");
const countIncludesLabel = savedCount.textContent.includes("Saved:");
let saved = 0;

// Save or unsave an item and update the count.
tourList.addEventListener("click", (event) => {
  const button = event.target.closest(".save-btn");

  if (!button) {
    return;
  }

  const isSaved = button.classList.toggle("is-saved");

  if (isSaved) {
    button.textContent = "Saved";
    saved = saved + 1;
  } else {
    button.textContent = "Save";
    saved = saved - 1;
  }

  button.setAttribute("aria-pressed", isSaved);

  if (countIncludesLabel) {
    savedCount.textContent = `Saved: ${saved}`;
  } else {
    savedCount.textContent = saved;
  }
});