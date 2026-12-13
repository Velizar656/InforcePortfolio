const SEARCH_ENDPOINT = "https://www.themealdb.com/api/json/v1/1/search.php";

(function () {
  async function searchMeals(query, { signal } = {}) {
    const url = new URL(SEARCH_ENDPOINT);
    url.searchParams.set("s", query.trim());

    const response = await fetch(url, { signal });
    if (!response.ok) {
      throw new Error("Неуспешна връзка с услугата за рецепти. Опитай отново.");
    }

    const data = await response.json();
    return Array.isArray(data.meals) ? data.meals.slice(0, 5) : [];
  }

  window.mealDbApi = { searchMeals };
})();
