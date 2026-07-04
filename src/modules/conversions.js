export class Conversions {
  static handleTemps(temps, currentUnit) {
    return temps.map((temp) => {
      if (currentUnit === "C") {
        return `${((temp * 9) / 5 + 32).toFixed(1)}F`;
      } else {
        return `${(((temp - 32) * 5) / 9).toFixed(1)}C`;
      }
    });
  }
}
