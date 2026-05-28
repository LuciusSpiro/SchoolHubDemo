# SchoolHub – Konzept für eine deutsche Schul-Verwaltungs- und Lernplattform

> Erarbeitet durch vier spezialisierte Agenten: Software-Architekt, UX-Designer, Pädagoge, erfahrener Lehrer.
> Stand: Mai 2026

---

## Zusammenfassung

SchoolHub ist eine Plattform für deutsche Schulen mit drei Kernbereichen:

1. **Lernen** – Schüler lernen selbstständig am Handy, wiederholen Stoff via Spaced Repetition
2. **Verwaltung** – Klassen, Stundenpläne, Räume, Lehrerrestriktionen
3. **Kommunikation** – Briefe und Mails aus Bausteinen, Elternkontakt, Klassenkommunikation

Oberste Priorität: **Einfache Bedienung.** Jede Funktion die ein Lehrer täglich braucht muss in unter 2 Minuten erledigt sein.

### Gerätestrategie: Das Gerät folgt dem Anwendungsfall

**Nicht** jeder Nutzer ist auf ein Gerät festgelegt. Dieselbe Person nutzt verschiedene Geräte je nach Situation:

| Anwendungsfall | Primärgerät | Begründung |
|---|---|---|
| Schüler lernt, wiederholt Stoff | Handy | Immer dabei, kurze Sessions |
| Schüler sieht Stundenplan / Ausfall-Notification | Handy | Zeitkritisch, sofort |
| Lehrer erfasst Anwesenheit (im Klassenzimmer) | Handy / Tablet | Steht vor der Klasse |
| Lehrer trägt Noten ein | **Desktop** | Viele Einträge, Komfortarbeit |
| Lehrer erstellt Lernmaterialien | **Desktop** | Komplexes Erstellen, Datei-Upload |
| Lehrer schreibt Elternbriefe abends | **Desktop** | Konzentrierte Arbeit, volle Tastatur |
| Sekretärin pflegt Stammdaten | **Desktop** | Große Formulare, viele Felder |
| Admin erstellt Stundenplan | **Desktop (Vollbild)** | Drag & Drop, Gesamtüberblick nötig |
| Admin verwaltet Personal / Restriktionen | **Desktop** | Datenintensiv |
| Eltern lesen Rundbriefe, bestätigen Ausflüge | Handy | Schnell unterwegs erledigen |

**Konsequenz für die Entwicklung:**
- **Schüler-App:** Mobile First → Desktop ist die Adaption
- **Lehrer-Interface:** Desktop First → Tablet muss nutzbar sein (Anwesenheit im Klassenzimmer), Handy für schnelle Aktionen (Benachrichtigung senden)
- **Sekretariat / Admin:** Desktop Only ist akzeptabel für komplexe Workflows – kein responsives Gequetsche auf Mobile erzwingen wo es nichts bringt
- **Gemeinsame Basis:** Eine Web-App (React Native Web / Progressive Web App) die auf allen Geräten läuft – native Apps als optionale Schicht obendrauf für Push-Notifications und Offline-Lernen

---

## 1. Nutzergruppen & Rollen

| Rolle | Primärgerät | Hauptaufgaben |
|---|---|---|
| Schüler (10–18 J.) | Handy | Lernen, Hausaufgaben, Stundenplan |
| Lehrer | Desktop + Handy | Noten, Anwesenheit, Briefe, Materialien |
| Schulverwaltung/Admin | Desktop | Stundenplan, Klassen, Personal |
| Eltern | Handy | Informiert bleiben, Kommunikation |

**Grundprinzip:** Drei getrennte UX-Konzepte die eine Datenbank teilen. Kein gemeinsames Interface mit ausgeblendeten Bereichen – das erzeugt kognitive Überlastung.

---

## 2. Navigation & UX-Architektur

### Schüler-App (Mobile First)

**Bottom Navigation Bar** – maximal 4 Items, immer erreichbar per Daumen:

```
[ Heute ] [ Lernen ] [ Stundenplan ] [ Ich ]
```

**Dashboard "Heute"-Screen:**
```
┌─────────────────────────────────┐
│  Guten Morgen, Leon!            │
│  Donnerstag, 14. Mai            │
├─────────────────────────────────┤
│  ▶ NÄCHSTE STUNDE in 23 Min.   │
│  Mathematik · Raum 204          │
│  Frau Müller                    │
├─────────────────────────────────┤
│  HEUTE NOCH ZU TUN (3)          │
│  ☐ Mathe S.47 Nr.3-8            │
│  ☐ Aufsatz überarbeiten         │
│  ☐ Vokabeln: Unit 5             │
├─────────────────────────────────┤
│  🔥 Lern-Streak: 7 Tage         │
│  [████████░░] 80 XP bis Level 4 │
├─────────────────────────────────┤
│  EMPFOHLEN ZUM WIEDERHOLEN      │
│  [Brüche addieren] [Photosyn.]  │
└─────────────────────────────────┘
```

Wichtige UX-Entscheidungen:
- **"Nächste Stunde" prominent oben** – das ist was Schüler morgens zuerst wissen wollen
- **Globale To-Do-Liste über alle Fächer** – nicht Kurs für Kurs durchklicken (Lehrer-Feedback: das ist was Schüler wirklich wollen)
- **"Empfohlen"-Sektion** per Spaced-Repetition-Algorithmus, ohne technische Erklärung
- **Klick-Tiefe:** Hausaufgaben = 1 Klick, Lerneinheit starten = 2 Klicks

### Lehrer-Interface (Desktop + Tablet)

**Sidebar Navigation:**
```
├── Dashboard (Tages-/Wochenüberblick)
├── Meine Klassen → Schüler / Noten / Anwesenheit
├── Stundenplan
├── Briefe & Kommunikation
├── Lernmaterialien
└── Einstellungen
```

**Kritische Zeitvorgaben aus Lehrererfahrung:**
- Anwesenheit erfassen: **unter 30 Sekunden**
- Standard-Elternmail: **unter 30 Sekunden** (1 Klick)
- Brief aus Baustein: **unter 2 Minuten**
- Neue Aufgabe erstellen: **unter 2 Minuten**

### Admin-Interface (Desktop)

**Tab-Navigation oben:**
```
[ Übersicht ] [ Stundenplan ] [ Klassen ] [ Personal ] [ Kommunikation ] [ Berichte ]
```

---

## 3. Lernplattform (Pädagogisches Konzept)

### Evidenzbasierte Kernmethoden

**Spaced Repetition (SM-2-Algorithmus)**
Inhalte werden algorithmisch nach individueller Fehlerquote wiedereinplant. Kurze tägliche Sessions (5–15 Min.) sind effektiver als wöchentliche Lernmarathons.

```typescript
function sm2(
  quality: 0 | 1 | 2 | 3 | 4 | 5,
  repetitions: number,
  easeFactor: number,
  interval: number
): { nextInterval: number; nextEF: number; nextReps: number } {
  if (quality < 3) {
    return { nextInterval: 1, nextEF: easeFactor, nextReps: 0 };
  }
  const nextEF = Math.max(
    1.3,
    easeFactor + 0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)
  );
  const nextInterval =
    repetitions === 0 ? 1 : repetitions === 1 ? 6 : Math.round(interval * nextEF);
  return { nextInterval, nextEF, nextReps: repetitions + 1 };
}
```

**Retrieval Practice (Abrufübung)**
Jede Lerneinheit endet mit aktiven Fragen – kein reines Lesen. Unmittelbares erklärendes Feedback ("Nicht ganz — hier ist der Denkfehler: ..."), nie nur "richtig/falsch".

**Mastery Learning**
Kein Fortschritt zu Modul B ohne ~80% Korrektheit bei Modul A. Nicht 100% – das erzeugt Perfektionismusdruck.

### Mikro-Didaktik einer Lerneinheit

```
1. Aktivierung (1–2 Min.)   → Kurze Wiederholungsfrage aus vorheriger Einheit
2. Input (2–5 Min.)         → Prägnanter Inhalt + Verständnisfrage nach jedem Abschnitt
3. Anwendung (2–5 Min.)     → Retrieval Practice mit erklärendem Feedback
4. Zusammenfassung (1 Min.) → Schüler formuliert Gelerntes in eigenen Worten
5. Ausblick                 → "Beim nächsten Mal: ..." – Neugier wecken
```

### Optimale Lerneinheitenlängen

| Klasse | Einheit | Max. Session |
|---|---|---|
| 1–2 | 3–5 Min. | 10–12 Min. |
| 3–4 | 5–8 Min. | 15 Min. |
| 5–7 | 8–12 Min. | 20–25 Min. |
| 8–10 | 10–15 Min. | 30 Min. |
| 11–13 | 15–20 Min. | 45 Min. |

**Nach jeder Session wird aktiv zur Pause aufgefordert** – das unterscheidet pädagogisch verantwortliches Design von suchtförderndem Design.

### Differenzierung (Adaptives Lernen – transparent)

Kein Schwarzbox-Algorithmus. Der Schüler versteht was passiert:

- **Rückstand:** Rückkopplung zu Vorwissen, kleinere Schritte, mehr Scaffolding – keine stigmatisierenden Labels
- **Regelbereich:** Standardpfad mit adaptiver Fehleranalyse
- **Vorsprung:** Transferaufgaben, fächerübergreifende Verbindungen, optionaler Peer-Tutoring-Modus

**Warnung:** Automatische Kanalisation ohne Lehrereingriff reproduziert Bildungsungleichheit. Menschliche Supervision bleibt unerlässlich.

### Gamification (sparsam, bildungsfördernd)

**Rein:** Lern-Streak, XP, Level (1–20), Fach-Badges

**Bewusst draußen gelassen:**
- Leaderboards/Ranglisten → Scham-Potenzial, kontraproduktiv
- Zufallsmechanismen → Suchtmechanismus (variable Belohnungspläne)
- Zeitdruck → erhöht Angst
- Virtuelle Währungen
- Mehr als 2 Push-Notifications/Tag

---

## 4. Stundenplan-System

### Die Realität (aus Lehrersicht)

Stundenplanung ist kein Raster – es ist ein Constraint-System:

**Lehrkräfte-Restriktionen:**
- Teilzeitkräfte (50%, 75%) mit festen Nicht-Verfügbarkeitstagen
- Deputatsstunden (Sollstundenzahl mit Überschreitungsdokumentation)
- Springer-Stunden / Vertretungspuffer
- Persönliche Einschränkungen ("nie vor 8:30 Uhr")

**Raumrestriktionen:**
- Fachraum-Bindung (Chemieraum nur Chemie/Bio, Informatikräume, Sporthalle, Musik, Kunst)
- Kapazitäten, verfügbare Ausstattung (Beamer, Labor, etc.)
- Halbierungsgruppen (zwei Lehrer brauchen denselben Raum zur gleichen Zeit)

**Schulorganisatorische Realität:**
- Konferenztage, Projekttage, Prüfungszeiten
- Klausurpläne (kein Schüler zwei Klausuren am gleichen Tag)
- Epochenunterricht (Fächer nur im ersten/zweiten Halbjahr)
- Vertretungsplan muss Lehrerrestriktionen automatisch kennen

### Algorithmus (Constraint-Satisfaction-Problem)

NP-schweres Problem → Hybridlösung:

**Phase 1: Greedy-Heuristik (schnelle Initiallösung)**
```
Sortiere Fächer nach Engpass (wenige Lehrer → zuerst planen)
Für jede Klasse × Fach × benötigte Wochenstunden:
  → Finde alle validen (Lehrer, Raum, Slot)-Tripel
  → Wähle bestes Soft-Constraint-Ergebnis (greedy)
Ergebnis: ≥80% befüllter Plan
```

**Phase 2: Simulated Annealing (Optimierung)**
- Zufällige Moves (Swap/Verschiebung)
- Nur Moves ohne Hard-Constraint-Verletzung
- Akzeptiere schlechtere Lösungen mit abnehmender Temperatur (Exploration vs. Exploitation)
- Laufzeit: 2–10 Minuten via BullMQ-Job-Queue
- Fortschrittsanzeige per WebSocket/SSE

**Phase 3: Interaktive Nachkorrektur**
- Konflikte rot markiert
- Drag & Drop zum manuellen Korrigieren
- Live-Validierung gegen Hard Constraints

**Constraint-Kategorien:**
```
HARD (müssen erfüllt sein):
  H1: Lehrer nicht doppelt belegt
  H2: Raum nicht doppelt belegt
  H3: Klasse nicht doppelt belegt
  H4: Lehrer-"unavailable"-Restriktionen
  H5: Raum hat nicht die nötigen Features

SOFT (Zielfunktion minimieren):
  S1: Lehrer "preferred"-Zeiten
  S2: Keine Lehrerstunden am letzten Slot wenn möglich
  S3: Gleiche Fächer nicht an Folgetagen
  S4: Freistunden für Schüler minimieren
  S5: max_consecutive_hours Lehrer
```

---

## 5. Brief-Baustein-System

### Das Problem (aus Lehrerperspektive)

Jeder Lehrer schreibt jedes Jahr dieselben Briefe:
- Schuljahresbeginn (Materialien, Erwartungen, Kontaktinfos)
- Klassenfahrt-Ankündigung mit Einverständniserklärung
- Datenschutzerklärung Fotos
- "Kind gefährdet zu wiederholen" (mit rechtlichen Besonderheiten)
- Elternsprechtag-Einladung
- Fehlzeiten-Mahnung
- Nachschreibe-Termin

**Serienbrief ist absolut zwingend** – personalisierter Brief für 28 Elternteile in 90 Sekunden.

### UX-Flow: "Brief zusammenklicken"

**Kritisch:** Nie mit leerem Editor starten → Abbruchrate zu hoch.

**Schritt 1: Anlass wählen**
```
Was möchten Sie kommunizieren?
[Termin/Veranstaltung] [Wichtige Information]
[Erlaubnis/Einverständnis] [Ausflug/Exkursion]
[Lernstand/Noten] [Individuell/Frei]
```

**Schritt 2: Bausteine-Canvas (2-Spalten)**
```
┌──────────────────┬──────────────────────────────┐
│  BAUSTEINE       │  IHR BRIEF                   │
│                  │                              │
│  Briefkopf       │  [Schule XY, Datum auto] ✎  │
│  Anrede          │  [Sehr geehrte Eltern,] ✎   │
│  ─────────────── │  [Sie erhalten diesen...] ✎ │
│  Textblöcke:     │                              │
│  • Einleitung    │  + Block hinzufügen          │
│  • Terminblock   │                              │
│  • Erlaubniszettel│ [Mit freundlichen...] ✎    │
│  • Rückmeldung   │                              │
│  • Freitext      │  Live-Vorschau (A4)  ↓       │
└──────────────────┴──────────────────────────────┘
```

- **Pflichtblöcke** (Briefkopf, Anrede, Grußformel) mit Lock-Icon, editierbar aber nicht entfernbar
- **Drag & Drop** + Klick-Alternative für Accessibility
- **Inline-Edit** direkt im Brief (kein Modal)
- **Live-Vorschau** des A4-Dokuments

**Schritt 3: Empfänger & Versand**
- Empfänger: Alle Klassen / Einzelne Klassen / Einzelne Schüler (Chips, multiselect)
- Versandweg: In-App / PDF zum Ausdrucken / E-Mail an Eltern
- Kein "Sind Sie sicher?"-Dialog → stattdessen 30-Sekunden-Undo-Snackbar

**Handlebars-Template-Engine für Variablen:**
```
{{student.full_name}}      → aus DB automatisch
{{student.class.name}}     → aus DB automatisch
{{school.name}}            → aus DB automatisch
{{current_date}}           → Helper
{{teacher.salutation}}     → Helper (Herr/Frau + Name)
{{custom.grund_fehltage}}  → manuell eingeben
```

---

## 6. Klassenverwaltung

### Anwesenheit

- **Unter 30 Sekunden** – Klassenliste, Tipp-Tipp-Tipp, fertig
- Nachträglicher Klick für Zuspätkommer
- **Automatische Fehlzeiten-Warnung** bei Schwellenwert (je Bundesland konfigurierbar)
- Fehlzeiten-Mahnung an Eltern: **1 Klick** (Standardtext)

### Noten

- **Offline-Fähigkeit zwingend** – Deutschland hat schlechtes WLAN in Schulen
- Flexible Gewichtung (mündlich/schriftlich, nach Schulform konfigurierbar)
- Halbjahresnoten berechnen lassen + manuelle Anpassung ohne Bestätigungsdialoge
- Export für Bundesland-spezifische Zeugnissoftware

### Gesprächsdokumentation

- Datum, Inhalt in Stichworten, Teilnehmer, vereinbarte Maßnahmen
- Wichtig wenn es später rechtlich wird

---

## 7. Technische Architektur

### Tech-Stack

```
Frontend (Mobile):  React Native (Expo) – iOS + Android + Web-Fallback
Offline-Store:      WatermelonDB (SQLite-Sync)
Server-State:       React Query (Stale-While-Revalidate)
Backend:            Node.js + Fastify
API:                REST + tRPC (typsicher)
Auth:               Keycloak (DSGVO-konform, SAML/OIDC, selbst hostbar)
Datenbank:          PostgreSQL 16 (Row-Level Security)
Cache/Sessions:     Redis
Job-Queue:          BullMQ + Redis (Stundenplan-Berechnung, Massen-Mails)
File-Storage:       MinIO (S3-kompatibel, selbst hostbar, kein AWS)
Template-Engine:    Handlebars (Briefe)
PDF-Export:         Puppeteer
Hosting:            Hetzner (Deutschland) / IONOS / BwCloud
```

### Kernentitäten (vereinfacht)

```sql
users               -- Schüler, Lehrer, Eltern, Admin (DSGVO: Soft-Delete)
schools             -- Mandant (Multi-School-fähig)
classes             -- 10b, Schuljahr
class_memberships   -- historisiert (Klassenwechsel möglich)
parent_student_links -- m:n, bis zu 2 Erziehungsberechtigte
teacher_profiles    -- Fächer, Maximalstunden
teacher_constraints -- unavailable / preferred / max_consecutive
rooms               -- Kapazität, Features (beamer, lab, etc.)
subjects            -- mit Raum-Feature-Anforderungen
time_slots          -- abstrakte Stundenraster
schedule_entries    -- Klasse × Fach × Lehrer × Raum × Slot
letter_blocks       -- Baustein-Bibliothek
letter_templates    -- geordnete Baustein-Kombination
letter_instances    -- gesendete Briefe (eingefroren zum Sendezeitpunkt)
learn_modules       -- Lerneinheiten
user_progress       -- SM-2-Fortschritt, offline-fähig
consents            -- DSGVO-Einwilligungen, Eltern bei Minderjährigen
```

### Offline-First-Architektur (Mobile Learning)

```
App öffnen (mit Netz):
  1. Delta-Sync: GET /api/sync?since={timestamp} → nur Änderungen
  2. Asset-Pre-Download: Bei WLAN → nächste 5 Module vorladen
  3. Upload-Queue: pending user_progress hochladen

Offline:
  → WatermelonDB lokal schreiben
  → is_synced = false
  → Kein Fehler anzeigen, alles läuft lokal

Konfliktlösung:
  → Server: source of truth für Modulinhalte
  → Client: source of truth für user_progress (last-write-wins)
```

---

## 8. DSGVO & Datenschutz

### Pflichtanforderungen für deutsche Schulen

**Hosting:** Ausschließlich EU, idealerweise Deutschland (Hetzner, IONOS, BwCloud)

**Datensparsamkeit (Art. 5 DSGVO):**
- Learning Analytics nur pseudonymisiert, nie mit Personenbezug
- Kein individuelles Klick-Tracking für Lehrer/Schulleitung sichtbar
- Aggregierte Klassendaten statt Einzelprofil-Überwachung

**Löschkonzept:**
```
Schüler verlässt Schule:
  → Soft-Delete sofort
  → Nach 30 Tagen: Personenfelder anonymisieren
  → Nach Aufbewahrungsfrist (je Bundesland 5–10 Jahre): Hard-Delete
  → Automatisiert via pg_cron / BullMQ-Cron
```

**Einwilligung bei Minderjährigen:**
- Unter 16 Jahren: Elterliche Einwilligung in DSGVO Art. 8
- Consent-Tabelle mit Widerrufsmöglichkeit
- Lernhistorien dürfen nach Schulabschluss nicht weitergegeben werden

**Rollenbasierter Datenzugriff:**
```
Schüler:      Nur eigene Daten
Lehrer:       Nur Klassen die er unterrichtet
Eltern:       Nur eigene Kinder
Schuladmin:   Alle Daten der eigenen Schule
Systemadmin:  4-Augen-Prinzip + Audit-Log
```

**Was nie passieren darf:**
- US-Cloud-Services (kein Google Drive, kein AWS S3 öffentlich)
- Kommerzialisierung von Schülerlernverhalten für Drittanbieter
- Leaderboards / individueller Lernvergleich zwischen Schülern
- Schulnoten-Äquivalente aus Lernapp-Daten berechnen

---

## 9. Onboarding

### Schüler: "First Success in 5 Minuten"

```
1. Schulcode eingeben (6-stellig, von Schule vergeben) – 30 Sek.
2. Vorausgefüllte Daten bestätigen ("Bist du Leon Müller aus 6A?") – 20 Sek.
3. Avatar wählen (8 Tier-Avatare, kein Foto-Upload) – optional
4. Erste echte Lerneinheit starten (kein Tutorial) – Onboarding = erster Erfolg
```

Kein verpflichtendes Tutorial. Kontextuelle Tooltips beim ersten Antreffen eines Features.

### Lehrer: Workflow zeigen, nicht erklären

```
1. E-Mail-Verifizierung
2. Klassen übernehmen (Admin hat vorausgefüllt, Lehrer bestätigt nur)
3. Ersten Brief erstellen (geführt, 3 Min.) → direkt in Baustein-System
```

Onboarding endet mit echtem gesendeten Brief, nicht mit "Fertig!"-Screen.

### Admin: Setup-Wizard (unterbrechbar)

```
[■■■□□] Schritt 3 von 5
✅ 1. Schuljahr & Semesterdaten
✅ 2. Klassen anlegen (CSV-Import verfügbar)
→ 3. Lehrer anlegen & zuweisen
□  4. Stundenplan erstellen
□  5. Schüler importieren
```

CSV-Import zwingend – keine manuelle Eingabe von 500 Schülern. Fehlerhafte Zeilen einzeln anzeigen, nicht Gesamt-Import blockieren.

---

## 10. Design-System

### Farbpalette

```
Primär-Blau    #1E6FD9  – Vertrauen, modern (kein Spielzeug-Look)
Akzent-Grün    #27AE60  – Erfolg, Fortschritt
Warn-Orange    #E67E22  – Hinweise, Änderungen (kein Rot für Warnungen)
Fehler-Rot     #C0392B  – Nur echte Fehler
Hintergrund    #F8F9FA  – Fast-Weiß, nicht blendend
Text primär    #1A1A2E  – Kein reines Schwarz
```

Rollen-spezifische Akzente: Schüler-App bunter, Lehrer gedämpfter, Admin business-feel.

### Typografie

**Inter** (Open Source, ausgezeichnete Lesbarkeit):
- H1: Bold 32px / 1.25 line-height
- Body: Regular 16px / **1.6 line-height** (wichtig für Lesbarkeit!)
- Mobile: Niemals unter 14px

### Spacing

8px-Grid. Border-Radius: 8px Cards, 4px Buttons. Shadows sehr flach.

### Barrierefreiheit (WCAG 2.1 AA)

- Kontrast: min. 4.5:1 für Text
- Touch-Targets: min. 44×44px (iOS) / 48×48dp (Android)
- Informationen nie nur durch Farbe (immer + Icon + Text)
- **Dyslexia-Modus** (OpenDyslexic, erhöhter Zeilenabstand)
- **Hoher Kontrast-Modus**
- Audio-Option für Lerninhalte (vorgelesen)

---

## 11. Kritische UX-Fallstricke

| Fallstrick | Problem | Lösung |
|---|---|---|
| Leerer Brief-Editor | 50% brechen sofort ab | Anlass-Auswahl als obligatorischer erster Schritt |
| Session-Timeout ohne Speichern | Vertrauensverlust | Auto-Save alle 30 Sek. + State-Preservation nach Re-Login |
| Notification-Overload | Schüler deaktivieren alles | Max. 2 Push/Tag für Schüler |
| Stundenplan als reines Grid | Nutzlos für Schüler | Kontextangereichert: Lehrer, Raum, offene HAs per Tap |
| Pflicht-Tutorial | Frustration, Abbruch | Kein Tutorial; kontextuelle Tooltips |
| Desktop-UI auf Mobile gequetscht | Unleserlich, kleine Touch-Targets | Schüler-App: Mobile First entwickeln |
| Leaderboards | Beschämung, kontraproduktiv | Bewusst weggelassen |
| Feature-Parität für alle | Kognitive Überlastung | Strikte Rollentrennung |
| Updates ohne Ankündigung | Lehrer verloren im Unterricht | Changelog + Ankündigung vor Update |
| Kein Export | Lock-in, Vertrauensverlust | Export von Noten, Material, Briefen von Anfang an |

---

## 12. Rollout & Phasen

### MVP (Monat 1–3)

- Benutzerverwaltung + Keycloak Auth
- Klassen + manueller Stundenplan (noch kein Algorithmus)
- Mobile-App Grundgerüst + Offline-Sync
- Anwesenheit + Noten (Basis)
- DSGVO-Grundlagen (Löschkonzept, RLS)

### Phase 2 (Monat 4–6)

- Brief-Baustein-System + Serienbriefe
- Lernmodule + SM-2-Algorithmus
- Stundenplan-Algorithmus Phase 1 (Greedy)
- Fehlzeiten-Warnsystem
- Eltern-Portal (Basis)

### Phase 3 (Monat 7–9)

- Simulated-Annealing-Optimierung für Stundenplan
- Adaptives Lernen (Differenzierung)
- Analytics (DSGVO-konform pseudonymisiert)
- Audit-Trail vollständig
- Bundesland-spezifische Konfigurationen (Noten, Versetzungsregeln, Fehlzeiten)

---

## 13. Pädagogische Warnung: Wann schadet die Plattform?

1. **Verarmung des Lernbegriffs** – Nur messen was messbar ist (Faktenwissen) und Kreativität/Soziales abwerten
2. **Digitale Spaltung** – Schüler ohne Smartphone/WLAN strukturell benachteiligen → Offline-Modus, Geräte für Bedürftige, keine Pflichtnutzung
3. **Algorithmische Ungleichheit** – Adaptiver Algorithmus ohne regelmäßige Bias-Audits und Lehrerübersteuerung
4. **Überwachungskultur** – Detailliertes Klick-Tracking → Lernangst, Lernen für das System statt für sich
5. **Elterlicher Überdruck** – Echtzeit-Zugriff Eltern → Kontrolldruck → dem Kind schaden
6. **Substitution statt Ergänzung** – Lehrkräfte die Plattform als Unterrichtsersatz nutzen

**Das stärkste pädagogische Ziel einer solchen Plattform:** Sie macht sich selbst überflüssig. Schüler die durch SchoolHub lernen wie man lernt, brauchen die Plattform irgendwann nicht mehr als Krücke.

---

*Konzept erarbeitet durch: Software-Architekt-Agent, UX-Designer-Agent, Pädagogen-Agent, Lehrer-Agent (15 Jahre Berufserfahrung, Gymnasium)*
