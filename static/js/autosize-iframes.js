/**
 * Ajusta automáticamente la altura de cada <iframe> al alto real de su
 * contenido, para que no aparezca una barra de scroll dentro del iframe
 * ni quede espacio vacío de sobra.
 *
 * Funciona porque los iframes cargan archivos servidos por el mismo
 * origen (http://127.0.0.1:5000/static/...), así que se puede leer
 * iframe.contentDocument sin restricciones de "cross-origin".
 *
 * Si en el futuro los diagramas HTML crecen o se rediseñan, esta
 * función se adapta sola: no hace falta tocar ningún píxel a mano.
 */
function autosizeIframe(iframe) {
  try {
    const doc = iframe.contentDocument || iframe.contentWindow.document;
    const height = Math.max(
      doc.documentElement.scrollHeight,
      doc.body ? doc.body.scrollHeight : 0
    );
    if (height > 0) {
      iframe.style.height = (height + 24) + "px"; // pequeño margen de seguridad
    }
  } catch (err) {
    // Si por algún motivo no se puede leer el documento interno,
    // se deja la altura por defecto definida en style.css.
    console.warn("No se pudo autoajustar el iframe:", iframe.title, err);
  }
}

function initAutosize() {
  const iframes = document.querySelectorAll(".iframe-wrap iframe");
  iframes.forEach((iframe) => {
    iframe.addEventListener("load", () => {
      autosizeIframe(iframe);
      // Los diagramas cargan imágenes (capturas del comparador) que
      // pueden terminar de renderizar un instante después del "load";
      // se reintenta una vez más para capturar el alto final correcto.
      setTimeout(() => autosizeIframe(iframe), 400);
    });
  });
}

document.addEventListener("DOMContentLoaded", initAutosize);
