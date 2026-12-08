# DAVID #21 RACING · Maqueta web oficial

Maqueta navegable de la web oficial de David #21 Racing: campaña de financiación **Corre con David #21**, club de fans **Team 21** y panel de gestión.

**Ver la maqueta:** https://david21motogp.github.io/web_david_team_21/

## Qué es
- Sitio estático (HTML + CSS + JS, sin dependencias) con rutas `#/…`, compatible con GitHub Pages.
- Todas las secciones del menú son navegables: inicio, piloto, competición, actualidad, campaña (con pago **simulado**), Team 21 (registro, carnet, área privada), patrocinadores, proyecto social, tienda (carrito), contacto, textos legales y panel de administración.
- Los datos son **ficticios**. Las marcas amarillas (`.ph`) señalan lo que hay que sustituir por los datos reales, y los recuadros «🛠 Cómo funcionará» explican el comportamiento en producción. Se pueden ocultar desde la barra inferior.
- El estado de la demo (aportaciones, socio, carrito) se guarda en `localStorage`; el botón «Reiniciar demo» lo borra.
- `#/guia` contiene el mapa de todas las pantallas, con la fase de desarrollo de cada una.

## Estructura
```
index.html      cabecera, pie, modal, banner de cookies
css/estilos.css identidad visual Team 21 (azul racing, rosa casco, rojo, asfalto)
js/data.js      TODOS los datos de ejemplo (sustituir por los reales)
js/app.js       router y pantallas
img/            fotos optimizadas a partir de Assets/Images
```

## Ver en local
```bash
python3 -m http.server 8767
```
Después abre http://localhost:8767

Tras cambiar el CSS o el JS, sube el `?v=` de `index.html` para evitar la caché.
