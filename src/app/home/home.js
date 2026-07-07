import { docId, docListener } from "../../lib/docId.js";
import { updateElement } from "../../lib/updateElement.js";

export default function home() {
  let counter = 0;

  setTimeout(() => {
    function plusCounter() {
      counter++;
      updateElement({ id: "counterSpan", data: counter });
    }
    function minusCounter() {
      counter--;
      updateElement({ id: "counterSpan", data: counter });
    }

    const plusBtn = docListener({ id: "plusBtn", action: () => plusCounter() });
    const minusBtn = docListener({
      id: "minusBtn",
      action: () => minusCounter(),
    });
  }, 50);

  return `
    <section class="counterContainer">
        <h3>Prueba de Contador</h3>
        <span id="counterSpan">${counter}</span>
        <button id="plusBtn">Incrementar</button>
        <button id="minusBtn">Decrementar</button>
    </section>
  `;
}
