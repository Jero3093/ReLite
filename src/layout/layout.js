import home from "../app/home/home.js";

export default function layout() {
  return `
    <main>
      <h1>Hello World from ReLite V0.1</h1>
      ${home()}
    </main>
    `;
}
