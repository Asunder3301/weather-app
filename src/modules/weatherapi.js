export class WeatherAPI {
  static async #fetchForecast(searchTerm) {
    const response = await fetch(
      `https://api.weatherbit.io/v2.0/forecast/daily?days=7&key=70fd83f3ecc44da98d7f9a5da2fc3b12&city=${searchTerm}`
    );
    const data = await response.json();

    return data;
  }
}
