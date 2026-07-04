export class Conversions {
  static handleTemps(temps, unit) {
    if (unit === "C") {
      temps.forEach((temp, index, arr) => {
        arr[index] = temp * (9 / 5) + 32 + "F";
      });

      return temps;
    } else {
      temps.forEach((temp, index, arr) => {
        arr[index] = temp * (5 / 9) - 32 + "C";
      });

      return temps;
    }
  }
}
