import { format } from "date-fns";
import { parseISO } from "date-fns";
import { enUS } from "date-fns/locale";

export class WeatherAPI {
  static async #fetchForecast(searchTerm) {
    try {
      const response = await fetch(
        `https://api.weatherbit.io/v2.0/forecast/daily?days=7&key=70fd83f3ecc44da98d7f9a5da2fc3b12&city=${searchTerm}`
      );

      if (response.status === 204) {
        alert("Enter location in City,State or City,Country format");
        return;
      }
      if (response.status !== 200) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.log("Error fetching forecast: ", error);
    }

    return null;
  }

  static async getLocation(searchTerm) {
    const forecastObj = await this.#fetchForecast(searchTerm);
    const city = forecastObj["city_name"];
    const country = forecastObj["country_code"];

    return `${city}, ${country}`;
  }

  static async getDates(searchTerm) {
    const forecastObj = await this.#fetchForecast(searchTerm);
    const data = forecastObj.data;
    let dates = [];

    data.forEach((Obj) => {
      const localDate = parseISO(Obj["valid_date"], "yyyy-MM-dd", new Date());
      dates.push(format(new Date(localDate), "EEE", { locale: enUS }));
    });

    return dates;
  }

  static async getTemperatures(searchTerm) {
    const forecastObj = await this.#fetchForecast(searchTerm);
    const data = forecastObj.data;
    const temps = [];

    data.forEach((Obj) => {
      temps.push(Obj.temp);
    });

    return temps;
  }

  static async getDescriptions(searchTerm) {
    const forecastObj = await this.#fetchForecast(searchTerm);
    const data = forecastObj.data;
    const descs = [];

    data.forEach((Obj) => {
      descs.push(Obj.weather.description);
    });

    return descs;
  }

  static async getWinds(searchTerm) {
    const forecastObj = await this.#fetchForecast(searchTerm);
    const data = forecastObj.data;
    const winds = [];

    data.forEach((Obj) => {
      winds.push(Obj["wind_spd"]);
    });

    return winds;
  }
}
