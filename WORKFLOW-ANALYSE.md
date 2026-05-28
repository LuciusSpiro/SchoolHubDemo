# SchoolHub — Workflow-Analyse & strategische Positionierung

**These:** SchoolHub ist keine Feature-Sammlung. SchoolHub ist das erste System, das die Arbeitsabläufe einer Schule so miteinander verknüpft, dass Daten nur einmal erfasst werden — und dann automatisch dort verfügbar sind, wo sie gebraucht werden.

---

## Das Kernproblem: Fragmentierung und Medienbrüche

Heute arbeitet eine Schule mit 8–15 nicht verbundenen Werkzeugen:

```
Schulverwaltungssystem (SchILD / ASV / SAXSVS)
    ↔  kein Datenaustausch  ↔
Stundenplanprogramm (Untis / indiware)
    ↔  kein Datenaustausch  ↔
Notenerfassung (Excel der Lehrkräfte)
    ↔  kein Datenaustausch  ↔
Elternkommunikation (E-Mail + WhatsApp + Briefe)
    ↔  kein Datenaustausch  ↔
Lernplattform (Moodle — kaum genutzt)
    ↔  kein Datenaustausch  ↔
Klassenbuch (DigiClass o.ä.)
    ↔  kein Datenaustausch  ↔
Materialverwaltung (Festplatte, USB-Stick, Schulserver)
    ↔  kein Datenaustausch  ↔
SV-Organisation (WhatsApp + Google Docs + Doodle)
```

**Jeder Medienbruch kostet Zeit.** Daten werden mehrfach eingetippt. Informationen gehen verloren. Entscheidungen werden auf Basis veralteter Daten getroffen.

**SchoolHub löst das** — indem jeder Schritt im System strukturierte Daten produziert, die der nächste Schritt direkt verarbeitet. Kein Copy-Paste. Kein Fax. Kein "Ich schick dir das Excel nochmal."

---

## Workflow 1: Das Schuljahr planen (Schulleitung)

### Die Abhängigkeitskette — alles blockiert alles

```
Schüleranmeldungen / Abgänger erfassen
            ↓ (blockiert)
Klassen bilden (Constraints: Sprache, Geschlecht, Konflikte)
            ↓ (blockiert)
Lehrerdeputate berechnen (Pflichtstunden – Ermäßigungen)
            ↓ (blockiert)
Fach-Lehrer-Klassen zuordnen
            ↓ (blockiert)
Raumkapazitäten prüfen
            ↓ (blockiert)
Stundenplan erstellen
            ↓ (blockiert)
Schulstart kommunizieren
```

Fehler im ersten Schritt propagieren sich durch die gesamte Kette. Heute passiert das alles in getrennten Excel-Dateien, E-Mails und separaten Systemen — ohne Prüfung, ob die Schritte konsistent sind.

### Schmerzpunkte heute

| Schritt | Werkzeug heute | Wo Zeit verloren geht |
|---|---|---|
| Schülerlisten | Manueller Import aus Landesportalen | 3–5 Tage Sekretariat |
| Klassenbildung | Schulleiter: Zettel und Gedächtnis | Keine Transparenz, keine Nachvollziehbarkeit |
| Deputatsberechnung | Excel (fehleranfällig, bundeslandspezifisch komplex) | Korrekturrunden mit Schulamt |
| Fach-Lehrer-Zuordnung | E-Mail-Kette ohne Struktur | Wünsche nicht strukturiert erfasst |
| Stundenplan | Untis/indiware — Datentransfer manuell | Tage bis Wochen Eingabeaufwand |
| Kommunikation | Export in PDF → jede Plattform separat | Bei Änderungen: alles nochmal |

### SchoolHub-Workflow

1. **Import** aus Landesportalen (CSV/XML) → Schülerdaten einmalig erfassen
2. **Klassenbildungs-Assistent** mit Constraint-Regeln → Drag & Drop, automatische Balance-Prüfung
3. **Deputatsmodul** mit bundeslandspezifischen Regelwerken → automatische Kapazitätsberechnung mit Frühwarnung ("Mathematik: 12h Unterdeckung")
4. **Präferenz-Workflow** für Lehrkräfte → strukturiert Wünsche, Qualifikationen, Verfügbarkeiten einreichen
5. **Bidirektionale Schnittstelle** zu Untis/indiware → Daten fließen automatisch
6. **Einmal-Klick-Export** in alle Kanäle (App, Web, Infodisplays)

### Laufendes Schuljahr: Vertretungsmanagement

Der tägliche Stressherd. Heute: Telefonkette um 7:00 Uhr, manuelle Suche nach verfügbaren Lehrkräften, Vertretungsplan dreimal neu tippen.

```
SchoolHub-Workflow:
Krankmeldung eingeht
    ↓
Echtzeit-Verfügbarkeitsmatrix öffnet sich
(Wer hat Freistunde? Welches Fach? Wie viele Mehrarbeitsstunden bereits?)
    ↓
Automatischer Vorschlag der optimalen Vertretung
    ↓
Ein-Klick-Zuweisung
    ↓
Alle Betroffenen werden automatisch notifiziert
(Push-App, SMS, Display-Update — gleichzeitig)
    ↓
Stunde wird automatisch im Deputat-Konto verbucht
```

**Zeitersparnis:** 30–60 Minuten täglich für die Schulleitung.

---

## Workflow 2: Der Lehreralltag (Lehrkraft)

### Das eigentliche Problem: Das fragmentierte Gedächtnis

Eine Lehrkraft unterrichtet 150–200 Schüler in 5–8 Klassen. Sie hat zu jedem Schüler Wissen: Notenentwicklung, Beobachtungen, Elterngespräche, besondere Umstände. Dieses Wissen liegt heute verteilt auf Post-its, in Notizbüchern, in E-Mails, im Gedächtnis.

Wenn das Zeugnis geschrieben werden soll, ist vieles vergessen oder nicht auffindbar.

### Vier Kern-Workflows

**a) Stundenprotokoll → Zeugnis (verbundener Workflow)**
```
Heute: Lehrer notiert nach der Stunde → Post-it, Notizbuch, E-Mail an sich selbst
       → Drei Monate später beim Zeugnis: Gedächtnis bemühen, meistens lückenhaft

SchoolHub: Nach der Stunde → 3 Sätze in SchoolHub (30 Sekunden)
           → Automatisch verknüpft mit Schüler-Profil, Lehrplan-Thema, Datum
           → Beim Zeugnis: 40 Protokolleinträge über Felix, automatisch zusammengefasst
              Notenentwicklung, Fehlzeiten, besondere Leistungen → Zeugnistextentwurf

Zeitersparnis: 6–8 Stunden → 90 Minuten pro Zeugnis
```

**b) Elternsprechtag (Vorbereitung + Nachbereitung)**
```
Heute: Termine per E-Mail koordinieren (Kette aus 30 Nachrichten)
       Vorbereitung: Noten aus verschiedenen Quellen zusammensuchen
       Nachbereitung: erschöpft → nichts notiert → vergessen

SchoolHub: Eltern buchen ihren Slot direkt in der App (Terminbuchung)
           Vorbereitung: Pro Schüler automatische Zusammenfassung aus Protokollen
           Während/nach dem Gespräch: Kurze Notiz tippen → für nächstes Mal verfügbar
           Einladungsbrief: Automatisch generiert, individualisiert, mit Mock-Druck/E-Mail

Zeitersparnis: 4–5 Stunden Vorbereitung → 45 Minuten
```

**c) Material-Workflow (kollaborativ)**
```
Heute: Materialien auf Festplatten, USB, Schulserver → nicht verbunden
       Austausch per E-Mail → Versionen unklar, Verbesserungen gehen verloren
       Differenzierung: 3x dasselbe Arbeitsblatt manuell erstellen

SchoolHub Material-Bibliothek:
       Suche "Bruchrechnung Klasse 6" → alle Materialien von mir und Kollegen
       Bewertungen zeigen: welche Version ist die beste
       "Differenzieren": automatisch Basis/Standard/Erweiterung erzeugen
       Contribution Gate: Hochladen und reviewen schaltet Downloads frei
       → kollektive Verbesserung statt stiller Einzelarbeit

Zeitersparnis: Schwer quantifizierbar, aber: täglich 20–45 Min. Suchaufwand eliminiert
```

**d) Elternkommunikation (strukturiert statt WhatsApp-Chaos)**
```
Heute: Private E-Mails, WhatsApp um 22:30, 180 Eltern-Kontakte, kein Audit-Trail
       Datenschutz-Problem: private Accounts für dienstliche Kommunikation

SchoolHub: Rollenbasierter Kanal → "Bitte ausschließlich über SchoolHub"
           Elternanliegen landen mit Schülerkontext: aktuelle Noten, letzte Notizen
           Antwort in 3 Minuten statt 20 (weil alle Infos schon da sind)
           Vollständiger Verlauf — für alle Beteiligten mit Berechtigung nachvollziehbar
```

### Der Aha-Moment für Lehrkräfte

> "Ich öffne SchoolHub morgens. Ich sehe: meine heutigen Stunden, was ich vorbereitet habe, welche Elternanfragen offen sind. Wenn ich abends eine Note eintrage, ist sie automatisch für das Zeugnis verfügbar. Ich muss nichts doppelt tun. Keine 8 Tools mehr. Eines."

---

## Workflow 3: Der Schüleralltag (Schüler)

### Die Realität heute

Informationsquellen eines 14-Jährigen für seinen Schulalltag:
1. **WhatsApp-Klassen-Gruppe** — einzige verlässliche Echtzeit-Quelle (aber fehleranfällig)
2. **Foto des Stundenplans** — irgendwo in der Galerie zwischen 3000 anderen Bildern
3. **Gedächtnis** — meistens lückenhaft
4. **Schulaushang** — nur relevant wenn man daran vorbeiläuft

Hausaufgaben-System: WhatsApp-Gruppe fragen, wenn man es vergessen hat. Prüfungsvorbereitung: 2 Tage vorher alles reinpauken. Wichtige Zettel: liegen 3 Wochen im Ranzen.

### Drei kritische Workflows

**a) Der Morgen (tägliche Reibung)**
```
Heute: Klingelt zu spät → Instagram → WhatsApp-Gruppe: "fällt was aus?"
       → Ranzen packen ohne zu wissen was gebraucht wird → oft was vergessen

SchoolHub: Morgen-Push um 7:15 Uhr:
           "Heute 6 Stunden. Bio (3. Std) ausgefallen → Freistunde.
            Mitbringen: Sportzeug, Taschenrechner.
            Aufgaben fällig: Mathe S.47 · Deutsch Aufsatz"

Der Schüler öffnet die App bevor Instagram — wenn sie ihm das sagt, was er braucht.
```

**b) Vertretungsplan-Notification (DER Killer-Feature)**
```
Heute: Aushang (nur wenn man vorbeiliefe) / Schulwebsite (lädt langsam, Login vergessen)
       / Klassenchat (manchmal falsch) / man steht vor dem falschen Raum

SchoolHub: Personalisierte Push-Notification, nur was den Schüler betrifft:
           "Deine 1. Stunde (Mathe, R102) fällt heute aus.
            Nächste Stunde: Deutsch um 9:15 Uhr, Raum 204."

Das ist der Moment, wo ein Schüler seiner Freunden sagt: "Habt ihr die App?
Die sagt mir genau wann ich heute kommen muss."

Das ist Mund-zu-Mund-Propaganda in der Schülerschaft.
```

**c) Prüfungsvorbereitung (Prokrastinationsdurchbrecher)**
```
Heute: Nichts → Nichts → Nichts → 2 Tage vorher Panik → 3h pauken → alles vergessen

SchoolHub: Prüfung in 12 Tagen → Notification:
           "Mathe-Arbeit in 4 Tagen. Heute 20 Min?"
           Checkliste der Themen (vom Lehrer eingetragen)
           Kleiner Lernfortschritt täglich → kein Marathon mehr

Keine KI-Magie nötig — nur: zur richtigen Zeit die richtige Erinnerung.
```

### Was eine Schüler-App zum Scheitern bringt

- Lehrer füllt sie nicht — dann ist sie nutzlos
- Zu viele Tabs → Schüler findet sich nicht zurecht
- Zu viele Notifications → stumm geschaltet → tot
- Sieht aus wie eine Schulwebsite → freiwillig nie geöffnet
- Freunde nutzen sie nicht → kein sozialer Druck

**Designprinzip:** Die App muss sich anfühlen wie etwas das der Schüler **für sich** will — nicht wie ein Schulwerkzeug das Lehrer eingeführt haben.

---

## Workflow 4: Die Schülervertretung (SV)

### Das ungelöste Problem: Die SV als nicht-ernst-genommene Institution

Die SV scheitert heute nicht an fehlendem Engagement — sie scheitert daran, dass ihr die professionellen Werkzeuge fehlen, um von der Schulleitung ernst genommen zu werden.

Ein Instagram-Screenshot ist kein Argument. Ein Google Doc in Version 7 ist kein Argument. Eine WhatsApp-Umfrage mit 89 Klicks ist kein Argument.

**Aber:** Eine Schülerabstimmung mit 91% Beteiligung, ein formal dokumentierter Beschluss, ein strukturierter Antrag mit allen nötigen Informationen — das ist ein Argument.

### Vier SV-Workflows

**a) Sitzungs- und Beschluss-Management**
```
Heute: WhatsApp + Doodle + Google Docs (drei Tools) → Protokolle nicht auffindbar
       "Ich dachte du machst das" → häufigster Satz in SV-Sitzungen

SchoolHub SV-Workspace:
       → Terminplanung direkt in der Plattform
       → Protokoll-Template: Tagesordnung, Beschluss, Verantwortlichkeit, Frist
       → Aufgaben-Board: wer macht was bis wann — für alle sichtbar
       → Beschluss-Register: archiviert, durchsuchbar, für Schulleitung einsehbar
```

**b) Event-Antrag-Workflow**
```
Heute: Idee → WhatsApp-Chaos → irgendwann E-Mail an Schulleitung
       → "Antrag unvollständig" → nochmal → 3 Wochen später Antwort

SchoolHub:
       Strukturiertes Formular (Datum, Ort, Budget, Aufsicht, Risiko)
       → Direkt an Schulleitung mit Status-Tracking
       → "Eingegangen → In Prüfung → Genehmigt/Abgelehnt mit Begründung"
       → Live-Budgetübersicht: Gesamt/Verplant/Ausgegeben/Verfügbar

Keine verschollenen E-Mails mehr. Keine "Wir haben das nie erhalten."
```

**c) Schüler-Abstimmungen (repräsentativ statt Instagram)**
```
Heute: Instagram-Umfrage (340 Klicks bei 800 Schülern — repräsentativ? Unklar)
       WhatsApp-Status (ephemer, 24h weg)
       Zettel-Umfrage (20% Rücklauf)

SchoolHub:
       Abstimmung direkt in der App → jeder Schüler ist mit echtem Account dabei
       Anonyme Option für sensible Themen
       Ergebnis: "91% aller Schüler haben teilgenommen" → echte Repräsentativität
       PDF-Export für Schulleitung → seriöse Datengrundlage für Verhandlungen
```

**d) Übergabe-Workflow (institutionelles Gedächtnis)**
```
Heute: Jedes Jahr neues SV-Team → startet bei Null
       Kontakte zu Sponsoren im Handy eines Einzelnen → verloren
       Lessons Learned: nicht dokumentiert → gleiche Fehler jedes Jahr

SchoolHub:
       Alle Protokolle, Beschlüsse, Projekte bleiben auf der Plattform
       Kontakte als "SV-Ressource" gespeichert (nicht im Privathandy)
       Automatisches Übergabe-Paket: offene Projekte, Budget, Kontakte, Lessons Learned
       Neue Mitglieder: Onboarding für ihre Rolle (Kassierer, Schriftführer etc.)
```

### Das SV-Killer-Feature: Schulleitung-Liaison-Dashboard

Ein geteiltes Dashboard zwischen SV und Schulleitung:
- Offene Anträge mit Status ("Schulfest-Antrag: in Prüfung seit 5 Tagen")
- Aktuelle Schüler-Meinungsbilder mit Repräsentativitätsangabe
- SV-Beschlüsse formal dokumentiert
- Budget und Aktivitäten transparent

**Warum das strategisch wichtig für SchoolHub ist:**

Wenn SchoolHub die SV in eine ernst genommene Institution verwandelt, wird jeder SV-Vorsitzende SchoolHub gegenüber seiner Schulleitung empfehlen. Die SV ist der perfekte interne Botschafter — sie sitzt in jedem Schüler-Eltern-Lehrer-Netzwerk gleichzeitig.

---

## Der Jahresrhythmus: Wann welcher Workflow aktiv ist

```
AUG/SEP  Schuljahresvorbereitung
  ├── Schülerlisten importieren & bereinigen
  ├── Klassen bilden (Constraint-Assistent)
  ├── Deputate berechnen
  ├── Fach-Lehrer-Zuordnung (Präferenz-Workflow)
  ├── Räume zuordnen
  └── Stundenplan erstellen & kommunizieren

SEP–NOV  Schuljahresbeginn (Normalbetrieb)
  ├── Täglich: Vertretungsmanagement (30-90 Min → 5 Min)
  ├── Wöchentlich: Lehrkraft-Stundenprotokoll → Noten → Zeugnisvoraussetzung
  ├── Laufend: Elternkommunikation (konsolidiert)
  └── SV: Erstsitzung, Budget, Jahresplanung

OKT/NOV  Erstes Halbjahr Mitte
  ├── Elternsprechtag (1. Halbjahr)
  │   └── Terminbuchung → Vorbereitung → Einladung → Protokoll
  ├── Material-Bibliothek: Lehrkräfte teilen & bewerten
  └── SV: Events planen, Anträge stellen

DEZ/JAN  Erstes Halbjahr Ende
  ├── Zeugnis-Workflow (Notenerfassung → Vollständigkeitsprüfung → Zeugnistexte → Druck)
  ├── Zeugniskonferenz-Vorbereitung (Grenzfall-Report automatisch)
  └── Versetzungsentscheidungen → direkte Datenweitergabe für 2. Halbjahr

FEB–MAI  Zweites Halbjahr
  ├── Täglich: Vertretungsmanagement
  ├── APR/MAI: Elternsprechtag (2. Halbjahr)
  └── Klassenfahrten-Workflow (Planung → Genehmigung → Einverständnis → Abrechnung)

JUN/JUL  Schuljahresabschluss
  ├── Zeugnis-Workflow (Jahreszeugnis)
  ├── Versetzungen → Klassenumstrukturierung für nächstes Jahr
  ├── SV-Übergabe (automatisches Übergabe-Paket)
  └── Vorbereitungen für neues Schuljahr beginnen → Kreis schließt sich
```

---

## Die wichtigsten "Aha-Momente" je Persona

| Persona | Aha-Moment | Trigger |
|---|---|---|
| **Schulleiter** | "Ich sehe auf einem Bildschirm: wer heute fehlt, wer vertritt, was die Alternative ist — und ich bestätige mit einem Klick." | Vertretungsworkflow beim ersten Lehrerausfall |
| **Lehrkraft** | "Ich schreibe ein Zeugnis und das System hat alles, was ich über diesen Schüler je notiert habe — ich muss nicht raten." | Erstes Zeugnis mit SchoolHub-Daten |
| **Schüler** | "Die App hat mir um 7:15 Uhr gesagt dass meine erste Stunde ausfällt. Ich musste nicht erst in die Schule fahren." | Erster personalisierter Vertretungs-Push |
| **Schülervertreter** | "Die Schulleitung hat unseren Antrag sofort genehmigt, weil wir alle Daten strukturiert eingereicht haben — zum ersten Mal." | Erstes genehmigtes Event über den Antrag-Workflow |

---

## Strategische Schlussfolgerung: Verkaufsargument für Schulleiter

Beim Demo sollte SchoolHub nicht als "Verwaltungssoftware mit vielen Features" positioniert werden, sondern als Antwort auf diese eine Frage:

> **"Wie viele Stunden pro Woche verliert Ihre Schule durch Medienbrüche, doppelte Dateneingabe und fehlende Koordination?"**

Konservative Schätzung für eine 800-Schüler-Schule:
- Vertretungsmanagement: 30–60 Min/Tag × 200 Schultage = **100–200 Stunden/Jahr Schulleitung**
- Zeugnis-Vorbereitung: 6h × 40 Klassenlehrer = **240 Stunden/Jahr Lehrkräfte**
- Materialsuche: 20 Min/Tag × 60 Lehrkräfte × 200 Tage = **4.000 Stunden/Jahr Lehrkräfte**
- Elternsprechtag-Koordination: 3h × 40 Lehrkräfte × 2 Halbjahre = **240 Stunden/Jahr**

Das ist keine Software. Das ist Zeit zurück für das, was Schulen eigentlich können sollen: **unterrichten**.
