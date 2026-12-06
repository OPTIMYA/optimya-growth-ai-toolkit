# OPTIMYA Growth AI Toolkit

[Español](README.es.md) · [Roadmap / Hoja de ruta](docs/ROADMAP.md)

Calculate conversion and cost per acquisition from synthetic campaign data and export a Markdown report.

## Run locally

Requires Node.js 26 LTS or newer. From this repo:

```sh
node src/cli.js examples/campaigns.json report.md
node --test
```

The output file must be new. Input fields: `campaign`, `visits`, `conversions`, `spendMinor`, `currency`.
Visits, conversions and spendMinor are nonnegative safe integers. Spend and CPA use the entered currency's minor units. Zero visits or zero conversions produce an unavailable rate or CPA, respectively.

`src/cli.js` handles files and errors. `src/core.js` validates input and generates the result. Examples are synthetic. Licensing is pending an owner decision before public distribution.
