const search = document.getElementById("componentSearch");
const filter = document.getElementById("componentFilter");
const suggestions = document.getElementById("suggestions");
const noResults = document.getElementById("noResults");

const cards = [...document.querySelectorAll(".search-card")];

let currentSuggestions = [];

function normalize(text) {
  return text.toLowerCase().trim();
}

function searchComponents() {
  const word = normalize(search.value);
  const category = filter.value;

  suggestions.innerHTML = "";
  currentSuggestions = [];

  if (word === "") {
    suggestions.hidden = true;
    noResults.hidden = true;
    return;
  }

  const results = cards.filter((card) => {
    const matchesText = normalize(card.textContent).includes(word);

    const matchesCategory =
      category === "all" || card.dataset.category === category;

    return matchesText && matchesCategory;
  });

  currentSuggestions = results.slice(0, 8);

  if (currentSuggestions.length === 0) {
    suggestions.hidden = true;
    noResults.hidden = false;
    return;
  }

  noResults.hidden = true;
  suggestions.hidden = false;

  currentSuggestions.forEach((card, index) => {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "suggestion-item";
    button.dataset.index = index;

    const title = document.createElement("span");
    title.className = "suggestion-title";
    title.textContent = card.querySelector("h3")?.textContent || "Result";

    const description = document.createElement("span");
    description.className = "suggestion-description";
    description.textContent = card.querySelector("p")?.textContent || "";

    button.append(title, description);
    suggestions.appendChild(button);
  });
}

function goToCard(card) {
  if (!card) return;

  cards.forEach((item) => item.classList.remove("found"));

  card.classList.add("found");

  suggestions.hidden = true;
  noResults.hidden = true;

  search.value = card.querySelector("h3")?.textContent || "";

  card.scrollIntoView({
    behavior: "smooth",
    block: "center",
  });
}

suggestions.addEventListener("click", function (event) {
  const button = event.target.closest(".suggestion-item");

  if (!button) return;

  const index = Number(button.dataset.index);

  goToCard(currentSuggestions[index]);
});

search.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    event.preventDefault();

    if (currentSuggestions.length > 0) {
      goToCard(currentSuggestions[0]);
    }
  }

  if (event.key === "Escape") {
    suggestions.hidden = true;
  }
});

search.addEventListener("input", searchComponents);

filter.addEventListener("change", searchComponents);

document.addEventListener("click", function (event) {
  if (!event.target.closest(".search-box")) {
    suggestions.hidden = true;
  }
});
