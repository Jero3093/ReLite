import { logoSvg } from "../assets/svg.js";

export default function nav() {
  return `
        <nav class="nav">
            ${logoSvg}
            <h1>ReLite - V0.1</h1>
        </nav>
    `;
}
