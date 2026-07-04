import "./styles.css";
import "./modern-normalize.css";
import { WeatherAPI } from "./modules/weatherapi.js";
import { Features, ForecastRenderer } from "./modules/dom.js";

const weatherState = { unit: "C" };

async function loadWeather(location) {
  const container = document.getElementById("container");
  const features = document.getElementById("features");

  //Check to ensure elements exist in the DOM
  if (container && features) {
    container.replaceChildren();
    features.replaceChildren();
  }

  //Fetch data (always returns Celsius numbers from API)
  const days = await WeatherAPI.getDates(location);
  const temps = await WeatherAPI.getTemperatures(location);
  const descriptions = await WeatherAPI.getDescriptions(location);
  const winds = await WeatherAPI.getWinds(location);

  //Reset the global state back to C to match API data
  weatherState.unit = "C";

  //Render the new elements
  ForecastRenderer.render("container", days, temps, descriptions, winds);
  Features.render("features", ".temp", temps, weatherState, location);
}

//Render default
await loadWeather("Nashville, TN");

const input = document.querySelector("input");
const btn = document.getElementById("search");

//Search button listener
btn.addEventListener("click", async () => {
  const locationName = input.value.trim();
  if (locationName !== "") {
    await loadWeather(locationName);
  }
});
