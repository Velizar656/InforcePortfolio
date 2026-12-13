const form = document.querySelector("#weather-search-form");
const cityInput = document.querySelector("#city-query");
const refreshButton = document.querySelector("#weather-refresh");
const statusMessage = document.querySelector("#weather-status");
const resultsContainer = document.querySelector("#weather-results");

let activeRequest;

const weatherDescriptions = {
  0: ["Ясно", "☀️"],
  1: ["Предимно ясно", "🌤️"],
  2: ["Променлива облачност", "⛅"],
  3: ["Облачно", "☁️"],
  45: ["Мъгла", "🌫️"],
  48: ["Инейна мъгла", "🌫️"],
  51: ["Слаб ръмеж", "🌦️"],
  53: ["Ръмеж", "🌦️"],
  55: ["Силен ръмеж", "🌧️"],
  56: ["Леден ръмеж", "🌧️"],
  57: ["Силен леден ръмеж", "🌧️"],
  61: ["Слаб дъжд", "🌧️"],
  63: ["Дъжд", "🌧️"],
  65: ["Силен дъжд", "🌧️"],
  66: ["Слаб леден дъжд", "🌧️"],
  67: ["Силен леден дъжд", "🌧️"],
  71: ["Слаб снеговалеж", "🌨️"],
  73: ["Снеговалеж", "🌨️"],
  75: ["Силен снеговалеж", "❄️"],
  77: ["Снежни зърна", "❄️"],
  80: ["Слаби превалявания", "🌦️"],
  81: ["Превалявания", "🌧️"],
  82: ["Силни превалявания", "🌧️"],
  85: ["Слаб снеговалеж", "🌨️"],
  86: ["Силен снеговалеж", "❄️"],
  95: ["Гръмотевична буря", "⛈️"],
  96: ["Буря с градушка", "⛈️"],
  99: ["Силна буря с градушка", "⛈️"],
};

function setStatus(message, state = "") {
  statusMessage.textContent = message;
  statusMessage.dataset.state = state;
}

function createWeatherCard(label, value, icon) {
  const card = document.createElement("article");
  card.className = "weather-metric";

  const symbol = document.createElement("span");
  symbol.className = "weather-metric-icon";
  symbol.setAttribute("aria-hidden", "true");
  symbol.textContent = icon;

  const name = document.createElement("span");
  name.className = "weather-metric-label";
  name.textContent = label;

  const metric = document.createElement("strong");
  metric.className = "weather-metric-value";
  metric.textContent = value;

  card.append(symbol, name, metric);
  return card;
}

function renderWeather(city, forecast) {
  const current = forecast.current;
  const today = forecast.daily;
  const description = weatherDescriptions[current.weather_code] || ["Променливо време", "🌡️"];
  const locationName = [city.name, city.admin1, city.country].filter(Boolean).filter((part, index, list) => list.indexOf(part) === index).join(", ");

  const panel = document.createElement("article");
  panel.className = "weather-panel";

  const heading = document.createElement("div");
  heading.className = "weather-heading";

  const location = document.createElement("div");
  const locationTitle = document.createElement("h2");
  locationTitle.className = "weather-city";
  locationTitle.textContent = locationName;
  const condition = document.createElement("p");
  condition.className = "weather-condition";
  condition.textContent = `${description[1]} ${description[0]}`;
  location.append(locationTitle, condition);

  const temperature = document.createElement("p");
  temperature.className = "weather-temperature";
  temperature.textContent = `${Math.round(current.temperature_2m)}°`;
  temperature.setAttribute("aria-label", `Текуща температура ${Math.round(current.temperature_2m)} градуса по Целзий`);
  heading.append(location, temperature);

  const metrics = document.createElement("div");
  metrics.className = "weather-metrics";
  metrics.append(
    createWeatherCard("Минимална", `${Math.round(today.temperature_2m_min[0])}°C`, "↓"),
    createWeatherCard("Максимална", `${Math.round(today.temperature_2m_max[0])}°C`, "↑"),
    createWeatherCard("Влажност", `${current.relative_humidity_2m}%`, "💧"),
    createWeatherCard("Вятър", `${Math.round(current.wind_speed_10m)} km/h`, "💨"),
  );

  const attribution = document.createElement("p");
  attribution.className = "weather-attribution";
  attribution.textContent = "Прогноза от Open-Meteo";
  panel.append(heading, metrics, attribution);
  resultsContainer.replaceChildren(panel);
}

async function handleSearch(event) {
  event.preventDefault();
  const city = cityInput.value.trim();

  if (!city) {
    resultsContainer.replaceChildren();
    setStatus("Въведи име на град, за да търсиш.", "error");
    cityInput.focus();
    return;
  }

  activeRequest?.abort();
  activeRequest = new AbortController();
  resultsContainer.replaceChildren();
  setStatus("Зареждам прогнозата…", "loading");

  try {
    const { city: location, forecast } = await window.openMeteoApi.getCityWeather(city, { signal: activeRequest.signal });
    renderWeather(location, forecast);
    setStatus("Прогнозата е обновена.", "success");
  } catch (error) {
    if (error.name === "AbortError") return;
    setStatus(error.message || "Не успях да заредя прогнозата. Провери връзката си и опитай отново.", "error");
  }
}

function resetSearch() {
  activeRequest?.abort();
  cityInput.value = "";
  resultsContainer.replaceChildren();
  setStatus("Въведи име на град, за да започнеш.");
  cityInput.focus();
}

form.addEventListener("submit", handleSearch);
refreshButton.addEventListener("click", resetSearch);
