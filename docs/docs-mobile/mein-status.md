---
title: "Mein Status und Abwesenheiten"
slug: /docs-mobile/mein-status
---

# Mein Status und Abwesenheiten

Mit deinem persönlichen Status sagst du deiner Organisation, ob du gerade verfügbar bist. Dafür muss dein Admin bei dir **Status melden** einschalten. Ist das nicht der Fall, zeigt der Bereich **Status** einen Hinweis. Wie Admins das einrichten, steht unter [Status und Verfügbarkeit](/docs/status-und-verfuegbarkeit).

## Die Status

| Status | Bedeutung |
| --- | --- |
| **1** Unterwegs | über Funk oder Handy erreichbar |
| **2** Verfügbar | in der Nähe |
| **3** Einsatz übernommen | nur wenn deine Organisation ihn nutzt |
| **4** Im Einsatz | gebunden |
| **6** Nicht verfügbar | nicht alarmieren |

## Status melden

1. Öffne unten **Status**.
2. **Wie lange?** Wähle eine Dauer: 1, 3 oder 8 Stunden, **bis morgen 06:00** oder mit **Bis …** eine eigene Uhrzeit. Ohne Wahl gilt der Status **bis auf Weiteres**.
3. **Welcher Status?** Tippe auf den Status. Ein Tipp meldet sofort.

![Status melden: erst die Dauer, dann der Status](/img/ui/app/ios-status.png)

Hast du eine Dauer gewählt, legst du unter **Danach** fest, welcher Status anschließend gilt. Eine Frist gibt es nur für 1, 2 und 6. Jede neue Meldung, ob in der App oder per Funk, beendet die Frist.

Status 4 hat keine Frist. Er gilt, bis du ihn zurücksetzt oder der Einsatz endet. Status 3 hat ebenfalls keine Frist: An der Einsatzstelle stellst du auf 4. Bist du lange auf 3, fragt die App nach.

Funk und App sind gleichrangig: Die jüngste Meldung gilt.

### Für welche Organisationen

Unter **Gilt für** siehst du alle Organisationen, in denen du deinen Status meldest. Ein Status gilt für alle eingeschalteten Organisationen. Mit dem Schalter nimmst du eine Organisation aus.

### Status und Rückmeldung

Gibst du bei einem Einsatz **Komme**, stellt dich der Server auf Status 4. Meldest du danach **Komme nicht** oder endet der Einsatz, bekommst du den Status von vorher zurück. Hast du in der Zwischenzeit selbst einen anderen Status gemeldet, bleibt dieser.

### Erinnerungen

Vergisst du, deinen Status zurückzustellen, fragt die App nach einer bestimmten Zeit nach. Wann das passiert, legt dein Admin fest. In der Mitteilung kannst du den Status direkt setzen.

### Verlauf

Unter **Verlauf** siehst du je Organisation deinen aktuellen Status, woher er kommt (App, Funk, Abwesenheit, Rückmeldung), seit wann er gilt und was danach kommt, darunter die letzten Wechsel.

![Verlauf mit aktuellem Status und letzten Wechseln](/img/ui/app/ios-status-verlauf.png)

## Abwesenheiten

Urlaub, Arbeitszeiten oder Schichten trägst du als Abwesenheit ein. Der Server stellt dich dann zur richtigen Zeit auf Status 6 oder 1 und danach wieder auf 2. Folgt direkt eine weitere Abwesenheit, geht es mit deren Status weiter.

Öffne **Status › Abwesenheiten**. Oben wechselst du zwischen **Kalender** und **Einträge**.

![Kalender der Abwesenheiten](/img/ui/app/ios-abwesenheiten-kalender.png)

Im Kalender siehst du deine Abwesenheiten als Balken: dunkel für Status 6, gelb für Status 1. Unter **Einträge** stehen sie als Liste.

![Abwesenheiten als Liste](/img/ui/app/ios-abwesenheiten-eintraege.png)

### Abwesenheit eintragen

Tippe auf **+** und wähle unter **Wie oft?**:

* **Einmalig**: zum Beispiel Urlaub, Lehrgang oder Krankheit. Du gibst Beginn und Ende an, ganztägig oder mit Uhrzeit.
* **Regelmäßig**: zum Beispiel die Arbeitszeit. Du wählst die Wochentage, die Uhrzeit und ab wann, auf Wunsch bis wann, das gilt.
* **Schichtplan**: siehe unten.

Dann legst du fest:

* **Titel** und, wenn du willst, einen **Grund**. Den Grund sehen nur du und die Verfügbarkeitsverwaltung, alle anderen sehen nur „nicht verfügbar“.
* den **Status während der Abwesenheit**: 6 (nicht verfügbar) oder 1 (unterwegs, über Funk oder Handy erreichbar)
* **15 Min. vorher ankündigen**: Die App meldet sich kurz vorher. In der Mitteilung kannst du um 30 Minuten verschieben oder den Status sofort setzen.

Die **Vorschau** zeigt die nächsten Termine. Mit **Sichern** speicherst du.

![Neue Abwesenheit mit Titel, Zeitraum und Status](/img/ui/app/ios-abwesenheit-formular.png)

Läuft gerade eine Abwesenheit, beendest du sie mit **Jetzt beenden**: Du bist dann sofort auf Status 2, nur für heute.

### Schichtplan

Für Schichtdienst legst du zuerst deine Schichten an, zum Beispiel „Früh 06:00–14:00“ mit Kürzel und Farbe. Nachtschichten enden am Folgetag. Danach tippst du die Schichten auf die Tage im Kalender. „Frei“ löscht die Schicht eines Tages.

Für feste Schichtsysteme nimmst du **Muster wiederholen**: Die Schichten ab dem ersten Tag des Musters werden bis zum Enddatum wiederholt, freie Tage bleiben frei.

Hat die Verwaltung einen Schichtzyklus für dich angelegt, kannst du in der App nur Titel, Status und Ankündigung ändern.
