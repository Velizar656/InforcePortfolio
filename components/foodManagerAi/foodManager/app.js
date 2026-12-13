const form = document.querySelector("#food-search-form");
const queryInput = document.querySelector("#food-query");
const refreshButton = document.querySelector("#food-refresh");
const statusMessage = document.querySelector("#food-status");
const resultsContainer = document.querySelector("#meal-results");

let activeRequest;

function setStatus(message, state = "") {
  statusMessage.textContent = message;
  statusMessage.dataset.state = state;
}

function createMealCard(meal) {
  const card = document.createElement("article");
  card.className = "meal-card";

  const image = document.createElement("img");
  image.className = "meal-image";
  image.src = meal.strMealThumb || "";
  image.alt = meal.strMeal ? `Снимка на ${meal.strMeal}` : "Снимка на ястие";
  image.loading = "lazy";
  image.addEventListener("error", () => image.remove(), { once: true });

  const content = document.createElement("div");
  content.className = "meal-content";

  const category = document.createElement("p");
  category.className = "meal-category";
  category.textContent = meal.strCategory || "Категорията не е посочена";

  const title = document.createElement("h2");
  title.className = "meal-title";
  title.textContent = meal.strMeal || "Ястие без име";

  const instructions = document.createElement("details");
  instructions.className = "meal-instructions";
  const summary = document.createElement("summary");
  summary.textContent = "Инструкции за приготвяне";
  const description = document.createElement("p");
  description.textContent = meal.strInstructions || "Няма налични инструкции за това ястие.";
  instructions.append(summary, description);

  content.append(category, title, instructions);
  card.append(image, content);
  return card;
}

async function handleSearch(event) {
  event.preventDefault();
  const query = queryInput.value.trim();

  if (!query) {
    resultsContainer.replaceChildren();
    setStatus("Въведи име на храна или ястие, за да търсиш.", "error");
    queryInput.focus();
    return;
  }

  activeRequest?.abort();
  activeRequest = new AbortController();
  resultsContainer.replaceChildren();
  setStatus("Търся рецепти…", "loading");

  try {
    const meals = await window.mealDbApi.searchMeals(query, { signal: activeRequest.signal });
    if (meals.length === 0) {
      setStatus(`Не открих рецепти за „${query}“. Опитай с друго име.`, "empty");
      return;
    }

    const cards = meals.map(createMealCard);
    resultsContainer.replaceChildren(...cards);
    setStatus(`Намерени рецепти: ${meals.length} (показани са до 5).`, "success");
  } catch (error) {
    if (error.name === "AbortError") return;
    setStatus(error.message || "Възникна проблем при търсенето. Провери връзката си и опитай отново.", "error");
  }
}

function resetSearch() {
  activeRequest?.abort();
  queryInput.value = "";
  resultsContainer.replaceChildren();
  setStatus("Въведи име на ястие, за да започнеш.");
  queryInput.focus();
}

form.addEventListener("submit", handleSearch);
refreshButton.addEventListener("click", resetSearch);
