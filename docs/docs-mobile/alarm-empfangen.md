---
title: "Alarm empfangen"
slug: /docs-mobile/alarm-empfangen
---

# Alarm empfangen

## Die Einsatzliste

Unter **Einsätze** stehen die aktuellen Einsätze, der neueste oben. Das Symbol rechts zeigt die Art des Einsatzes, nach deiner Rückmeldung erscheint dort dein Rückmeldesymbol. Ein Tipp öffnet den Einsatz.

![Einsatzliste mit zwei Einsätzen](/img/ui/app/ios-einsaetze.png)

Ist ein Einsatz auf dem Server geschlossen, entfernt die App ihn beim nächsten Start aus der Liste. Einen Einsatz löschst du selbst, indem du ihn nach links wischst und auf den Papierkorb tippst. Das löscht ihn nur auf deinem Gerät.

## Der Alarmbildschirm

Kommt ein Alarm, klingelt die App und zeigt den Einsatz mit allen Angaben, die dein Admin für deine Gruppe freigegeben hat: Stichwort, Meldung, Einsatzort, Objekt, Leitstelle, wer ausgelöst hat, als was du alarmiert bist und die alarmierten Einsatzmittel.

![Alarmbildschirm mit Einsatzdaten und den Knöpfen Komme und Komme nicht](/img/ui/app/ios-alarm.png)

Oben rechts startest du die **Navigation** zum Einsatzort. Die App öffnet dazu Google Maps oder die Karten-App deines Handys.

Ein **Infoalarm** ist mit „Info Alarm“ gekennzeichnet. Er informiert dich, du musst nicht anrücken.

## Rückmeldung geben

Mit **Komme** oder **Komme nicht** gibst du deine Rückmeldung. Deine Antwort ist farbig markiert, du kannst sie bis zum Ende des Einsatzes ändern.

Hinter **⋮** findest du weitere Rückmeldungen, wenn dein Admin sie eingerichtet hat, zum Beispiel **komme nach** oder **auf Nachforderung**.

![Weitere Rückmeldeoptionen komme nach und auf Nachforderung](/img/ui/app/ios-alarm-mehr.png)

Meldest du deinen [persönlichen Status](mein-status.md), stellt **Komme** dich auf Status 4 (im Einsatz). Meldest du danach **Komme nicht** oder endet der Einsatz, bekommst du deinen Status von vorher zurück.

Auf Android kannst du auch direkt aus der Mitteilung antworten, siehe [Besonderheiten Android](androidguidefuerbenutzer.md#rückmeldung-aus-der-mitteilung).

## Die Ansichten eines Einsatzes

Unten wechselst du zwischen den Ansichten:

| Ansicht | Inhalt |
| --- | --- |
| **Alarm** | das Wichtigste zum Einsatz und deine Rückmeldung |
| **Infos** | weitere Angaben wie Einsatznummer, Mitteiler und Zeitstempel. Führungskräfte finden hier **Beenden** und **Abbrechen**. |
| **Map** | der Einsatzort auf der Karte |
| **Feedback** | wer kommt, mit welchen Qualifikationen |
| **Status** | der Status der Fahrzeuge |

![Ansicht Infos mit Einsatznummer, Mitteiler und Zeitstempeln](/img/ui/app/ios-alarm-infos.png)

### Map

Die Karte zeigt den Einsatzort mit einer Markierung. Mit den Knöpfen oben blendest du Hydranten (OpenFireMap) und Bahnstrecken ein oder aus und wechselst die Kartenart. Unten rechts springt die Karte zu deinem Standort. Welche Grundkarte und Ebenen voreingestellt sind, legst du in den [Einstellungen](einstellungen.md#karte) fest.

![Einsatzort auf der Karte](/img/ui/app/ios-alarm-map.png)

### Feedback

Hier siehst du, wer kommt. Oben wählst du die Darstellung:

* **Liste**: alle Rückmeldungen nach Art, mit Uhrzeit
* **Matrix**: wer kommt und welche Qualifikationen er mitbringt
* **Qualifikation**: je Qualifikation, wer sie mitbringt

Oben steht die **Stärke anrückend** in der Form Einheitsführer / Unterführer / Mannschaft / Gesamt.

![Feedback als Matrix mit Stärke und Qualifikationen](/img/ui/app/ios-alarm-feedback.png)

![Feedback als Liste](/img/ui/app/ios-alarm-feedback-liste.png)

### Status

Der Status der Fahrzeuge, die dein Admin für dich freigegeben hat: **nach Einheit**, **nach Status** oder in den **Übersichten**, die dein Admin angelegt hat.

![Fahrzeugstatus in einer Übersicht](/img/ui/app/ios-alarm-status-uebersichten.png)

## Einsatzabbruch

Wird ein Einsatz abgebrochen, bekommst du eine Meldung wie bei einem Alarm: **Einsatzabbruch · nicht mehr anrücken**. Im Einsatz steht dann oben der Hinweis mit dem Grund, Rückmeldungen sind nicht mehr nötig.

Der Abbruch klingt so wie vorher der Alarm des Einsatzes: auch im Lautlos-Modus, normal oder gar nicht. Den Ton stellst du unter **Einstellungen › Einsatzabbruch** ein, siehe [Einstellungen](einstellungen.md#töne).

Hast du **Komme nicht** gemeldet, bekommst du keine Abbruchmeldung.

## Infoalarm

Ein Infoalarm informiert dich über einen Einsatz, ohne dass du anrücken sollst. Er hat einen eigenen Ton und meldet sich auch außerhalb deiner [Zeitsteuerung](einstellungen.md#zeitsteuerung). Ob er den Lautlos-Modus durchbricht, legst du unter **Einstellungen › Infoalarm** fest.
