"""
TaxDown · Beckham — panel local de diagramas
=============================================
Aplicación Flask mínima que sirve, en una única página, los tres
diagramas de diseño del proyecto Beckham:

  1. Flujo del bot (agente conversacional)
  2. Flujo de n8n (diagrama conceptual)
  3. Modelo entidad-relación (Airtable)

Cada diagrama es un archivo HTML autónomo (con su propio CSS embebido).
Para evitar que sus estilos choquen entre sí al vivir en la misma página,
se incrustan mediante <iframe>, cada uno cargando su archivo original sin
modificarlo. Flask solo necesita una ruta: la página principal ("/").
Los tres HTML y las dos imágenes del comparador se sirven automáticamente
como archivos estáticos desde static/diagrams/.

Ejecutar:  python app.py
Abrir:     http://127.0.0.1:5000
Detener:   Ctrl + C en la terminal
"""

from flask import Flask, render_template

app = Flask(__name__)


@app.route("/")
def index():
    """Página única con los tres diagramas incrustados."""
    return render_template("index.html")


if __name__ == "__main__":
    # debug=True: recarga automática al guardar cambios y muestra errores
    # detallados en el navegador. Desactívalo (False) si algún día despliegas
    # esto fuera de tu máquina local.
    app.run(host="127.0.0.1", port=5000, debug=True)
