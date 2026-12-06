# OPTIMYA Growth AI Toolkit

[English](README.md) · [Hoja de ruta](docs/ROADMAP.md)

Calcula conversión y costo por adquisición a partir de campañas sintéticas y exporta un informe Markdown.

## Cómo probarlo

Requiere Node.js 26 LTS o posterior. Desde este repositorio:

```sh
node src/cli.js examples/campaigns.json report.md
node --test
```

El archivo de salida debe ser nuevo. Campos de entrada: `campaign`, `visits`, `conversions`, `spendMinor`, `currency`.
Las visitas, conversiones y el gasto en unidades menores son enteros no negativos. El gasto y el CPA usan unidades menores de la moneda indicada. Cero visitas o cero conversiones dejan sin dato la tasa o el CPA, respectivamente.

`src/cli.js` maneja archivos y errores. `src/core.js` valida los datos y genera el resultado. Los ejemplos son sintéticos. La licencia queda pendiente de decisión antes de distribuir el proyecto.
