export class Conversions {
  static handleTemps(temps, unit) {
    return temps.map((temp) => {
      if (unit === "C") {
        return `${((temp * 9) / 5 + 32).toFixed(1)}F`;
      } else if (unit === "F") {
        return `${(((temp - 32) * 5) / 9).toFixed(1)}C`;
      }
    });
  }
}
