# SchoolHub — Master Platform Planning Document

**Version:** 1.0 | **Datum:** Mai 2026 | **Status:** Living Document

---

## Inhaltsverzeichnis

1. [Vision & Ziele](#1-vision--ziele)
2. [Modulare Architektur](#2-modulare-architektur)
3. [Modul-Spezifikationen](#3-modul-spezifikationen)
4. [Modul-Pakete & Geschäftsmodell](#4-modul-pakete--geschäftsmodell)
5. [Phasen-Roadmap](#5-phasen-roadmap)
6. [Technische Architektur](#6-technische-architektur)
7. [Team-Struktur](#7-team-struktur)
8. [Risiken & Mitigationen](#8-risiken--mitigationen)
9. [Qualitätssicherung & DSGVO](#9-qualitätssicherung--dsgvo)
10. [Bundesland-Strategie](#10-bundesland-strategie)
11. [Stakeholder & Go-to-Market](#11-stakeholder--go-to-market)

---

## 1. Vision & Ziele

### Produktvision

SchoolHub ist eine modulare, DSGVO-konforme Schulplattform für den deutschsprachigen Raum. Sie verbindet alle schulischen Akteure — Schüler, Lehrer, Sekretariat, Eltern — in einem kohärenten System, das je nach Schulbedarf und Landesvorgaben konfigurierbar ist.

**Leitprinzip:** Kein Modul muss ein anderes voraussetzen — jedes liefert eigenständigen Mehrwert, entfaltet aber im Verbund sein volles Potenzial. Was eine Schule nicht braucht, sieht sie nicht.

### Nicht-Ziele (bewusst ausgeschlossen)

- Kein eigenes Videokonferenz-System (Integration via Link)
- Kein Zahlungssystem für Schulgebühren
- Kein SCORM-LMS im klassischen Sinne
- Kein Ersatz für offizielle Zeugnissoftware der Bundesländer
- Kein Leaderboard / Schüler-Ranking (pädagogisch kontraindiziert)

### Strategische Erfolgskriterien (18 Monate nach Launch)

| Ziel | Messgröße | Zielwert |
|---|---|---|
| Marktdurchdringung | Aktive Schulen | 50 Pilotschulen |
| Schüler-Bindung | Weekly Active Users / Gesamtschüler | ≥ 60% |
| Lehrer-Bindung | DAU/MAU-Ratio | ≥ 40% |
| Systemstabilität | Uptime | ≥ 99,5% |
| Datenschutz | DSGVO-Audit bestanden | 100% |
| Modularität | Schulen mit >1 Modul | ≥ 70% |

---

## 2. Modulare Architektur

### Grundprinzip: Modularer Monolith

Keine Microservices (zu früh, zu komplex), aber klare Modul-Grenzen innerhalb einer Codebase. Module können später als separate Services extrahiert werden, wenn ein konkreter Skalierungsbedarf entsteht.

### Modul-Übersicht

```
┌─────────────────────────────────────────────────────────┐
│                    SHARED KERNEL                        │
│   Auth · Nutzer · Tenancy · Audit-Log · Events          │
│   Notifications · File-Storage                          │
└────────────────────────┬────────────────────────────────┘
                         │
    ┌────────────────────┼────────────────────────┐
    │                    │                        │
    ▼                    ▼                        ▼
┌────────┐         ┌──────────┐            ┌───────────┐
│  KERN  │         │ SCHEDULE │──braucht──▶│   CLASS   │
│ (immer)│         └──────────┘            └─────┬─────┘
└────────┘                                       │
                    ┌───────────────────────────┐│
                    │                           ││
                    ▼                           ▼▼
              ┌──────────┐               ┌──────────┐
              │   COMM   │               │  LEARN   │
              └──────────┘               └──────────┘

┌──────────┐
│ MATERIAL │   (standalone, keine Pflicht-Deps)
└──────────┘

┌──────────┐
│  ADMIN   │   (de-facto immer, Umfang skaliert)
└──────────┘
```

### Dependency-Matrix

| Modul | Benötigt | Kann ohne laufen |
|---|---|---|
| KERN | — | Nein (Basis) |
| ADMIN | KERN | Ja (Basis-Admin) |
| CLASS | KERN | Ja |
| SCHEDULE | KERN + CLASS | Nein |
| COMM | KERN | Ja |
| LEARN | KERN | Ja (ohne Klassen-Kontext) |
| MATERIAL | KERN | Ja |

### Feature-Flag-System

Module werden pro Schule in der Datenbank konfiguriert. Drei Enforcement-Ebenen:

1. **API Gateway:** Deaktivierte Modul-Endpoints → 404 (unsichtbar, nicht 403)
2. **Application Layer:** Jeder Use Case prüft `moduleGuard.assertActive()`
3. **Datenbank:** Row-Level Security + Schema-Isolation

**Kein Phantom-Sammeln:** Deaktivierte Module registrieren keine Event-Handler, keine Cron-Jobs, keine API-Routen.

### Multi-Tenancy

**Shared Database, Separate Schemas:**

```
PostgreSQL:
├── schema: kernel          ← Tenants, Users, Auth
├── schema: school_abc123   ← Alle Daten Schule A
├── schema: school_def456   ← Alle Daten Schule B
└── schema: school_ghi789   ← Alle Daten Schule C
```

Vorteile: Backup/Restore einzelner Schulen, einfache On-Premise-Migration, kein vergessenes `WHERE school_id`.

---

## 3. Modul-Spezifikationen

---

### MODUL 0: KERN (Shared Kernel — immer aktiv)

**Zweck:** Infrastruktur für alle anderen Module. Keine Geschäftslogik.

**Enthält:**
- Authentifizierung & Autorisierung (Keycloak, OIDC/SAML)
- Nutzerverwaltung (Schüler, Lehrer, Eltern, Admin)
- Mandanten-Verwaltung (Schulen, Schuljahre)
- Event-Bus (interne Modul-Kommunikation)
- Audit-Log (DSGVO: wer hat wann was gesehen/verändert)
- Benachrichtigungs-Service (Push, In-App, E-Mail)
- File-Storage-Abstraction (MinIO/S3-kompatibel)

**User Stories:**
- Als Admin kann ich Lehrer per CSV importieren
- Als Lehrer erhalte ich Push-Benachrichtigungen auf dem Handy
- Als DSB kann ich den Audit-Log einsehen wer Schülerdaten zugegriffen hat

**Technische Anforderungen:**
- Keycloak als externer Auth-Provider (SAML für Schulverbünde)
- Soft-Delete für alle Nutzer (DSGVO-Löschkonzept)
- Passwortfreier Login via Schulcode + PIN für Schüler

---

### MODUL 1: KLASSENVERWALTUNG (CLASS)

**Zweck:** Kern der täglichen Lehrertätigkeit — Anwesenheit, Noten, Fehlzeiten, Elternkontakt.

**Kernfunktionen:**

**Anwesenheit:**
- Klassenliste mit 1-Tap-Erfassung
- Gesamtzeit unter 30 Sekunden (Kernversprechen)
- Zuspätkommer nachträglich markierbar
- Offline-Fähigkeit zwingend (WLAN in deutschen Schulen unzuverlässig)

**Noten:**
- Flexible Gewichtung (mündlich/schriftlich, je nach Schulform und Bundesland)
- Offline-Notenbuch mit Background-Sync
- Halbjahres-/Jahresnotenberechnung + manuelle Überschreibung ohne Bestätigungsdialoge
- Export für Bundesland-Zeugnissoftware (CSV, XML je nach BL)

**Fehlzeiten:**
- Automatische Summierung
- Warnschwelle konfigurierbar (je nach BL-Versetzungsregelung)
- 1-Klick-Elternmahnung bei überschrittener Schwelle

**Gesprächsdokumentation:**
- Datum, Inhalt (Stichworte), Teilnehmer, vereinbarte Maßnahmen
- Wichtig für rechtliche Absicherung

**User Stories:**
- Als Lehrer erfasse ich die Anwesenheit von 28 Schülern in unter 30 Sekunden
- Als Lehrer sehe ich sofort wenn ein Schüler die Fehlzeiten-Schwelle überschreitet
- Als Klassenlehrer dokumentiere ich ein Elterngespräch mit 3 Klicks

**Akzeptanzkriterien:**
- Anwesenheitserfassung < 30 Sek. bei 30 Schülern (gemessen mit Stoppuhr)
- Offline-Betrieb ohne Fehlermeldung (Daten-Sync bei nächster Verbindung)
- Notenexport importierbar in ASV-Bayern und SchILD-NRW

---

### MODUL 2: STUNDENPLANUNG (SCHEDULE)

**Zweck:** Stundenplan-Erstellung mit Lehrerrestriktionen und Raumzuordnung.

**Constraint-System:**

```
HARD Constraints (müssen erfüllt sein):
  H1: Lehrer nicht doppelt belegt
  H2: Raum nicht doppelt belegt
  H3: Klasse nicht doppelt belegt
  H4: Lehrer-"unavailable"-Restriktionen (Teilzeit, persönlich)
  H5: Raum hat nicht die nötigen Features (Labor, Beamer)

SOFT Constraints (optimiert, nicht erzwungen):
  S1: Lehrer-Präferenz-Zeiten
  S2: Keine Lehrerstunden am letzten Slot wenn möglich
  S3: Gleiche Fächer nicht an Folgetagen
  S4: Freistunden für Schüler minimieren
  S5: Maximale Folgestunden für Lehrer beachten
```

**Algorithmus-Pipeline:**
1. Greedy-Heuristik → Initiallösung (~80% Befüllung)
2. Simulated Annealing → Optimierung (BullMQ-Job, 2–10 Min.)
3. Interaktive Nachkorrektur → Admin per Drag & Drop
4. Live-Konflikt-Validierung

**Restriktions-Typen:**
- `unavailable`: Lehrer nie verfügbar (Teilzeit-Tag, persönlich)
- `preferred`: Bevorzugte Zeiten (weich, optimiert)
- `max_consecutive`: Maximale aufeinanderfolgende Stunden
- Raumfeatures: Labor, Beamer, PC-Pool etc.

**Vertretungsplan:**
- Automatische Respektierung aller Lehrerrestriktionen
- Push-Notification an betroffene Lehrer + Schüler

**User Stories:**
- Als Stundenplaner gebe ich ein dass Frau Müller donnerstags nicht kann und freitags nie vor 9 Uhr
- Als Admin sehe ich Konflikte rot markiert und korrigiere per Drag & Drop
- Als Schüler erhalte ich eine Push-Notification wenn meine 3. Stunde ausfällt

**Akzeptanzkriterien:**
- Greedy-Phase löst 80%+ der Stunden ohne Hard-Constraint-Verletzung
- Optimierungsphase läuft asynchron, Fortschritt per WebSocket sichtbar
- Drag & Drop validiert sofort gegen Hard Constraints

**Kritisches Risiko:** Stundenplanung ist NP-schwer. Der Algorithmus muss mit echten Schuldaten pilotiert werden. Alternativ: Import aus Untis/GP-Untis + Anzeige im System (für MVP-Variante).

---

### MODUL 3: KOMMUNIKATION (COMM)

**Zweck:** Brief-Baustein-System für wiederkehrende Elternkommunikation, Serienbriefe, In-App-Nachrichten.

**Brief-Baustein-System:**

Kein leerer Editor. Immer Start mit Anlass-Auswahl:

```
Anlässe: Termin/Veranstaltung · Wichtige Information ·
         Erlaubnis/Einverständnis · Ausflug/Exkursion ·
         Lernstand/Noten · Fehlzeiten-Mahnung · Frei
```

Bausteine: Header, Anrede, Textblöcke (kategorisiert), Abschluss, Unterschrift

**Handlebars-Variablen (automatisch befüllt):**
```
{{student.full_name}}     → aus DB
{{student.class.name}}    → aus DB
{{school.name}}           → aus DB
{{current_date}}          → Helper
{{teacher.salutation}}    → "Frau Müller" / "Herr Schmidt"
{{custom.*}}              → Lehrer füllt manuell
```

**Serienbrief:** Personalisierter Brief für alle Empfänger einer Klasse, in < 90 Sekunden.

**PDF-Export:** A4, druck-optimiert (kein bunter Hintergrund, druckerfreundliche Ränder).

**Undo statt Bestätigungsdialog:** 30-Sekunden-Snackbar "Brief gesendet. [Rückgängig]"

**Auto-Save:** Alle 30 Sekunden. State-Preservation nach Session-Timeout.

**Empfangskanäle:**
- In-App (alle mit Account)
- PDF zum Ausdrucken (für Eltern ohne Digitalisierung)
- E-Mail (wenn Eltern-E-Mail hinterlegt)

**User Stories:**
- Als Lehrer erstelle ich einen personalisierten Elternsprechtag-Brief für 28 Familien in unter 2 Minuten
- Als Schulleiter sende ich eine Schuljahresbeginn-Information an alle Klassen in 5 Minuten
- Als Lehrer schicke ich eine Fehlzeiten-Mahnung mit 1 Klick

**Akzeptanzkriterien:**
- Brief aus Vorlage fertig in < 2 Min. (gemessen mit Stoppuhr)
- Serienbrief für 30 Empfänger in < 90 Sek.
- Auto-Save funktioniert, kein Datenverlust bei Browser-Absturz

---

### MODUL 4: LERNPLATTFORM (LEARN)

**Zweck:** Schüler lernen selbstständig am Handy, wiederholen Stoff via Spaced Repetition.

**Pädagogische Basis:**

- **SM-2-Algorithmus** (Spaced Repetition): Wiederholung zum optimalen Zeitpunkt
- **Retrieval Practice:** Keine passiven Texte — jede Einheit endet mit aktiven Fragen
- **Mastery Learning:** Kein Fortschritt zu Modul B ohne ~80% Korrektheit bei A
- Unmittelbares erklärendes Feedback (nicht nur "richtig/falsch")

**Lerneinheiten-Längen nach Alter:**

| Klasse | Einheit | Max. Session |
|---|---|---|
| 1–4 | 3–8 Min. | 12–15 Min. |
| 5–7 | 8–12 Min. | 20–25 Min. |
| 8–10 | 10–15 Min. | 30 Min. |
| 11–13 | 15–20 Min. | 45 Min. |

**Offline-First:**
- WatermelonDB (SQLite) auf dem Gerät
- Delta-Sync beim Öffnen (nur Änderungen, nicht alles)
- Asset-Pre-Download bei WLAN (nächste 5 Module)
- Lernfortschritt lokal schreiben, bei Verbindung hochladen

**Gamification (bewusst begrenzt):**

Rein: Lern-Streak, XP, Level (1–20 benannt), Fach-Badges

Bewusst draußen:
- Leaderboards → Beschämung, kontraproduktiv
- Zufallsmechanismen → Suchtmechanismus
- Zeitdruck-Counter → erhöht Angst
- > 2 Push-Notifications/Tag

**Aufgaben-Typen:** Multiple Choice, Lückentext (Drag & Drop), Freitext, Bild-basiert

**Lehreransicht (Dashboard):**
- Klassendurchschnitt pro Thema
- Schüler die Unterstützung brauchen (nicht öffentlich)
- Häufigste Fehlkonzepte in der Klasse

**User Stories:**
- Als Schüler sehe ich morgens welche 2 Module die App mir heute zum Wiederholen empfiehlt
- Als Schüler kann ich ein Modul komplett offline auf dem Handy absolvieren
- Als Lehrer sehe ich dass Klasse 8b bei Prozentrechnung 67% Fehlerrate hat

**Akzeptanzkriterien:**
- Lernmodul startet < 2 Sek. auch offline
- SM-2-Queue berechnet korrekte Wiederholungsintervalle (Unit-Tests)
- Lehrer-Dashboard aktualisiert sich täglich aggregiert

**Kritisches Risiko:** Handyverbot in Bayern und anderen BL kann Adoption stark einschränken. Immer auch als Web-Version verfügbar.

---

### MODUL 5: STOFFSAMMLUNG (MATERIAL)

**Zweck:** Schulübergreifende Materialien-Bibliothek mit strukturiertem Qualitätssystem.

**Contribution-Gate-Modell:**

```
Ohne Beitrag:
  → Schulinternes Material sehen (immer)
  → 3 Probe-Downloads aus dem überregionalen Pool

Freischalten durch:
  → 1 Upload (mit Pflicht-Metadaten) = 5 Downloads
  → 1 strukturiertes Review = 8 Downloads  ← höher gewichtet
  → "Im Unterricht eingesetzt"-Meldung = 2 Downloads

Dauerhafter Vollzugriff:
  → 10 Reviews ODER 5 Uploads + 5 Reviews
```

Reviews höher gewichten als Uploads, weil ein ehrliches Review
("Aufgabe hat Vorzeichenfehler in Teilaufgabe b") wertvoller ist
als ein mittelmäßiger Upload.

**Qualitätssystem:**
- Kein Sterne-Rating → **Nutzungssignale**: "47× im Unterricht eingesetzt"
- **Quality-Badges**: Geprüft ✓ / Bewährt / Neu / Community
- Strukturiertes Review (Formular mit Pflichtfeldern, keine Freitextkommentare die "Danke, super!" enthalten)
- Peer-Review: 3 positive Reviews → Promotion zu "Bewährt"

**Content-Item-Typen:**
- Multiple Choice, Lückentext, Freitext, Bild-Aufgabe, Compound (mehrere Typen)
- JSONB-Payload pro Typ (flexibel, validiert via JSON-Schema)

**Arbeitsblatt-Generator:**
1. Suche → Item zu "Meine Auswahl" hinzufügen (Sidebar-Warenkorb)
2. Arbeitsblatt-Editor: Reihenfolge, eigene Texte einfügen
3. PDF-Export (async, BullMQ-Job) + Browser-Vorschau

**Suchfunktion:**
- Filter: Fach, Klasse, Bundesland, Schwierigkeitsgrad, Typ
- Filter zeigen Live-Trefferzahlen (keine Null-Ergebnis-Frustration)
- Leere Ergebnisse = Einladung: "12× diese Woche gesucht, noch nichts da — sei der Erste"

**Urheberrecht — zwingend von Anfang an:**
- Pflichtfeld "Lizenz/Quelle" beim Upload (CC-BY, eigenes Material, mit Lizenz)
- Explizite Auswahl: "Eigenes Material" / "Creative Commons" / "Lizenziert"
- Kein US-Cloud-Service, kein Suchmaschinen-Index des Bereichs
- DMCA/NetzDG-konformes Takedown-System

**Versionierung:**
- Items sind nach Publish immutable → neue Version = neuer Eintrag
- Arbeitsblätter frieren die Item-Version ein
- Update-Notification wenn Originalautor neue Version veröffentlicht

**User Stories:**
- Als Lehrer finde ich in < 2 Min. 3 Aufgaben zu "Pythagoras, Klasse 9, Bayern"
- Als Lehrer baue ich ein Arbeitsblatt aus 5 Items und exportiere es als PDF
- Als Lehrer sehe ich dass mein Material 347× eingesetzt wurde
- Als Schule sehe ich nur interne Materialien wenn Modul auf "schulintern" beschränkt ist

**Akzeptanzkriterien:**
- Item-Upload in < 5 Min. (3 Pflichtfelder, Rest optional)
- PDF-Export in < 30 Sek. für 5-Item-Arbeitsblatt (async mit Fortschrittsanzeige)
- Urheberrechts-Pflichtfeld blockiert Upload ohne Angabe

---

### MODUL 6: ADMIN & SCHULVERWALTUNG

**Zweck:** Schulorganisation, Personal, Räume, Bundesland-Konfiguration.

**Kernfunktionen:**
- Schüler/Lehrer-Import via CSV (fehlerhafte Zeilen einzeln, kein Gesamt-Block)
- Klassen anlegen, Schüler zuweisen (historisiert: Klassenwechsel möglich)
- Räume verwalten (Kapazität, Features: Beamer, Labor, PC-Pool)
- Fächer verwalten (mit Raum-Feature-Anforderungen)
- Lehrerrestriktionen pflegen (Teilzeit, Verfügbarkeit, Präferenzen)
- Bundesland-Konfiguration: Notensystem, Fehlzeiten-Schwellen, Versetzungsregeln
- Paket-Verwaltung: Module aktivieren/deaktivieren

**Eltern-Verwaltung:**
- Bis zu 2 Erziehungsberechtigte pro Kind
- E-Mail-Verifizierung
- Datenschutz-Einwilligungen (per Kind, pro Consent-Typ)

**Schuljahr-Verwaltung:**
- Schuljahr-Rollover (Klassen rücken automatisch vor, Schüler werden versetzt)
- Archivierung vergangener Schuljahre (DSGVO-Aufbewahrungsfristen)

---

## 4. Modul-Pakete & Geschäftsmodell

### Paket-Struktur

| Paket | Module | Zielgruppe | Kaufentscheider |
|---|---|---|---|
| **Starter** (Türöffner) | KERN + COMM + ADMIN | Jede Schule | Schulleiter alleine |
| **Organisation** | Starter + CLASS + SCHEDULE | Schule mit Verwaltungsproblem | Schulleiter + Schulträger |
| **Lernen** | Starter + CLASS + LEARN + MATERIAL | Progressive Schulen | Fachkonferenz, Digitalpakt |
| **Complete** | Alle Module | Schule will alles | Schulamt / Kultusministerium |

**Warum Starter zuerst:** Kommunikation ist der universellste Schmerz. Kein Datenschutz-Showstopper. Schulleiter entscheidet alleine. Sofortiger Nutzen in Woche 1.

**Upgrade-Pfade:**
```
Starter → Organisation → Complete
Starter → Lernen     → Complete
```

Keine Sackgassen. Alle Wege führen zu Complete.

### Preislogik

- Schulträger zahlt, nicht die Schule (wichtig für Pricing-Gespräche)
- Schulleiter muss intern "verkaufen" → braucht interne ROI-Argumente
- Pilotjahr: kostenlos oder stark rabattiert gegen monatliche Feedback-Calls

---

## 5. Phasen-Roadmap

### Phase 0: Fundament (Monat 1–2)

**Ziel:** Technische Basis die alle Module trägt. Kein sichtbares Feature für Nutzer.

| Aufgabe | Aufwand |
|---|---|
| Monorepo-Setup (Turborepo/Nx), CI/CD (GitHub Actions) | 3 Tage |
| PostgreSQL Multi-Schema-Setup, RLS | 3 Tage |
| Keycloak-Integration, Auth-Flow | 4 Tage |
| Shared Kernel: Users, Tenancy, Events, Audit | 5 Tage |
| MinIO-Setup, File-Storage-Abstraction | 2 Tage |
| Notification-Service (In-App + E-Mail) | 3 Tage |
| Feature-Flag-System (3-Ebenen) | 3 Tage |
| DSGVO-Basis: Soft-Delete, Consent-Tabelle, Audit-Log | 3 Tage |
| Deployment auf Hetzner (Docker Compose) | 2 Tage |

**Erfolgskriterium:** Ein Lehrer kann sich einloggen. Keine Funktion, aber solide Basis.

---

### Phase 1: MVP (Monat 3–5)

**Ziel:** Starter-Paket einsatzbereit. Erste Pilot-Schule kann live gehen.

**Was gebaut wird:**

**ADMIN (Basis):**
- Schüler/Lehrer-Import via CSV
- Klassen anlegen und zuweisen
- Nutzerverwaltung

**COMM (vollständig):**
- Brief-Baustein-System (Anlass → Bausteine → Vorschau → PDF)
- Serienbriefe
- In-App-Nachrichten

**CLASS (Kern):**
- Anwesenheitserfassung (Offline-First)
- Notenerfassung (Offline-First)
- Fehlzeiten-Summierung + Warnschwelle

**Mobile-App (React Native):**
- Schüler: "Heute"-Dashboard, Stundenplan-Ansicht (statisch)
- Lehrer: Anwesenheit, Push-Notifications

| Aufgabe | Aufwand |
|---|---|
| ADMIN Basis | 8 Tage |
| COMM vollständig | 10 Tage |
| CLASS Kern | 8 Tage |
| React Native App (Schüler + Lehrer Basis) | 12 Tage |
| Handlebars-Template-Engine + PDF (Puppeteer) | 5 Tage |
| Testing, Bugfixes, Pilot-Deployment | 5 Tage |

**Erfolgskriterium:**
- 1 Pilot-Schule nutzt COMM täglich
- Anwesenheitserfassung < 30 Sek. (gemessen)
- Brief-Erstellung < 2 Min. (gemessen)

---

### Phase 2: Erweiterung (Monat 6–9)

**Ziel:** Organisation-Paket und Lernen-Paket fertig. 5–10 Schulen aktiv.

**Was gebaut wird:**

**SCHEDULE:**
- Lehrerrestriktionen-Verwaltung
- Greedy-Algorithmus (Initiallösung)
- Interaktive Drag & Drop-Korrektur
- Vertretungsplan-Modul

**LEARN (Kern):**
- SM-2-Algorithmus + Lernkarten
- Offline-First (WatermelonDB)
- Lehrer-Dashboard (Klassendurchschnitte)
- 3–4 Aufgaben-Typen

**CLASS (Erweiterung):**
- Gesprächsdokumentation
- Notenexport (ASV-Bayern, SchILD-NRW)
- Eltern-Kontakt-Workflow

**MATERIAL (schulintern):**
- Item-Upload (schulintern)
- Basis-Suche
- Arbeitsblatt-Builder (ohne PDF-Export zunächst)

| Aufgabe | Aufwand |
|---|---|
| SCHEDULE Greedy + UI | 15 Tage |
| LEARN SM-2 + Offline | 15 Tage |
| CLASS Erweiterungen | 8 Tage |
| MATERIAL schulintern | 10 Tage |
| Bundesland-Adapter Bayern (ASV) | 8 Tage |
| Integration-Tests, Performance-Tests | 5 Tage |

**Erfolgskriterium:**
- Stundenplan-Pilot an 2 Schulen
- 60% der Schüler-Nutzer wöchentlich aktiv auf Lernplattform
- Erste zahlende Schulen (nicht nur Pilot)

---

### Phase 3: Scale & Optimize (Monat 10–18)

**Ziel:** Complete-Paket, 50 Schulen, erste Bundesland-Gespräche.

**Was gebaut wird:**

**SCHEDULE:**
- Simulated Annealing (Optimierung)
- Klausurplan-Integration
- OR-Tools-Integration (falls eigener Solver nicht ausreicht)

**MATERIAL (schulübergreifend):**
- Contribution-Gate aktivieren
- Qualitätssystem (Reviews, Badges)
- PDF-Export (Puppeteer, async)
- Bundesland-Filter

**LEARN (Erweiterung):**
- Adaptives Lernen (Differenzierung)
- Eltern-Einblick (opt-in)
- Mehr Aufgaben-Typen

**Infrastruktur:**
- Read-Replicas (PostgreSQL)
- Elasticsearch (wenn > 100k Materialien)
- On-Premise-Deployment-Package
- Bundesland-Adapter NRW (SchILD)
- BSI-Grundschutz-Konformitätsdokumentation

**Erfolgskriterium:**
- 50 aktive Schulen
- Erstes Schulamt-Gespräch für Rahmenvertrag
- Simulated Annealing besser als manuelle Planung (Lehrer-Feedback)

---

## 6. Technische Architektur

### Tech-Stack (Vollversion)

| Schicht | Technologie | Begründung |
|---|---|---|
| Mobile App | React Native (Expo) | iOS + Android + Web, ein Team |
| Offline-Store | WatermelonDB (SQLite) | Bewährt, React Native nativ |
| Web-Frontend | React (Next.js) | Gleiche Kompetenzen wie RN |
| Backend | Node.js + Fastify | Schnell, typsicher, JSON-Schema nativ |
| API | REST + tRPC | typsichere interne APIs |
| Auth | Keycloak | DSGVO, SAML/OIDC, selbst hostbar |
| Datenbank | PostgreSQL 16 | RLS, JSONB, Multi-Schema |
| Cache/Queue | Redis + BullMQ | Sessions, Job-Queue |
| File-Storage | MinIO (S3-kompatibel) | Kein AWS, selbst hostbar |
| Template-Engine | Handlebars | Brief-Bausteine |
| PDF-Export | Puppeteer | Flexibel, HTML→PDF |
| Hosting | Hetzner (DE) | DSGVO, EU, günstiger als AWS |
| IaC | Docker Compose → Kubernetes | Erst einfach, dann skalieren |
| Monitoring | Grafana + Loki + Prometheus | Open Source, selbst hostbar |

### Modul-Kommunikation

```
Synchron (nur wenn nötig):
  SCHEDULE → Class-Daten abfragen (Lehrerverfügbarkeit)
  
Asynchron (bevorzugt, Event Bus):
  CLASS publiziert:  "StudentAddedToClass"
  LEARN subscribt:   → erstellt initiale Lernkarten-Queue
  
  CLASS publiziert:  "GradeRecorded"
  COMM subscribt:    → Eltern-Benachrichtigung-Trigger möglich
```

**Regel:** Kein direkter Code-Import zwischen Modulen. Nur Events oder definierte Public APIs.

### Deployment-Optionen

**Cloud (Standard):** Hetzner, Docker Compose → Kubernetes ab Phase 3, alle Schulen auf einer Instanz (separate Schemas)

**On-Premise (ab Phase 3):** Docker Compose + Init-Script, versionierte Migrations-Scripts, keine externen Abhängigkeiten zur Laufzeit außer konfigurierten

**Kein Vendor-Lock:** Alle Cloud-Dienste hinter Abstraktions-Layer (Storage, Mail, Cache können getauscht werden)

---

## 7. Team-Struktur

### Phase 0–1 (Fundament + MVP): Minimal-Team

| Rolle | Aufgaben | Vollzeit |
|---|---|---|
| Fullstack-Entwickler (Senior) | Backend, Architektur, React Native | Ja |
| Fullstack-Entwickler | Frontend, React Native, UI | Ja |
| UX/Designer (Teilzeit) | Designs, Flows, Usability-Tests | 50% |
| Product Owner | Anforderungen, Stakeholder, Demos | Ja |

**4 Personen reichen für MVP.**

### Phase 2 (Erweiterung):

| Zusatz | Aufgaben |
|---|---|
| +1 Backend-Entwickler | Algorithmen (SCHEDULE), LEARN |
| +1 QA / DevOps | Testing-Automatisierung, CI/CD |

### Phase 3 (Scale):

| Zusatz | Aufgaben |
|---|---|
| +1 Fullstack | MATERIAL, Bundesland-Adapter |
| +1 DevOps/SRE | Kubernetes, Monitoring, On-Premise |
| +1 Vertrieb/BD | Schulamt-Gespräche, Rahmenverträge |

---

## 8. Risiken & Mitigationen

| Risiko | Wahrscheinlichkeit | Impact | Mitigation |
|---|---|---|---|
| Urheberrecht MATERIAL-Modul | Hoch | Hoch (Abmahnung) | Pflicht-Lizenzangabe, nur CC/eigenes Material, kein Suchmaschinen-Index |
| Stundenplan-Algorithmus schlechter als Untis | Mittel | Hoch (Kein-Kauf) | Früh mit echten Schuldaten pilotieren; Fallback: Import aus Untis + Anzeige |
| Handyverbot in Bayern | Hoch | Mittel | LEARN immer auch als Web-Version; Classroom-Modus (Schüler am PC) |
| Bundesland-Pflicht-Integration fehlt | Hoch | Deal-Blockend | ASV-Bayern + SchILD-NRW Priorität Phase 2; bis dahin CSV-Export |
| Lehrer tragen nie etwas zu MATERIAL bei | Mittel | Mittel für MATERIAL | Contribution-Gate, Reputation-System, schulinterner Start ohne Druck |
| Datenschutzbeauftragter blockt | Mittel | Hoch | DSGVO-Dokumentation + AVV-Muster von Tag 1 als Verkaufsargument |
| Personalrat/GEW-Widerstand | Mittel | Mittel | Keine Lehrer-Vergleichsstatistiken, Betriebsvereinbarungs-Muster mitliefern |
| Schulträger zahlt nicht ohne Rahmenvertrag | Mittel | Mittel | Pilotjahr kostenlos, dann Rahmenvertrag mit Schulträger |

---

## 9. Qualitätssicherung & DSGVO

### Testing-Strategie

| Ebene | Was | Tool |
|---|---|---|
| Unit | Domain-Logik, SM-2, Constraint-Checks | Jest/Vitest |
| Integration | API-Endpoints, DB-Queries, Module-Events | Supertest + Testcontainers |
| E2E | Kritische User Flows (Brief erstellen, Anwesenheit) | Playwright |
| Performance | Anwesenheits-Flow < 30 Sek., PDF < 30 Sek. | Lighthouse + k6 |
| Accessibility | WCAG 2.1 AA | axe-core, manuelle Tests |
| Security | OWASP Top 10, SQL Injection, XSS | SAST + manueller Pentest |

### DSGVO-Anforderungen

**Datensparsamkeit:** Nur was pädagogisch notwendig ist wird erfasst.

**Löschkonzept:**
```
Schüler verlässt Schule:
  → Soft-Delete (deleted_at = now())
  → Nach 30 Tagen: Namen anonymisieren
  → Nach BL-Aufbewahrungsfrist (5–10 Jahre): Hard-Delete
  → Automatisiert via BullMQ-Cron
```

**Einwilligung Minderjährige:** Unter 16 Jahren: Elterliche Einwilligung erforderlich. Consent-Tabelle mit Widerruf.

**Audit-Log:** Wer hat wann welche Schülerdaten eingesehen. Für DSB abrufbar.

**Hosting:** Ausschließlich Hetzner Deutschland. Kein US-Cloud-Service. AVV mit Hetzner zwingend.

**Rollenbasierter Zugriff:**
- Schüler: nur eigene Daten
- Lehrer: nur Klassen die er unterrichtet
- Admin: nur eigene Schule
- Systemadmin: 4-Augen-Prinzip + Audit-Log

---

## 10. Bundesland-Strategie

### Unterschiede die konfigurierbar sein müssen

| Dimension | Beispiel-Unterschiede |
|---|---|
| Notensystem | Bayern: 1–6 mit Zwischennoten. Berlin/Bbg.: verbal bis Kl. 3 |
| Fehlzeiten-Schwellen | Je BL unterschiedlich für Versetzungsgefährdung |
| Pflicht-Systeme | Bayern: ASV. NRW: SchILD. BW: Schüler-Online |
| Zeugnisvorlagen | BL-spezifische PDF-Templates |
| Datenschutz | Bayern: BayDSG zusätzlich zu DSGVO. NRW: aktive DSBs |
| Stundenplan | Epochenunterricht, Unterrichtszeiten, Pausen |

### Bundesland-Adapter (Priorität)

| Priorität | Bundesland | System | Warum |
|---|---|---|---|
| 1 | NRW | SchILD-NRW | Größtes BL, 20% aller Schüler |
| 2 | Bayern | ASV-Bayern | Zweitgrößtes, Pflicht-Integration |
| 3 | BW | Schüler-Online | Drittgrößtes, aktive Digitalisierung |
| Später | Alle anderen | BL-spezifisch | Nach Markteintrittsstrategie |

### Strategie: Konfiguration statt Forks

Eine Codebase. Pro Bundesland ein Konfigurationsprofil:

```json
{
  "bundesland": "BY",
  "gradeSystem": { "scale": [1, 6], "halfGrades": true },
  "absenceThreshold": { "warning": 0.1, "critical": 0.15 },
  "mandatoryIntegration": "ASV_BAVARIA",
  "dataResidency": "hetzner-fsn1"
}
```

---

## 11. Stakeholder & Go-to-Market

### Entscheidungs-Chain

```
Kultusministerium → setzt Rahmen, genehmigt Systeme
    ↓
Schulamt / Schulbehörde → Empfehlungen, manchmal Beschaffung
    ↓
Schulträger (Kommune/Kreis) → zahlt IT-Infrastruktur
    ↓
Schulleiter → initiiert intern, hat Veto
    ↓
IT-Beauftragter (meist Lehrer) → technische Einschätzung
    ↓
Datenschutzbeauftragter → formales Veto-Recht
    ↓
Lehrerkonferenz / Personalrat → sozialer Druck, kein formales Veto
```

### Wer bezahlt

| Szenario | Zahler | Budget |
|---|---|---|
| Pilot-Einzelschule | Schulleiter aus Schulbudget | < 5.000 € |
| Schule + IT | Schulträger | 10.000–50.000 € |
| Digitalpakt-Investition | Schulträger mit Fördergeldern | Variabel |
| BL-weite Lösung | Kultusministerium | Millionenbereich (2–3 J. Vertriebszyklus) |

### Go-to-Market-Reihenfolge

1. **Pilot-Schule identifizieren** (aufgeschlossener Schulleiter, kein starkes Legacy-System)
2. **Starter-Paket kostenlos** gegen Feedback-Verpflichtung
3. **Champion im Haus** aufbauen (1–2 Lehrer die intern pushen)
4. **Referenz-Schule** als Türöffner für Schulträger-Gespräche
5. **Schulträger-Gespräch** mit Referenz → Rahmenvertrag für alle Schulen des Trägers
6. **Schulamt-Gespräch** wenn 3+ Schulträger im selben Bundesland

### Feedback-Loop

- Monatliche Feedback-Calls mit Pilot-Schule (30 Min. Schulleiter, 30 Min. Lehrer)
- Jedes neue Feature muss auf ein Lehrer-/Schulleiter-Zitat referenzieren
- Kein Feature ohne "wer hat das gesagt?"

---

*Dieses Dokument ist ein Living Document und wird nach jeder Demo-Session und jedem Pilot-Feedback aktualisiert.*

*Nächster Schritt: [PROTOTYPE-PLANNING.md](PROTOTYPE-PLANNING.md) — 4 Wochen bis zur ersten echten Schulleiter-Demo.*
