import { docId } from "./src/lib/docId.js";
import layout from "./src/layout/layout.js";
import metadata from "./src/components/metadata.js";

const body = docId("body");
const head = docId("head");

const loadRoot = () => {
  const metaElements = metadata({ title: "ReLite" });
  const bodyLayout = layout();

  head.innerHTML = metaElements;
  body.innerHTML = bodyLayout;
};

window.onload = loadRoot();
