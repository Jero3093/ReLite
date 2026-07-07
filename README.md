# ReLite

**ReLite** es una versión ligera (*lite*) de React, en una etapa muy temprana de desarrollo (**v0.1**). Por ahora es un mini "framework" hecho con JavaScript puro (ES Modules nativos, sin build ni dependencias externas) que renderiza componentes como *template strings* y los inyecta en el DOM vía `innerHTML`.

> ⚠️ **Estado del proyecto**: en desarrollo activo. La API puede cambiar en cualquier momento y todavía no existe reconciliación tipo Virtual DOM: cada actualización de estado reemplaza el `innerHTML` del elemento afectado.

## 📁 Estructura actual del proyecto

```
.
├── index.html
├── main.js
├── styles.css
└── src/
    ├── lib/
    │   ├── docId.js          # helpers de DOM (getElementById, listeners)
    │   └── updateElement.js  # actualiza el contenido de un elemento por id
    ├── layout/
    │   └── layout.js         # arma el layout general (nav + home)
    ├── components/
    │   ├── metadata.js       # genera el <head> (meta tags, title, css)
    │   └── nav.js            # barra de navegación con el logo
    ├── assets/
    │   └── svg.js            # icono de ReLite en formato SVG string
    └── app/
        └── home/
            └── home.js       # vista de ejemplo (contador)
```

## 🧠 Cómo funciona hoy

1. `index.html` carga `main.js` como módulo (`type="module"`), sin bundler.
2. `main.js` obtiene las referencias a `<head>` y `<body>` con `docId`, arma el `<head>` con `metadata()` y renderiza todo el `<body>` con `layout()`.
3. Cada "componente" (`nav`, `home`, `layout`) es simplemente una función que devuelve un string de HTML.
4. Los eventos (como los botones del contador) se enlazan manualmente después del render usando `docListener`, con un pequeño `setTimeout` para asegurar que el DOM ya exista.
5. Cuando cambia el estado (por ejemplo, el contador), se llama a `updateElement` para reemplazar el `innerHTML` del nodo afectado, en vez de re-renderizar todo el árbol.

## 🧩 Utilidades principales (`src/lib`)

| Función        | Descripción                                                        |
|-----------------|---------------------------------------------------------------------|
| `docId(id)`     | Atajo de `document.getElementById(id)`                              |
| `docListener({ id, action })` | Agrega un listener de `click` a un elemento por id             |
| `updateElement({ id, data })` | Reemplaza el `innerHTML` de un elemento por id con `data`       |

## 🚀 Ejemplo actual: contador (`home.js`)

```js
export default function home() {
  let counter = 0;

  setTimeout(() => {
    function plusCounter() {
      counter++;
      updateElement({ id: "counterSpan", data: counter });
    }
    // ...
    docListener({ id: "plusBtn", action: () => plusCounter() });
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
```

Este componente muestra el patrón que se usará como base: **render → bind de eventos → actualización manual del DOM**.

## ▶️ Cómo correrlo localmente

Al no usar bundler todavía, basta con servir la carpeta con cualquier servidor estático (los módulos ES nativos requieren `http://`, no funcionan con `file://`):

```bash
npx serve .
# o
python3 -m http.server
```

Luego abre `index.html` desde el servidor local en el navegador.

## 🗺️ Roadmap (próximos pasos)

- [ ] Reemplazar el `innerHTML` completo por un **diffing** básico de Virtual DOM.
- [ ] Sistema de estado más robusto (evitar el `setTimeout` para el bind de eventos).
- [ ] Soporte de props/composición entre componentes.
- [ ] Router simple para múltiples vistas.
- [ ] Posibles hooks básicos (`useState`, `useEffect`) sobre esta base.
- [ ] Bundler/build opcional para producción.

## 🤝 Contribuir

Este proyecto está en una fase muy inicial, así que cualquier sugerencia sobre la arquitectura es bienvenida.

1. Haz un fork del repositorio.
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`).
3. Haz commit de tus cambios.
4. Abre un Pull Request describiendo los cambios propuestos.

## 📄 Licencia

Este proyecto está licenciado bajo la licencia MIT. Consulta el archivo `LICENSE` para más detalles.