# SchoolHub – Prototype-Planning-Dokument

> Zweck: Feedback-Erhebung vor Vollentwicklung.  
> Zielgruppe der Demo: Schulleiter + Lehrer (getrennte Sessions).  
> Grundsatz: Der Prototyp soll Klarheit schaffen, nicht beeindrucken.

---

## 1. Prototype-Ziel & Erfolgskriterien

### Was wir lernen wollen

Wir wissen nicht, was Schulen wirklich brauchen. Der Prototyp beantwortet folgende Fragen – nicht mehr, nicht weniger:

| # | Hypothese | Methode |
|---|---|---|
| H1 | Lehrer leiden am meisten unter dem Aufwand für Elternkommunikation (Briefe, Mails) | Demo Brief-Baustein + Reaktionsbeobachtung |
| H2 | Anwesenheitserfassung unter 30 Sekunden ist ein echter Schmerzpunkt | Lehrer testen den Flow selbst |
| H3 | Schulleiter entscheiden nach Verwaltungsaufwand, nicht nach pädagogischen Features | Schulleiter-Interview |
| H4 | Lehrer sehen Lernmodule als Zusatzaufwand (Erstellung), nicht als Entlastung | Direkte Frage + Prototyp-Reaktion |
| H5 | Der Stundenplan ist ein Problem das bereits gelöst ist (andere Software) oder aktiv brennt | Interview |
| H6 | Schüler nutzen ihr Handy ohnehin – eine App wäre für sie selbstverständlich | Beobachtung + Lehrermeinung |

### Erfolgskriterien der Demo-Runde

**Grünes Licht zum Weiterbauen, wenn:**
- Mindestens 2 von 3 Lehrern nennen spontan einen konkreten Anwendungsfall den sie sofort nutzen würden
- Der Schulleiter fragt nach Pricing oder Datenschutz-Zertifizierung (= echtes Interesse)
- Mindestens ein Feature erzeugt eine "das hätte ich gebraucht"-Reaktion

**Stop-Signal (pivoten), wenn:**
- Lehrer sagen "wir haben schon X" für mehr als 2 der gezeigten Features
- Keine emotionale Reaktion auf den Brief-Baustein (= kein Schmerzpunkt)
- Schulleiter nennt aktiv ein Kaufhindernis das strukturell nicht lösbar ist (z.B. Pflicht-IT-System des Schulträgers)

---

## 2. Was in den Prototypen kommt (und was nicht)

### Das 20%-Prinzip: Was zeigt den Kern-Wert?

Der Wert von SchoolHub liegt in drei Versprechen:
1. Briefe in unter 2 Minuten
2. Anwesenheit in unter 30 Sekunden
3. Schüler lernen selbstständig weiter (Handy)

Alles was diese drei Versprechen nicht direkt belegt, kommt nicht in den Prototypen.

---

### Was ECHT funktionieren muss (kein Fake)

Diese Flows müssen interaktiv und fehlerfrei durchlaufbar sein – sie sind das Herzstück der Demo:

| Feature | Warum echt? | Aufwand |
|---|---|---|
| Brief-Baustein: Anlass wählen → Bausteine zusammenklicken → PDF-Vorschau | Das ist das Hauptversprechen – Fake wirkt unglaubwürdig | Mittel |
| Anwesenheitsliste: Klasse auswählen → Schüler antippen → Speichern (inkl. Zeitmessung) | Lehrer sollen es selbst ausprobieren | Gering |
| Schüler-Dashboard: "Heute"-Screen mit Stunden + Aufgaben | Schüler-Perspektive greifbar machen | Gering |
| Login mit zwei Rollen (Lehrer / Schulleiter) | Verschiedene Perspektiven zeigbar | Gering |

---

### Was "fake" sein darf (Clickthrough / Hardcoded)

| Feature | Fake-Variante |
|---|---|
| Datenbank mit echten Schülerdaten | Hardcoded Demo-Klasse "6A" mit 20 fiktiven Schülern |
| Serienbriefe an echte Eltern | PDF-Vorschau zeigen, kein echter Versand |
| Notenerfassung | Statische Noten-Tabelle, keine Berechnungslogik |
| Lernmodule Schüler | 1 einziges durchklickbares Beispielmodul (Mathe "Brüche") |
| Stundenplan | Statisch befülltes Grid, nicht editierbar |
| Benachrichtigungen | Statische Liste, keine echten Push-Notifications |
| SM-2-Algorithmus | Nicht vorhanden – einfache lineare Lernsequenz |
| Offline-Sync | Nicht vorhanden |

---

### Was komplett weggelassen wird

Diese Module sind zu komplex, zu erklärungsintensiv oder für die Kernfrage irrelevant:

| Modul | Begründung |
|---|---|
| Stundenplan-Algorithmus | Greedy/Simulated Annealing zeigen nichts Sichtbares – Demo-Wert null |
| Vertretungsplan | Folge-Feature, kein primärer Schmerzpunkt in Discovery-Phase |
| Keycloak / SAML-Integration | Technische Infrastruktur, für Demo unsichtbar |
| Stoffsammlung / Contribution-Gate | Zu erklärungsbedürftig, kein sofortiger WOW-Effekt |
| Admin-Schulverwaltung | Schulleiter interessiert Output, nicht Admin-Backend |
| Eltern-Portal | Dritte Zielgruppe, überlastet die Demo |
| Adaptives Lernen / Differenzierung | Feature der Vollversion, im Prototyp nicht sinnvoll simulierbar |
| DSGVO-Consent-Flow | Wichtig für Produkt, tötet Demo-Momentum |
| Gesprächsdokumentation | Nischen-Feature, nicht für Discovery-Phase |

---

## 3. Tech-Stack für Prototypen

### Grundsatz: Geschwindigkeit vor Korrektheit

Der Prototyp-Code wird weggeworfen. Keine Infrastruktur bauen die sich "richtig" anfühlt.

### Empfohlener Stack

| Schicht | Tool | Begründung |
|---|---|---|
| Frontend | **Next.js 14** (App Router) | React-Kenntnisse übertragbar, Routing out-of-the-box, schnelles Deployment |
| Styling | **Tailwind CSS** + shadcn/ui | Fertige Komponenten, kein Design-System von null aufbauen |
| Demo-Daten | **JSON-Fixtures** (hardcoded) | Keine Datenbank nötig, sofort änderbar |
| PDF-Vorschau Brief | **react-pdf** oder iframe mit HTML-Print-CSS | Kein Puppeteer-Setup nötig |
| Hosting | **Vercel** (kostenlos, sofort) | Link schickbar, keine Server-Konfiguration |
| Mobilansicht Schüler | Gleiche Next.js-App, responsive Breakpoint | Kein React Native für Prototyp – zu aufwendig |
| Auth-Simulation | Einfacher hardcoded Login (Email + "Passwort" ohne echte Validierung) | Kein Keycloak, kein JWT |

### Was explizit nicht verwendet wird

- Keine echte Datenbank (kein PostgreSQL, kein Prisma)
- Kein Redis, kein BullMQ
- Kein React Native / Expo
- Kein Keycloak
- Keine tRPC-API-Schicht

### Zeitschätzung

| Phase | Aufgabe | Zeit |
|---|---|---|
| Tag 1 | Setup Next.js + Tailwind + shadcn, Routing-Struktur, Demo-Daten als JSON | 1 Tag |
| Tag 2–3 | Login (2 Rollen), Lehrer-Dashboard, Anwesenheits-Flow | 2 Tage |
| Tag 4–5 | Brief-Baustein-System (Anlass → Bausteine → Vorschau) | 2 Tage |
| Tag 6 | Schüler-Dashboard "Heute"-Screen + 1 Lernmodul durchklickbar | 1 Tag |
| Tag 7 | Polish, Bugfixes, Demo-Daten prüfen, Deployment auf Vercel | 1 Tag |
| **Gesamt** | | **7 Werktage (1,5–2 Wochen mit Puffer)** |

Ein einzelner Entwickler mit Next.js/React-Erfahrung schafft das in 2 Wochen. Kein Team nötig.

---

## 4. Demo-Skript

### Setup vor der Demo

- Laptop mit Chrome, Vollbild, Zoom auf 110%
- Vercel-Link auf Handy (für Schüler-Ansicht)
- Demo-Daten: Schule "Gymnasium Musterstadt", Klasse "6A", Lehrer "Frau Schmidt", 20 Schüler
- 2 Browser-Tabs offen: Lehrer-Login + Schüler-Login

---

### Session A: Schulleiter (15 Minuten)

**Ziel:** Schulleiter soll den Gesamtnutzen verstehen und seine echten Prioritäten nennen.

| Zeit | Was | Wie |
|---|---|---|
| 0:00–1:00 | Einstieg ohne Pitch | "Ich zeige Ihnen einen frühen Prototypen. Bitte sagen Sie laut was Sie denken – auch wenn es negativ ist. Das ist der Punkt." |
| 1:00–3:00 | Problem benennen | "Welche Software nutzen Sie heute für Stundenplan, Briefe, Noten?" Erst zuhören, dann zeigen. |
| 3:00–6:00 | Brief-Baustein zeigen | Als Schulleiter: "Angenommen Sie wollen alle Eltern über den Wandertag informieren." → Anlass "Ausflug" → Bausteine zusammenklicken → PDF-Vorschau. Uhr laufen lassen: "Das dauert 90 Sekunden." |
| 6:00–9:00 | Lehrer-Perspektive andeuten | "Jetzt zeige ich kurz was Ihre Lehrer täglich sehen." → Anwesenheits-Flow zeigen, aber nicht tief einsteigen. |
| 9:00–12:00 | Schüler-App auf Handy | Handy rübergeben: "Das sieht ein Schüler morgens." → "Heute"-Screen, Lernmodul antippen. Nichts erklären – beobachten was der Schulleiter selbst klickt. |
| 12:00–15:00 | Offene Fragen | Feedback-Fragebogen (mündlich durchgehen, s. Abschnitt 5) |

**Nicht zeigen beim Schulleiter:**
- Admin-Backend
- Technische Architektur
- Algorithmen
- DSGVO-Details (nur erwähnen wenn gefragt)

---

### Session B: Lehrer (20 Minuten, idealerweise 2–3 Lehrer gleichzeitig)

**Ziel:** Lehrer sollen die Tools selbst anfassen. Beobachtung wichtiger als Erklärung.

| Zeit | Was | Wie |
|---|---|---|
| 0:00–2:00 | Einstieg | "Ohne Erklärung: Hier ist ein Login. Sie sind Frau Schmidt. Was würden Sie als erstes klicken?" → Beobachten, nicht eingreifen. |
| 2:00–7:00 | Anwesenheit selbst ausprobieren | Laptop übergeben. "Es ist Montag, 8:00 Uhr, Klasse 6A steht vor Ihnen." Zeitmessung starten. Wie lange brauchen sie? Was fragen sie? |
| 7:00–14:00 | Brief selbst bauen | "Sie wollen Eltern über den Elternsprechtag informieren. Bauen Sie den Brief." Nicht helfen. Jeden Hänger notieren. |
| 14:00–17:00 | Schüler-App zeigen | Handy mit Schüler-Login zeigen. "Das würde ein Schüler aus Ihrer Klasse sehen. Was fällt Ihnen auf?" |
| 17:00–20:00 | Feedback-Fragebogen | Mündlich, s. Abschnitt 5. Reihenfolge: erst spontane Reaktion, dann Strukturfragen. |

**Kritische Beobachtungspunkte:**
- Wo pausieren sie und suchen etwas?
- Was sagen sie laut?
- Was klicken sie als erstes?
- Wann lachen oder seufzen sie?
- Was fragen sie "geht das auch mit..."?

---

## 5. Feedback-Fragebogen

### Für den Schulleiter

**Prioritäten & Schmerzpunkte**
1. "Welche drei Verwaltungsaufgaben kosten Ihre Lehrer am meisten Zeit pro Woche?"
2. "Haben Sie aktuell ein System das Sie ersetzen würden – und wenn ja, warum haben Sie es noch nicht ersetzt?"
3. "Welche Funktion die Sie gerade gesehen haben würde Ihnen persönlich am meisten nutzen?"

**Entscheidungsstruktur**
4. "Wer bei Ihnen entscheidet über die Einführung neuer Software – Sie, der Schulträger, oder gemeinsam?"
5. "Gibt es Software die Ihr Schulträger vorschreibt und die wir kompatibel sein müssten?"
6. "Was wäre das größte Hindernis um SchoolHub einzuführen? (Kosten / Datenschutz / Lehrerakzeptanz / IT-Integration)"

**Signal-Fragen**
7. "Wenn SchoolHub morgen fertig wäre – würden Sie es einführen wollen? Was müsste noch da sein?"
8. "Würden Sie uns mit einem anderen Schulleiter in Kontakt bringen für ein weiteres Gespräch?"

---

### Für Lehrer

**Direktes Erleben**
1. "Was hat Sie beim Ausprobieren überrascht – positiv oder negativ?"
2. "Wo haben Sie nach etwas gesucht und es nicht gefunden?"
3. "Die Anwesenheitsliste – wäre das schneller oder langsamer als wie Sie es heute machen?"

**Schmerzpunkte aufdecken**
4. "Wie lange brauchen Sie heute für einen Standard-Elternbrief? (Wirklich, nicht die offizielle Antwort)"
5. "Was davon machen Sie noch analog auf Papier, obwohl Sie es eigentlich digital wollten?"
6. "Haben Sie gerade eine Aufgabe die Sie nächste Woche unangenehm finden? Was ist das?"

**Lernmodule & Schüler**
7. "Würden Sie selbst Lernmaterialien für SchoolHub erstellen – oder wäre das Zusatzaufwand?"
8. "Glauben Sie Ihre Schüler würden die App nutzen? Welche Ihrer Schüler nicht?"
9. "Was dürfte eine Plattform wie diese auf keinen Fall haben oder tun?"

**Entscheidung**
10. "Wenn Sie entscheiden könnten: Welche zwei Features brauchen Sie am dringendsten?"

---

### Für Schüler (optional, wenn Zeit)

Schüler nicht in formale Befragung zwingen – lieber 5 Minuten Handy geben und beobachten.

Falls doch Fragen:
1. "Was würdest du auf dem 'Heute'-Screen als erstes antippen?"
2. "Nutzt du schon eine App für die Schule? Welche? Was nervt dich daran?"
3. "Wann und wo lernst du meistens Vokabeln oder wiederholst Stoff?"
4. "Würdest du die App auf dein Handy laden wenn dein Lehrer es nicht vorschreibt?"

---

## 6. Entscheidungsmatrix

### Auswertung nach der Feedback-Runde

Für jede Hypothese (H1–H6 aus Abschnitt 1) wird nach den Sessions ein Score vergeben:

| Signal | Bedeutung |
|---|---|
| Spontane positive Reaktion ohne Nachfrage | Starkes Bestätigen (+2) |
| Bestätigung nach Nachfrage | Schwache Bestätigung (+1) |
| Neutrale Reaktion / kein Kommentar | Unklar (0) |
| Kritische Nachfrage / Bedenken | Warnsignal (−1) |
| Aktive Ablehnung / "haben wir schon" | Widerlegung (−2) |

### Entscheidungsregeln

**Weiterbauen (grünes Licht), wenn:**
- H1 (Brief-Baustein) oder H2 (Anwesenheit) Score ≥ +2: Brief-Baustein und Anwesenheit sind zwingend ins MVP
- Schulleiter stellt Folgefrage zu Pricing/Datenschutz: Schulleiter als Early Adopter wahrscheinlich
- Mindestens 2 Lehrer nennen einen konkreten Eigenanwendungsfall
- Gesamtscore über alle Hypothesen ≥ +4

**Pivoten / Scope anpassen, wenn:**
- H1 und H2 beide Score ≤ 0: Kern-Versprechen trifft keinen Schmerz → komplettes Rethinking nötig
- Schulleiter nennt Kaufhindernis: struktureller Blocker (Schulträger-Pflichtlösung, kein Budget)
- Lehrer nennen aktiv ≥ 2 konkurrierende Tools die sie bereits lösen: Marktsättigung prüfen

**Spezifische Pivot-Szenarien:**

| Feedback-Ergebnis | Konsequenz |
|---|---|
| "Brief-System ist toll, aber wir drucken alles aus, keine E-Mail an Eltern" | MVP ohne digitalen Versand, PDF-Export priorisieren |
| "Anwesenheit machen wir mit Papierzettel, funktioniert gut" | Anwesenheit aus MVP-Scope herausnehmen, nicht priorisieren |
| "Lernmodule würde ich nie selbst erstellen" | Lernmodul-Erstellung deprioritieren, Import-Funktion oder fertige Inhalte prüfen |
| "Der Stundenplan ist unser größtes Problem" | Stundenplan-Modul höher priorisieren als geplant |
| "Wir haben alles in Teams/SharePoint" | Microsoft-Integration prüfen oder Zielgruppe auf nicht-Microsoft-Schulen eingrenzen |
| "Datenschutz / DSGVO – das würde unser Datenschutzbeauftragter nie durchlassen" | DSGVO-Dokumentation & Zertifizierung als MVP-Blocker identifiziert → sofort angehen |

### Nachdem die Matrix ausgefüllt ist

Resultat dokumentieren in: `FEEDBACK-AUSWERTUNG.md` (nach den Demo-Sessions anlegen)

Entscheidung innerhalb von 48 Stunden nach letzter Demo-Session – nicht länger warten.

---

## 7. Timeline

### Woche 1–2: Prototyp bauen

| Tag | Aufgabe | Output |
|---|---|---|
| Tag 1 | Next.js Setup, Tailwind + shadcn, JSON-Demo-Daten, Routing-Grundstruktur | Laufende App auf localhost |
| Tag 2 | Login-Screen (2 Rollen), Lehrer-Dashboard, Navigation | Lehrer kann sich "einloggen" |
| Tag 3 | Anwesenheits-Flow vollständig (Klasse → Liste → Speichern → Bestätigung) | Kernfeature 1 fertig |
| Tag 4 | Brief-Baustein: Anlass-Auswahl + Bausteine-Canvas | Hälfte Kernfeature 2 fertig |
| Tag 5 | Brief-Baustein: Vorschau + "Senden"-Button (Fake) | Kernfeature 2 fertig |
| Tag 6 | Schüler-Dashboard "Heute" + 1 Lernmodul (Brüche, 3 Screens) | Kernfeature 3 fertig |
| Tag 7 | Responsive Check (Handy), Bugfixes, Deployment Vercel, Demo-Daten finalisieren | Prototyp live |

**Meilenstein Ende Woche 2:** Prototyp auf Vercel, intern durch Demo-Geber getestet, Demo-Skript geprobt.

---

### Woche 3: Demo-Vorbereitung & Termine

| Aufgabe | Wer | Wann |
|---|---|---|
| Interner Testlauf der Demo (Rollenspiel: einer spielt Schulleiter) | Demo-Geber + Entwickler | Tag 8 |
| Feedback nach Testlauf einarbeiten | Entwickler | Tag 9 |
| Demo-Termin Schulleiter vereinbaren | Demo-Geber | So früh wie möglich |
| Demo-Termin Lehrer-Gruppe vereinbaren | Demo-Geber | So früh wie möglich |
| Fragebogen ausdrucken / digital vorbereiten | Demo-Geber | Tag vor Demo |

---

### Woche 3–4: Demo-Sessions & Auswertung

| Aufgabe | Output |
|---|---|
| Session A: Schulleiter-Demo | Notizen + Scoring H1–H6 |
| Session B: Lehrer-Demo (2–3 Lehrer) | Notizen + Beobachtungen + Scoring |
| Auswertung Entscheidungsmatrix | Go / Pivot / Stop Entscheidung |
| FEEDBACK-AUSWERTUNG.md schreiben | Dokumentation für nächste Phase |
| Entscheidung: MVP-Scope finalisieren | Backlog für Vollentwicklung |

**Meilenstein Ende Woche 4:** Schriftliche Entscheidung über Weiterbauen / Pivoten liegt vor. MVP-Scope ist definiert.

---

### Gesamtübersicht

```
Woche 1   [████████████████] Prototyp bauen
Woche 2   [████████░░░░░░░░] Prototyp fertig + interner Test
Woche 3   [░░░░████████████] Demo-Sessions (Schulleiter + Lehrer)
Woche 4   [████████████░░░░] Auswertung + Entscheidung
```

**Total: 4 Wochen von Kickoff bis zur fundierten Bauentscheidung.**

---

## Anhang: Was dieser Prototyp bewusst nicht beweist

- Skalierbarkeit (100 Schulen gleichzeitig)
- DSGVO-Konformität im Detail
- Offline-Fähigkeit
- Performance auf alten Android-Geräten
- Integration mit Schulträger-Systemen
- Bundesland-spezifische Noten- und Versetzungsregeln
- Stundenplan-Algorithmus-Qualität

Diese Punkte sind real und müssen beantwortet werden – aber erst nach dem Prototypen-Feedback. Wer diese Probleme vor dem Kundengespräch löst, baut am Markt vorbei.

---

*Dokument erstellt: Mai 2026*  
*Status: Arbeitsversion – nach Demo-Sessions aktualisieren*
