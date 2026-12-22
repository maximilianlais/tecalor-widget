# tecalor-widget

Ein vis-2-Widget für Tecalor-Wärmepumpen zur Anzeige und Steuerung von Betriebsart sowie Soll- und Isttemperatur.

## Entwicklung

```bash
npm --prefix src-widgets-ts install
npm start
npm run build
```

Der Entwicklungsserver läuft standardmäßig auf Port `4173`.

## vis-2-Konfiguration

Das Widget ist in `io-package.json` als Modul-Widget registriert:

- Widget-Set: `tecalorWidget`
- Widget-Komponente: `TecalorHeatPumpWidget`
- Build-Ausgabe: `widgets/tecalor/customWidgets.js`
