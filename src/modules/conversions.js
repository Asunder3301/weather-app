export class Conversions {
  static handleTemps(temps, unit) {
    if (unit === "&deg;C") {
      temps.forEach((temp, index, arr) => {
        arr[index] = temp * (9 / 5) + 32 + "&deg;F";
      });

      return temps;
    } else {
      temps.forEach((temp, index, arr) => {
        arr[index] = temp * (5 / 9) - 32 + "&deg;C";
      });

      return temps;
    }
  }
}
