import { docId, docListener } from "../../lib/docId.js";
import { listener } from "../../lib/listener.js";

export default function home() {
  let counter = 0;

  setTimeout(() => {
    const counterSpan = docId("counterSpan");

    function plusCounter() {
      counter++;
      counterSpan.innerHTML = counter;
    }
    function minusCounter() {
      counter--;
      counterSpan.innerHTML = counter;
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
