(function () {
  const GEOCODING_ENDPOINT = "https://geocoding-api.open-meteo.com/v1/search";
  const FORECAST_ENDPOINT = "https://api.open-meteo.com/v1/forecast";

  async function fetchJson(url, signal) {
    const response = await fetch(url, { signal });
    const data = await response.json();

    if (!response.ok || data.error) {
      throw new Error(data.reason || "Услугата за времето временно не е достъпна.");
    }

    return data;
  }

  async function getCityWeather(cityName, { signal } = {}) {
    const geocodingUrl = new URL(GEOCODING_ENDPOINT);
    geocodingUrl.searchParams.set("name", cityName.trim());
    geocodingUrl.searchParams.set("count", "5");
    geocodingUrl.searchParams.set("language", "bg");
    geocodingUrl.searchParams.set("format", "json");

    const geocoding = await fetchJson(geocodingUrl, signal);
    if (!Array.isArray(geocoding.results) || geocoding.results.length === 0) {
      throw new Error(`Не открих град „${cityName}“. Провери името и опитай отново.`);
    }

    const city = geocoding.results[0];
    const forecastUrl = new URL(FORECAST_ENDPOINT);
    forecastUrl.searchParams.set("latitude", city.latitude);
    forecastUrl.searchParams.set("longitude", city.longitude);
    forecastUrl.searchParams.set("current", "temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,is_day");
    forecastUrl.searchParams.set("daily", "temperature_2m_min,temperature_2m_max");
    forecastUrl.searchParams.set("temperature_unit", "celsius");
    forecastUrl.searchParams.set("wind_speed_unit", "kmh");
    forecastUrl.searchParams.set("timezone", "auto");
    forecastUrl.searchParams.set("forecast_days", "1");

    const forecast = await fetchJson(forecastUrl, signal);
    return { city, forecast };
  }

  window.openMeteoApi = { getCityWeather };
})();
