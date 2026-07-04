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
    const elements = document.querySelectorAll(elementClass);
    elements.forEach((element, index) => {
      element.textContent = temps[index];
    });
  }

  static #createDayColumn(day, temperature, description, wind) {
    const column = document.createElement("div");
    column.classList.add("day");

    column.appendChild(ForecastRenderer.#createElement("h2", day));

    // Initial render always displays default Celsius format
    const temp = ForecastRenderer.#createElement("h1", `${temperature}C`);
    temp.classList.add("temp");
    column.appendChild(temp);

    column.appendChild(ForecastRenderer.#createElement("p", description));
    column.appendChild(ForecastRenderer.#createElement("p", `${wind}m/s`));

    return column;
  }

  static #createElement(elementType, text) {
    const element = document.createElement(elementType);
    element.textContent = text;
    return element;
  }
}

class Features {
  static render(containerId, elementClass, temps, state, location) {
    const container = document.getElementById(containerId);
    if (!container) {
      throw new Error("Container not found");
    }

    // Label with current unit state
    const btn = Features.#createElement("button", state.unit, "units");
    EventBinder.bindButtonClick(btn, elementClass, temps, state);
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
  static bindButtonClick(element, elementClass, temps, state) {
    element.addEventListener("click", () => {
      //Get the converted strings
      const convertedTemps = Conversions.handleTemps(temps, state.unit);

      //Render them to the screen
      ForecastRenderer.rerenderTemps(elementClass, convertedTemps);

      //Save raw numbers back into the temps array for the next click
      convertedTemps.forEach((str, index) => {
        temps[index] = parseFloat(str);
      });

      //Toggle state
      state.unit = state.unit === "C" ? "F" : "C";
      element.textContent = state.unit;
    });
  }
}

export { ForecastRenderer, Features };
