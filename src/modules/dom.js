export class ForecastRenderer {
  static render(containerId, days, temps, descs, windArray) {
    const container = document.getElementById(containerId);
    if (!container) {
      throw new Error("Container not found");
    }

    days.forEach((day, index) => {
      container.appendChild(
        ForecastRenderer.#createDayColumn(
          day,
          temps[index],
          descs[index],
          windArray[index]
        )
      );
    });
  }
}
