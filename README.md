# Recursos UCI HUVM

Aplicación web estática de consulta rápida a pie de cama para los profesionales de la Unidad de Cuidados Intensivos del Hospital Universitario Virgen Macarena (Sevilla).

## Módulos principales

- **Objetivos asistenciales**: objetivos de Enfermería y objetivos/tareas TCAE (2026).
- **Escalas de analgosedación**: RASS, EVA/ESCID y CAM-ICU con calculadoras.
- **Fármacos**:
  - Protocolo de fármacos con buscador, filtro A–Z, fichas originales y calculadoras de dosis.
  - Comparador de compatibilidad en Y.
  - *¿Periférica o central?* (riesgo venoso por dilución según pH, osmolaridad y carácter vesicante).
  - Antibióticos en perfusión intravenosa.
- **Dispositivos respiratorios**: guía rápida de material y montaje (capnografía, ONAF, VMNI, VMI, nebulización y traslados).
- **Limpieza y preparación**: limpieza del box y preparación para el siguiente ingreso.
- **ECMO**: cuidados, revisión del turno, incidencias, emergencias, máquinas, traslado y calculadora PAFI.
- **TCRR**: terapias continuas de reemplazo renal (HDFVVC con citrato en PRISMAFLEX).
- **Insulinización**: protocolo de insulina intravenosa con calculadora de ajuste.
- **Nutrición enteral**: cuidados, complicaciones, test de disfagia y minivademécum.
- **Teléfonos** y **Contenidos del Drive** de la unidad.

## Estructura del proyecto

- `index.html`: aplicación principal (portada, buscador global y módulos integrados).
- `manifest.webmanifest`: manifiesto para instalación como acceso directo / app web.
- `dispositivos-respiratorios.html` y `dispositivos-data.js`: guía de dispositivos respiratorios.
- `ecmo.js`, `ecmo.css` y `ecmo-data.js`: módulo de ECMO.
- `via.js` y `via-data.js`: módulo *¿Periférica o central?*.
- `assets/`: imágenes de referencia de las páginas originales del protocolo, iconos y esquemas.
- `documentos/`: protocolos y hojas de registro en PDF (ECMO).

## Uso y publicación

Abre `index.html` en un navegador. Al ser una web estática, puede publicarse directamente en GitHub Pages, Netlify, Cloudflare Pages o cualquier servidor web.

## Criterio documental

Los contenidos clínicos proceden de los protocolos y documentos proporcionados por la unidad. No se corrigen automáticamente dosis, unidades ni tablas. Las discrepancias detectadas se señalan como avisos y los documentos o páginas originales quedan disponibles para comprobación visual.
