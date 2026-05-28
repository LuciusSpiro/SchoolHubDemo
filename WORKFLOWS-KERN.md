# SchoolHub — Kern-Workflows

**Leitprinzip:** Der Mensch ist die Schwachstelle. Jeder Schritt der manuellen Aufwand erfordert,
wird nicht oder falsch gemacht. SchoolHub muss so gebaut sein, dass der Widerstand des Nichtstuns
*höher* ist als der Widerstand des Mitmachens.

**Geräte:**
- Schulleitung → Desktop-PC (Planung, Verwaltung, Einrichtung)
- Lehrkraft     → Tablet oder Handy (im Unterricht, spontan)
- Schüler       → Nur Handy (kein Laptop vorausgesetzt)

**Grundregel:** Die Schulleitung richtet ein. Alles Weitere läuft automatisch.

---

## Das Fundament: Einmal einrichten, dauerhaft profitieren

Die Schulleitung gibt **einmalig** ins System ein:

```
  Welche Klassen gibt es?
  Welche Lehrkraft unterrichtet welche Klasse, welches Fach, wann, in welchem Raum?
  Welche Schüler sind in welcher Klasse?
```

Das ist die einzige Voraussetzung. Danach kennt das System:
- Jeden Termin jeder Lehrkraft
- Jeden Termin jedes Schülers
- Welche Klasse welche Hausaufgaben bekommt

Ohne dieses Fundament läuft nichts. Mit ihm läuft fast alles von selbst.

---

## Lehrkraft — Die 4 Kernmomente

> Lehrkraft hat Tablet oder Handy. Eingabe muss unter 10 Sekunden möglich sein.
> Sonst passiert es nicht.

---

### Moment 1 · Tagesstart (einmal morgens, passiv)

Das System weiß, was heute ansteht. Die Lehrkraft bekommt es — ohne etwas zu tun.

```
┌─────────────────────────────────────────────────────┐
│  Push · 07:20 Uhr                                   │
│                                                     │
│  Guten Morgen, Frau Schmidt                         │
│  ─────────────────────────────────────────────      │
│  Heute 3 Stunden:                                   │
│  · 1. Std  07:45  Mathematik 6A  →  R204            │
│  · 4. Std  10:25  Mathematik 7B  →  R204            │
│  · 5. Std  11:25  Physik 8C      →  R301            │
│                                                     │
│  Nichts Besonderes heute.                           │
└─────────────────────────────────────────────────────┘
```

Wenn es Änderungen gibt:

```
┌─────────────────────────────────────────────────────┐
│  Push · 07:20 Uhr                                   │
│                                                     │
│  ⚠ Physik 8C (5. Std) wurde verschoben             │
│  Raum R301 → Raum R205                              │
│                                                     │
│  Heute 3 Stunden:  ...                              │
└─────────────────────────────────────────────────────┘
```

**Aufwand Lehrkraft: 0.** Nur lesen.

---

### Moment 2 · Kurz vor der Stunde (kontextuell, 5 Min vorher)

```
┌─────────────────────────────────────────────────────┐
│  Push · 07:40 Uhr                                   │
│                                                     │
│  In 5 Min · Mathematik 6A · R204                   │
│  ─────────────────────────────────────────────      │
│  Letztes Mal (Di, 12. Mai):                        │
│  Gleichungen — Einführung                           │
│                                                     │
│  Aufgegebene Hausaufgabe:                           │
│  S. 47 Nr. 3–8 · fällig heute                      │
│                                                     │
│         [ Hausaufgabe hinzufügen ]                  │
└─────────────────────────────────────────────────────┘
```

Lehrkraft sieht mit einem Blick:
- Wo sie hinmuss
- Was zuletzt dran war
- Welche Hausaufgabe die Klasse heute mitbringt

**Aufwand Lehrkraft: 0.** Der Button für Moment 3 ist schon da.

---

### Moment 3 · Hausaufgabe eintragen (das kritische Moment)

Das ist der einzige Moment, wo die Lehrkraft **aktiv etwas tun muss**.
Deshalb muss es so einfach sein wie eine WhatsApp-Nachricht.

**Ablauf:**
Lehrkraft tippt auf `[ Hausaufgabe hinzufügen ]` — direkt aus der Push-Notification
oder aus der App heraus während/nach der Stunde.

```
┌─────────────────────────────────────────────────────┐
│  Hausaufgabe · Mathematik 6A                        │
│  ─────────────────────────────────────────────      │
│                                                     │
│  Was?   [ S. 47 Nr. 3–8__________________ ]        │
│                                                     │
│  Bis wann?                                          │
│  [ Morgen ]  [ Übermorgen ]  [ Freitag ]           │
│                                                     │
│              [ Speichern ]                          │
└─────────────────────────────────────────────────────┘
```

- Klasse und Fach sind **automatisch vorausgefüllt** (aus dem Stundenplan)
- Datum: 3 Schnellwahl-Buttons, kein Kalender-Picker
- Freitext für den Inhalt
- **Gesamtdauer: 10–15 Sekunden**

Die Hausaufgabe erscheint sofort bei allen Schülern der Klasse.
Eltern sehen sie ebenfalls, ohne dass die Lehrkraft etwas Weiteres tut.

**Aufwand Lehrkraft: 10–15 Sekunden.**

---

### Moment 4 · Raumänderung oder Stundenausfall (reagieren)

Wenn die Schulleitung eine Änderung einträgt:

```
┌─────────────────────────────────────────────────────┐
│  Push · sofort                                      │
│                                                     │
│  Physik 8C morgen (5. Std) ausgefallen             │
│  Schulleitung hat Vertretung zugewiesen:            │
│  Herr Braun übernimmt.                              │
└─────────────────────────────────────────────────────┘
```

Lehrkraft muss nichts tun. Sie ist informiert.

---

### Was Lehrkräfte NICHT tun müssen

```
  ✗  Stundenplan irgendwo eingeben   →  kommt von der Schulleitung
  ✗  Klassen irgendwo anlegen        →  kommt von der Schulleitung
  ✗  Schüler zuordnen               →  kommt von der Schulleitung
  ✗  Kalender pflegen               →  wird aus dem Stundenplan generiert
  ✗  Mehrere Apps offen halten      →  alles kommt als Push
```

Die Lehrkraft bringt nur eines ein: **den Text der Hausaufgabe.**
Alles andere kennt das System bereits.

---

## Schüler — Die 3 Kernmomente

> Schüler hat nur ein Handy. Kein aktiver Input erwartet außer: App installieren.

---

### Moment 1 · Abends: Vorbereitung für morgen (20:00 Uhr)

```
┌─────────────────────────────────────────────────────┐
│  Push · 20:00 Uhr                                   │
│                                                     │
│  Morgen · Donnerstag, 15. Mai                       │
│  ─────────────────────────────────────────────      │
│  6 Stunden                                          │
│  1. Mathematik   2. Deutsch   3. Englisch           │
│  4. Sport        5. Physik    6. Biologie            │
│                                                     │
│  Mitnehmen:                                         │
│  📐 Taschenrechner  (Mathe)                         │
│  👟 Sportzeug       (Sport)                         │
│                                                     │
│  Hausaufgaben fällig:                               │
│  · Mathe: S. 47 Nr. 3–8                            │
│  · Deutsch: Aufsatz überarbeiten                    │
└─────────────────────────────────────────────────────┘
```

Der Schüler liest das abends beim Ranzen packen.
Keine App öffnen nötig — die Information kommt zu ihm.

**Aufwand Schüler: 0.** Nur lesen.

> **Was vorausgesetzt wird:** Schulleitung hat den Stundenplan eingetragen.
> Lehrkraft hat die Hausaufgabe eingetragen.
> Das „Mitnehmen"-Mapping (Mathe = Taschenrechner) ist einmalig hinterlegt.

---

### Moment 2 · Morgens: Vertretungsplan (personalisiert, nur bei Änderung)

**Normale Tage: kein Push.** Kein Rauschen, kein Ignorieren lernen.

Wenn sich etwas ändert:

```
┌─────────────────────────────────────────────────────┐
│  Push · 07:15 Uhr                                   │
│                                                     │
│  Deine 3. Stunde fällt heute aus                   │
│  Bio · Herr Lange · krank                           │
│                                                     │
│  Nächste Stunde: Sport 10:25 Uhr · Halle           │
└─────────────────────────────────────────────────────┘
```

Nicht: "Hier ist der Vertretungsplan für alle 34 Klassen."
Sondern: **nur das, was diesen Schüler betrifft.**

Das ist der Moment, wo Schüler die App freiwillig ihren Freunden empfehlen.

**Aufwand Schüler: 0.** Nur lesen.

---

### Moment 3 · Jederzeit: Hausaufgaben-Liste (bei Bedarf öffnen)

```
┌─────────────────────────────────────────────────────┐
│  Hausaufgaben                                       │
│  ─────────────────────────────────────────────      │
│  Heute fällig                                       │
│  ● Mathe        S. 47 Nr. 3–8                      │
│  ● Deutsch      Aufsatz überarbeiten               │
│                                                     │
│  Morgen                                             │
│  ○ Englisch     Vokabeln Unit 5                    │
│                                                     │
│  Freitag                                            │
│  ○ Biologie     S. 62 Fragen beantworten           │
└─────────────────────────────────────────────────────┘
```

Keine Lehrerbriefe, keine Kalenderansicht, keine Profilseite.
Nur: Was ist auf? Wann ist es fällig?

**Aufwand Schüler: App öffnen.**

---

### Was Schüler NICHT tun müssen

```
  ✗  Stundenplan eingeben            →  kommt von der Schulleitung
  ✗  Hausaufgaben selbst erfassen    →  kommt von der Lehrkraft
  ✗  Fächer konfigurieren            →  kommt von der Klasse
  ✗  Täglich die App öffnen          →  wichtige Infos kommen als Push
```

---

## Die Verbindung: Warum es nur funktioniert wenn alle mitmachen

```
  SCHULLEITUNG (Desktop)
  gibt einmalig ein:
  Klassen · Lehrkräfte · Stundenplan · Räume
          │
          │  generiert automatisch:
          ▼
  LEHRKRAFT (Tablet/Handy)
  bekommt: Tagesübersicht, Vor-Stunden-Kontext
  gibt ein: Hausaufgaben-Text (10 Sek.)
          │
          │  erscheint automatisch bei:
          ▼
  SCHÜLER (Handy)
  bekommt: Abend-Push, Vertretungs-Push, HA-Liste
  tut: nichts (außer lesen)
          │
          │  sehen automatisch:
          ▼
  ELTERN (optional, Handy)
  sehen: Stundenplan des Kindes, fällige Hausaufgaben
  bekommen: Push wenn Zettel unterschrieben werden soll
```

**Das schwächste Glied ist die Lehrkraft.**
Wenn sie die Hausaufgabe nicht einträgt, bricht die Kette.
Deshalb: Die App muss das Eintragen zum bequemsten Weg machen —
durch den Push direkt vor der Stunde mit dem Button schon bereit.

---

## Was explizit NICHT in v1 gehört

```
  Kein digitales Klassenbuch          →  rechtlich nicht möglich
  Keine Notenerfassung                →  zu komplex, andere Systeme schon da
  Keine Videoanrufe                   →  gibt es schon (Teams, Zoom)
  Kein Lernmaterial-Upload in v1      →  schön, aber kein Kernbedarf
  Keine SV-Features in v1             →  wichtig, aber nicht Kaufgrund
  Keine Eltern-Chat-Funktion          →  Datenschutz, Scope zu groß
```

**Fokus v1:** Stundenplan sichtbar machen. Hausaufgaben übermitteln.
Vertretungen personalisiert pushen. Das ist genug für echten Alltags-Nutzen.

---

## Erfolgskriterium

```
  Lehrkraft denkt:  "Ich tippe die Hausaufgabe in 10 Sekunden ein —
                     das ist weniger Aufwand als es auf die Tafel zu schreiben."

  Schüler denkt:    "Die App sagt mir abends was ich einpacken muss
                     und morgens ob eine Stunde ausfällt. Ich brauche sonst nichts."

  Schulleitung denkt: "Ich pflege den Stundenplan einmal und
                       der Rest läuft von selbst."
```
