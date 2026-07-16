# TaxDown · Beckham — Panel local de diagramas

Panel Flask que muestra, en una única página, los tres diagramas de diseño
del proyecto Beckham: flujo del bot, flujo de n8n y modelo entidad-relación.

## Arranque rápido (macOS)

```bash
cd taxdown-beckham-dashboard
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python app.py
```

Abrir en el navegador: **http://127.0.0.1:5000**

Detener: `Ctrl + C` en la terminal.
Reiniciar: `source venv/bin/activate` (si no está ya activo) y `python app.py` de nuevo.

## Actualizar los diagramas

Sustituye estos archivos por sus versiones nuevas (mismos nombres exactos)
y recarga el navegador — no hace falta tocar nada más:

```
static/diagrams/flujo_bot_beckham.html
static/diagrams/n8n_beckham_conceptual.html
static/diagrams/modelo_er_beckham.html
static/diagrams/comparador_form.png
static/diagrams/comparador_result.png
```

Ver el documento de chat / entrega original para la explicación completa
de la estructura, cada archivo y por qué se usan iframes.
