# Източници и инструменти

INFORCE портфолиото е статичен HTML/CSS/JavaScript сайт с обща навигация, интерактивен учебен план в `localStorage`, Food.app с TheMealDB API и Weather.app с Open-Meteo API.

## Инструменти

- Редактор/среда: Codex.
- Браузър: необходим за отваряне и ръчна проверка на статичния сайт.
- Хостинг: Vercel Drop за production deployment на статичните файлове.
- HTML5, CSS3 и JavaScript: използвани директно, без външни библиотеки или зависимости.
- TheMealDB: публичен API за търсене на рецепти, използван от Food.app.
- Open-Meteo: публични Geocoding и Forecast API за търсене на град и прогноза за Weather.app.

## AI помощ

Codex е използван за:

- генериране и структуриране на HTML, CSS и JavaScript;
- реализиране и преглед на функционалностите;
- подготовка на документацията.

## Документация и уеб източници

- [TheMealDB API documentation](https://www.themealdb.com/api.php) — V1 endpoint `search.php?s=` за търсене на ястие по име.
- [TheMealDB sample search response](https://www.themealdb.com/api/json/v1/1/search.php?s=chicken) — пример за полетата за снимка, име, категория и инструкции.
- [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api) — намиране на координати по име на град.
- [Open-Meteo Forecast API](https://open-meteo.com/en/docs) — текущи метеорологични показатели и дневни минимални/максимални температури в Целзий.

Food.app и Weather.app използват публични endpoint-и без API ключове.

## Потвърждение на кандидата

Ръчно тествах всички функционалности на проекта. Прегледах кода и функционалностите, създадени от codex.ai, и съм наясно какво е създадено и как работи.

## Как се проверяват резултатите

Проверих връзките между HTML, CSS и JavaScript, синтаксиса на всички JavaScript файлове, страниците и основните интеракции. `TESTS.md` описва изпълнените браузърни сценарии, проверки за тесен екран и потвърждението на кандидата за ръчното тестване и прегледа на кода.
