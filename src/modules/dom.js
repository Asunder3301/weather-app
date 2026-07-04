class ForecastRenderer {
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

  static #createDayColumn(day, temperature, description, wind) {
    const column = document.createElement("div");
    column.classList.add("day");

    column.appendChild(ForecastRenderer.#createElement("h2", day));
    column.appendChild(
      ForecastRenderer.#createElement("h1", `${temperature}&deg;C`)
    );
    column.appendChild(ForecastRenderer.#createElement("p", description));
    column.appendChild(ForecastRenderer.#createElement("p", `${wind}&#13223;`));

    return column;
  }

  static #createElement(elementType, text) {
    const element = document.createElement(elementType);
    element.textContent = text;

    return element;
  }
}

class Features {}

export { ForecastRenderer, Features };
