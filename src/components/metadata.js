export default function metadata({ title }) {
  return `
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description"
        content="Esta es una version lite de react, que consiste en no usar dependencias o paquetes que relenticen la ejecucion de la aplicacion.">
    <meta name="keywords" content="react web page">
    <link rel="stylesheet" href="../../styles.css">
    <link rel="shortcut icon" href="./src/assets/favicon.ico" type="image/x-icon">
    <title>${title}</title>
    `;
}
