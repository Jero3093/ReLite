import { docId } from "./docId.js";

export const updateElement = ({ id, data }) => {
  const element = docId(id);
  element.innerHTML = data;
};
