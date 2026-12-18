# Frontend — Automatiza360

Landing en React 19 + Vite. Instrucciones generales en el [README principal](../README.md).

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
npm run lint
```

## Dónde cambiar cada cosa

| Quiero cambiar… | Archivo |
|---|---|
| Colores, tamaños de letra, espaciados | `src/styles/variables.css` |
| Textos, métricas, FAQ, casos de uso | `src/data/content.js` |
| Orden de las secciones | `src/App.jsx` |
| Una sección concreta | `src/components/sections/` |
| Botones, tarjetas, iconos reutilizables | `src/components/ui/` |
| Validación del formulario | `src/utils/validateLead.js` |
| Llamada al backend | `src/api/leads.js` (URL en `VITE_API_URL`) |
