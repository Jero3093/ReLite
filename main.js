import { docId } from "./src/lib/docId.js";
import layout from "./src/layout/layout.js";
import metadata from "./src/components/metadata.js";

const body = docId("body");
const head = docId("head");

const loadRoot = () => {
  head.innerHTML = metadata({ title: "ReLite" });
  body.innerHTML = layout();
};

window.onload = loadRoot();
