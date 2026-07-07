import home from "../app/home/home.js";
import nav from "../components/nav.js";

export default function layout() {
  return `
    <main class="mainContainer">
      ${nav()}
      ${home()}
    </main>
    `;
}
