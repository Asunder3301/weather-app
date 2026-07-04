import { Conversions } from "./conversions.js";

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

  static rerenderTemps(elementClass, temps) {
    const elements = document.getElementsByClassName(elementClass);

    elements.forEach((element, index) => {
      element.textContent = temps[index];
    });
  }

  static #createDayColumn(day, temperature, description, wind) {
    const column = document.createElement("div");
    column.classList.add("day");

    column.appendChild(ForecastRenderer.#createElement("h2", day));

    const temp = ForecastRenderer.#createElement("h1", `${temperature}&deg;C`);
    temp.classList.add("temp");
    column.appendChild(temp);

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

class Features {
  static render(containerId, elementClass, temps, unit, location) {
    const container = document.getElementById(containerId);
    if (!container) {
      throw new Error("Container not found");
    }

    const btn = Features.#createElement("button", `&deg;${unit}`, "units");
    EventBinder.bindButtonClick(btn, elementClass, temps, unit);
    container.appendChild(btn);

    container.appendChild(Features.#createElement("h2", location, "location"));
  }

  static #createElement(elementType, text, elementId) {
    const element = document.createElement(elementType);
    element.textContent = text;
    element.id = elementId;

    return element;
  }
}

class EventBinder {
  static bindButtonClick(element, elementClass, temps, unit) {
    element.addEventListener("click", () => {
      const convertedTemps = Conversions.handleTemps(temps, unit);
      ForecastRenderer.rerenderTemps(elementClass, convertedTemps);
    });
  }
}

export { ForecastRenderer, Features };
