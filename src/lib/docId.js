export const docId = (id) => {
  return document.getElementById(id);
};

export const docListener = ({ id, action }) => {
  return document.getElementById(id).addEventListener("click", () => action());
};
