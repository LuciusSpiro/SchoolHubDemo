# SchoolHub — Workflow-Skizzen

---

## 1 · Schulleitung — Schuljahr planen

```
JANUAR–AUGUST                    HEUTE                      MIT SCHOOLHUB
─────────────────────────────────────────────────────────────────────────────

                          ┌─────────────────┐
                          │  Anmeldungen &  │
                          │  Abgänger       │  ← Fax, E-Mail, Papier
                          └────────┬────────┘    aus Landesportal
                                   │  ✗ manuelle Übertragung ins System
                                   ▼                              ┌──────────────────────┐
                          ┌─────────────────┐                    │ CSV-Import aus       │
                          │  Schülerlisten  │                    │ Landesportal         │
                          │  bereinigen     │  ────────────────► │ Duplikate auto.      │
                          └────────┬────────┘                    │ erkannt & markiert   │
                                   │  ✗ 3–5 Tage Sekretariat     └──────────────────────┘
                                   ▼
                          ┌─────────────────┐
                          │  Klassen        │  ← Schulleiter: Zettel,
                          │  bilden         │    Gedächtnis, Bauchgefühl  ┌──────────────────────┐
                          └────────┬────────┘                             │ Constraint-Assistent │
                                   │  ✗ keine Dokumentation               │ Drag & Drop          │
                                   │  ✗ Konflikte nicht prüfbar ────────► │ Sprache, Geschlecht, │
                                   ▼                                      │ Konflikte automatisch│
                          ┌─────────────────┐                             │ geprüft & balanciert │
                          │  Lehrer-        │  ← Excel-Tabelle,           └──────────────────────┘
                          │  Deputate       │    fehleranfällig
                          │  berechnen      │                              ┌──────────────────────┐
                          └────────┬────────┘  ────────────────────────► │ Regelwerk je Bundes- │
                                   │  ✗ komplex, bundeslandspezifisch     │ land automatisch     │
                                   │  ✗ Korrekturrunden mit Schulamt      │ Unterdeckung: Alarm  │
                                   ▼                                      └──────────────────────┘
                          ┌─────────────────┐
                          │  Fach–Lehrer–   │  ← E-Mail-Kette,
                          │  Klassen        │    keine Struktur            ┌──────────────────────┐
                          │  zuordnen       │                              │ Lehrer geben Wünsche │
                          └────────┬────────┘  ────────────────────────► │ strukturiert ein     │
                                   │  ✗ Wünsche formlos                   │ Qualifikationen      │
                                   │  ✗ keine Qualifikationsprüfung       │ automatisch geprüft  │
                                   ▼                                      └──────────────────────┘
                          ┌─────────────────┐
                          │  Räume          │  ← Raumliste veraltet,
                          │  zuordnen       │    Sonderräume separat       ┌──────────────────────┐
                          └────────┬────────┘  ────────────────────────► │ Digitales Raumregister│
                                   │  ✗ Konflikte erst beim Planen        │ Ausstattung, Kapaz.  │
                                   │    sichtbar                          │ Konflikte sofort     │
                                   ▼                                      └──────────────────────┘
                          ┌─────────────────┐
                          │  Stundenplan    │  ← Untis/indiware,
                          │  erstellen      │    Datentransfer manuell     ┌──────────────────────┐
                          └────────┬────────┘  ────────────────────────► │ Bidirektionale       │
                                   │  ✗ Tage bis Wochen Eingabeaufwand    │ Schnittstelle        │
                                   │  ✗ Änderungen = alles nochmal        │ 1-Klick-Export in    │
                                   ▼                                      │ alle Kanäle          │
                          ┌─────────────────┐                            └──────────────────────┘
                          │   SCHULSTART    │
                          └────────┬────────┘
                                   │
    ┌──────────────────────────────▼──────────────────────────────┐
    │                    LAUFENDES SCHULJAHR                       │
    │                   Vertretungsmanagement                      │
    └─────────────────────────────────────────────────────────────┘
                                   │
         HEUTE (täglich 30–90 Min)               MIT SCHOOLHUB (5 Min)
         ──────────────────────────               ─────────────────────
         Lehrerausfall um 7:00 Uhr                Krankmeldung eingeht
                ↓                                         ↓
         Telefon: wer hat Freistunde?             Echtzeit-Verfügbarkeitsmatrix
                ↓  (Telefonkette)                 öffnet sich automatisch
         Vertretungsplan tippen                           ↓
                ↓  (Word, DSBmobil, Aushang)      Vorschlag: Frau Weber
         Alle informieren                          hat Freistunde, kann Mathe
                ↓  (Aushang + App + Durchsage)    vertreten. Ausfallkonto: 2h
         Mehrarbeit manuell erfassen                       ↓
                ↓                                 1 Klick: Zuweisung
         Deputat-Nachtrag                                  ↓
                                                  Push an Frau Weber + Klasse 6A
                                                           ↓
                                                  Automatisch im Deputat verbucht
```

---

## 2 · Lehrkraft — Durch den Tag

```
UHRZEIT    AKTIVITÄT                    HEUTE                     MIT SCHOOLHUB
────────────────────────────────────────────────────────────────────────────────

  06:30    ┌──────────────────┐
           │  Vorbereitung    │   4 Fenster offen:                1 Fenster:
           │  zu Hause        │   Excel-Stundenplan               SchoolHub-Tagesansicht
           └────────┬─────────┘   Materialordner auf Desktop      ↓
                    │             E-Mail-Postfach                  Stunden heute ✓
                    │             Schulbuch (PDF)                  Materialien verknüpft ✓
                    │             ✗ Aufgabenblatt von 2019 wo?     Eltern-Anfragen: 1 offen ✓
                    │             ✗ Drucken oder nicht?            Notizen letzte Stunde ✓
                    ▼
  07:30    ┌──────────────────┐
           │  Ankunft         │   Postfach leeren (physisch)       Push-Übersicht lesen
           │  Lehrerzimmer    │   Kollegin: "wo ist die Kreide?"   Kollegin hat Material
           └────────┬─────────┘   ✗ DigiClass einloggen →          geteilt → direkt offen
                    │               Server hängt
                    ▼
  07:45    ┌──────────────────┐
  08:30    │  1. Stunde       │   Abwesenheit auf Zettel           Tippe nach Stunde:
           │  Mathematik 6A   │   notieren (einloggen dauert)      "Felix heute aktiv,
           └────────┬─────────┘   Unterricht                       Gleichungen nochmal
                    │             ✗ Zettel überall                  aufgreifen" → 30 Sek.
                    │             ✗ Fotos von Tafelbildern           → verknüpft mit Felix
                    ▼                                               → Erinnerung nächste Woche
  09:35    ┌──────────────────┐
  10:20    │  3. Stunde       │   Kollege: "kannst du kurz         Direktnachricht im
           │  (Freistunde)    │   mein Elterngespräch morgen       System, strukturiert,
           └────────┬─────────┘   übernehmen?" — WhatsApp          mit Schülerkontext
                    │             ✗ Elternanfrage beantwortet?      schon dabei
                    │             ✗ Wo war der Zettel nochmal?
                    ▼
  10:25    ┌──────────────────┐
  11:10    │  4. Stunde       │   Unterricht 7B                    Unterricht 7B
           │  Mathematik 7B   │   ✗ Notizen in Notizbuch:          Kurz-Protokoll in App:
           └────────┬─────────┘     "Gleichungen laufen schlecht"   "7B: Gleichungen ⚠
                    │                → Post-it → verloren            nächste Stunde vertiefen"
                    ▼
  11:25    ┌──────────────────┐
  12:10    │  5. Stunde       │   Unterricht 8C Physik
           │  Physik 8C       │
           └────────┬─────────┘
                    ▼
  12:15    ┌──────────────────┐
  13:00    │  Mittagspause    │   E-Mails: 3 Elternanfragen        SchoolHub: 3 Anfragen
           │  Lehrerzimmer    │   ✗ Notizen zu Schülern suchen      → pro Anfrage: Schüler-
           └────────┬─────────┘   ✗ Antworten formulieren           Kontext, letzte Noten,
                    │               (20 Min pro Antwort)             meine Notizen bereits da
                    │                                               → Antwort in 3 Min
                    ▼
  13:00    ┌──────────────────┐
  15:00    │  Schule vorbei   │   Ablage: Zettel, Notizen,         SchoolHub synchronisiert
           │  Heimweg         │   Fotos von Tafelbildern           → alles in der App
           └────────┬─────────┘   ✗ "Hatte ich das nicht schon
                    │               vorbereitet? Wo war das?"
                    ▼
  16:00    ┌──────────────────┐
  19:00    │  Korrekturen     │   28 Mathe-Arbeiten                28 Mathe-Arbeiten
           │  (Klassenarbeit) │   Punkte addieren: 15 Min          Punkte tippen: auto Note
           └────────┬─────────┘   Note berechnen: manuell          ✓ in Notentabelle
                    │             In Notentabelle übertragen:       ✓ 4 Eltern automatisch
                    │             weiteres Tippen (doppelt!)        benachrichtigt ("unter 4")
                    │             Eltern informieren: E-Mails       ✓ für Zeugnis verfügbar
                    │             einzeln schreiben                 → kein doppeltes Tippen
                    ▼
  20:00    ┌──────────────────┐
  21:30    │  Vorbereitung    │   4 Quellen abgleichen:            SchoolHub zeigt:
           │  nächster Tag    │   Excel-Jahresplan                 • Wo stehen alle Klassen
           └────────┬─────────┘   Schulbuch                         im Lehrplan
                    │             Lehrplan PDF (KMK-Website)       • Was kam letzte Stunde
                    │             Materialordner (3 Geräte!)       • Passende Materialien
                    │             ✗ immer wieder, jede Woche        (eigene + Kollegen)
                    ▼             ✗ 60–90 Min Suchen & Abgleichen  → 15 Min statt 90 Min


  ZEUGNIS  ┌──────────────────┐
  (DEZ/JUL)│  Zeugnistext     │   "Felix... wie lief das          SchoolHub zeigt:
           │  schreiben       │    eigentlich?" → Gedächtnis       • 40 Protokolleinträge
           └──────────────────┘   Notizen überall verteilt          über Felix
                                  ✗ 8 Stunden für 28 Schüler       • Notenentwicklung
                                                                    • Elterngespräch-Notizen
                                                                    • Zeugnistextentwurf
                                                                    → 90 Min statt 8 Std
```

---

## 3 · Schüler — Durch den Tag

```
UHRZEIT    AKTIVITÄT                    HEUTE                     MIT SCHOOLHUB
────────────────────────────────────────────────────────────────────────────────

  07:00    ┌──────────────────┐
           │  Aufwachen       │   Handy greifen                   Handy greifen
           └────────┬─────────┘   Instagram → WhatsApp            SchoolHub-Widget:
                    │             Klassenchat: "fällt was aus?"    ┌─────────────────────┐
                    │             ✗ niemand weiß es sicher         │ HEUTE · Do 14. Mai  │
                    │             ✗ Stundenplan-Foto suchen        │ ─────────────────── │
                    │               (irgendwo in der Galerie)     │ 1. Mathe R204  ✓    │
                    │                                              │ 2. Deutsch R101 ✓   │
                    │                                              │ 3. Bio → FREI ⚡    │
                    │                                              │ 4. Sport Halle      │
                    │                                              │ ─────────────────── │
                    │                                              │ Mitnehmen:          │
                    │                                              │ 📐 Taschenrechner   │
                    │                                              │ 👟 Sportzeug        │
                    │                                              └─────────────────────┘
                    ▼
  07:15    ┌──────────────────┐
           │  Push-Notification│                                   ┌─────────────────────┐
           │  (das Killer-    │   —                                │ 🔔 Bio heute frei   │
           │   Feature)       │                                    │ 3. Std = Freistunde │
           └────────┬─────────┘                                    │ Nächste: Sport 4.Std│
                    │                                              └─────────────────────┘
                    │                                              → Leon sagt zu Freunden:
                    │                                              "Habt ihr die App? Die
                    │                                              sagt mir genau wann ich
                    │                                              kommen muss."
                    ▼
  07:30    ┌──────────────────┐
           │  Ranzen packen   │   "Hab ich alles?" → Raten         Checkliste vom Widget
           └────────┬─────────┘   ✗ Sportzeug vergessen           → kein Vergessen mehr
                    │             ✗ Unterschrift-Zettel noch drin
                    ▼
  08:00    ┌──────────────────┐
  09:20    │  1.+2. Stunde    │   Mathe + Deutsch                  Mathe + Deutsch
           │  Unterricht      │   Tafelbilder abfotografieren      Hausaufgaben-Eintrag
           └────────┬─────────┘   ✗ 3000 Fotos in Galerie          in App: "S.47 Nr.3-8"
                    │             ✗ Hausaufgaben im Heft           → 5 Sekunden, erledigt
                    │               (oder auch nicht)
                    ▼
  09:20    ┌──────────────────┐
  09:35    │  Pause           │   WhatsApp-Gruppe: "Hat wer        HA schon drin → nix
           │                  │   die Mathe-HA gemacht?"          zu fragen
           └────────┬─────────┘   ✗ Gruppenarbeit: neue
                    │               Chat-Gruppe anlegen
                    ▼
  09:35    ┌──────────────────┐
  11:10    │  3. Stunde FREI  │   Wusste ich nicht → in der        Wusste ich seit 7:15 →
           │  4. Stunde Sport │   Schule rumhängen                 geplant, entspannt
           └────────┬─────────┘   ✗ hätte schlafen können
                    ▼
  11:25    ┌──────────────────┐
  13:00    │  5.+6. Stunde    │   Raumänderung in Physik:          Push: "Physik heute in
           │                  │   steht vor falscher Tür           R301 statt R204"
           └────────┬─────────┘   ✗ Mitschüler sagt es mir zufällig → direkter Weg zur Tür
                    ▼
  13:00    ┌──────────────────┐
           │  Heimweg         │   "Was hatte ich auf?"             App zeigt alle HA
           └────────┬─────────┘   WhatsApp-Gruppe fragen          vollständig an
                    │             ✗ manchmal Antwort, manchmal     → kein Fragen mehr
                    │               niemand weiß es
                    ▼
  15:00    ┌──────────────────┐
  17:00    │  Hausaufgaben    │   "Was war nochmal alles auf?"      Aufgabenliste:
           └────────┬─────────┘   WhatsApp → "Mathe, Deutsch       Mathe S.47 bis morgen
                    │               und irgendwas in Bio"           Deutsch Aufsatz bis morgen
                    │             ✗ Bio-Aufgabe vergessen           Bio Fragen bis Freitag
                    │             ✗ langfristige Aufgaben           → erledige in Reihenfolge
                    │               immer vergessen
                    ▼
  17:00    ┌──────────────────┐
  19:00    │  Freizeit        │   Eltern: "Was hast du auf?"        Eltern sehen in App:
           └────────┬─────────┘   Ich: "Nicht viel"                Aufgaben + erledigt ✓
                    │             ✗ tägliches Verhör                → Gespräch auf Augenhöhe
                    │             ✗ Eltern sehen nichts             → Leon: "kein Stress mehr"
                    ▼
  21:00    ┌──────────────────┐   MATHE-ARBEIT IN 4 TAGEN:
           │  Abend /         │
           │  Lernen          │   Tag 1–3:  nichts                 Push: "Mathe-Arbeit
           └────────┬─────────┘   Tag 4:    "oh nein" — 3h pauken  in 4 Tagen. Heute
                    │             Morgen:    Hälfte vergessen       15 Min?"
                    │                                              → Themen-Checkliste
                    │                                                vom Lehrer
                    │                                              → kleiner täglicher Start
                    │                                              → kein Panik-Marathon
                    │
                    ▼
             ✗ Unterschrift-Zettel        →     Push an Eltern:
               liegt 2 Wochen im Ranzen         "Bitte bis Freitag
                                                unterschreiben"
                                                → digital bestätigen
```

---

## Auf einen Blick: Wo SchoolHub den größten Hebel hat

```
PERSONA       GRÖSSTER SCHMERZ                 SCHULHUB-HEBEL            WIRKUNG
──────────────────────────────────────────────────────────────────────────────────
Schulleitung  Vertretungsmanagement            Echtzeit-Matrix +          30–60 Min/Tag
              täglich 30–90 Min Chaos          1-Klick-Zuweisung          zurückgewonnen

Lehrkraft     Fragmentierung: 8 Tools,         Verbundene Workflows:      6h → 90 Min
              Zeugnis aus dem Gedächtnis        Notiz → Zeugnis-Assistent  pro Zeugnis

Schüler       Keine verlässliche               Personalisierter           Adoption durch
              Echtzeitinfo zu Stunden           Vertretungs-Push           Mund-zu-Mund
```
