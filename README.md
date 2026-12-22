# tecalor-widget

Ein vis-2-Widget für Tecalor-Wärmepumpen. Das Widget zeigt Temperaturen, Volumenstrom, elektrische Leistung, COP und
Statusmeldungen an und ermöglicht das Schreiben von Warmwasser-Solltemperatur, Heizkreis-Solltemperatur und Betriebsart.

## Widget konfigurieren

Füge in vis-2 das Widget **Tecalor-Wärmepumpe** hinzu und wähle für jeden Eintrag im Abschnitt **Daten** die passende
ioBroker-State-ID aus. Alle Datenpunkte sind optional; nicht konfigurierte oder nicht numerische Messwerte werden als
„–“ angezeigt.

| Eintrag | Verwendung |
| --- | --- |
| Betriebsart | Anzeige und Schreiben der Betriebsart |
| Warmwasser-Isttemperatur | Anzeige in °C |
| Warmwasser-Solltemperatur | Anzeige und Einstellen in °C |
| Heiztemperatur aktuell | Anzeige in °C |
| Heiztemperatur-Sollwert | Anzeige und Einstellen in °C |
| Vorlauftemperatur / Rücklauftemperatur | COP-Berechnung und Anzeige in °C |
| Volumenstrom | COP-Berechnung und Anzeige in l/min |
| Elektrische Leistung | COP-Berechnung und Anzeige in kW |
| Filterwechsel | Warnung, wenn der State `true` ist |
| Ofenkontakt | Warnung, wenn der State `false` ist |
| Fehlercode | Anzeige eines nicht-leeren Fehlercodes außer `0` |

Die drei Einstellfelder schreiben nur im vis-2-Laufzeitmodus in die jeweils zugewiesene State-ID. Die Betriebsart wird
als Text geschrieben; Solltemperaturen werden als Zahlen geschrieben.

Der angezeigte COP ist eine Näherung für Wasser:

`COP = (0,0697 × Volumenstrom [l/min] × (Vorlauf [°C] − Rücklauf [°C])) / elektrische Leistung [kW]`

Ist ein Eingang ungültig, die elektrische Leistung nicht positiv oder der Vorlauf nicht wärmer als der Rücklauf, wird
kein COP angezeigt.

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
