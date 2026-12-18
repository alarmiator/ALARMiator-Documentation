---
title: "Alte Einsätze pseudonymisieren und löschen"
slug: /aufbewahrung-von-einsatzdaten
---

# Alte Einsätze pseudonymisieren und löschen

In Einsätzen stehen oft sensible Dinge. Die solltest du nicht länger aufheben als nötig. ALARMiator kann dir das abnehmen und alte Einsätze nachts von selbst aufräumen.

Dafür gibt es zwei Schritte, die du getrennt ein- und ausschalten kannst:

* **Pseudonymisieren**: Der Einsatz bleibt in der Liste, aber alles, was auf Personen oder die genaue Adresse hinweist, wird entfernt.
* **Endgültig löschen**: Der Einsatz verschwindet komplett.

<InfoBox type="danger" title="Das lässt sich nicht rückgängig machen">
Was pseudonymisiert oder gelöscht wurde, ist weg. Wenn du einen Einsatzbericht noch brauchst, lade ihn vorher herunter.
</InfoBox>

## Einschalten

Die Einstellung gilt für den ganzen Server, also für alle Organisationen darauf. Betreibst du ALARMiator für mehrere Wehren, sprich die Fristen vorher mit ihnen ab.

Bei einer neuen Installation sind beide Funktionen eingeschaltet (pseudonymisieren nach 21 Tagen, löschen nach 365 Tagen). Prüfe, ob diese Fristen zu eurem Löschkonzept passen.

Bei Bestandsinstallationen von vor Version 2.0 sind beide Funktionen aus, bis du dich entscheidest. Solange du dich nicht entschieden hast, erinnert dich ALARMiator daran. Willst du die Funktion nicht nutzen, speichere die Seite einfach, ohne die Schalter umzulegen. Dann verschwindet der Hinweis.

1. Öffne **Admin → Server-Konfiguration** und scrolle zu **Aufbewahrung von Einsatzdaten**.
2. Schalte ein, was du nutzen möchtest.
3. Trage die Fristen ein. Gezählt wird immer ab der Alarmzeit.

![Aufbewahrung von Einsatzdaten in der Server-Konfiguration](/img/ui/admin/aufbewahrung-einstellungen.png)

| Frist | Voreingestellt | Höchstens |
| --- | --- | --- |
| Pseudonymisieren nach | 21 Tagen | 1095 Tagen (3 Jahre) |
| Endgültig löschen nach | 365 Tagen | 3650 Tagen (10 Jahre) |

4. Klicke unten auf **Speichern**. Bevor etwas passiert, siehst du noch einmal, wie viele Einsätze betroffen sind.

![Rückfrage mit der Anzahl der betroffenen Einsätze](/img/ui/admin/aufbewahrung-bestaetigen.png)

5. Passen die Zahlen, klicke auf **Einschalten und speichern**.

Der erste Lauf startet erst in der folgenden Nacht ab 1 Uhr. Bis dahin kannst du die Schalter wieder ausschalten, ohne dass etwas passiert ist. Danach läuft das jede Nacht.

## Was beim Pseudonymisieren passiert

So sieht ein pseudonymisierter Einsatz aus:

![Ein pseudonymisierter Einsatz](/img/ui/alarmierung/einsatz-pseudonymisiert.png)

Auf der Karte ist der Einsatzort nur noch als Umkreis von 750 m zu sehen:

![Karte eines pseudonymisierten Einsatzes mit Umkreis](/img/ui/alarmierung/einsatz-pseudonymisiert-karte.png)

**Das bleibt erhalten:**

* Einsatznummer, Einsatztyp und Datum
* das Stichwort. Bei Rettungsdienst-Stichworten wird das Leitsymptom ebenfalls gelöscht.
* wie viele Personen wie zurückgemeldet haben, ohne Namen der Einsatzkräfte

**Das wird entfernt oder ungenauer gemacht:**

* Einsatzmeldung, Anrufer, Adresse und Angaben zum Objekt
* der Ort auf der Karte und die Uhrzeit: Beides ist nur noch ungefähr zu erkennen
* die einzelnen Rückmeldungen
* das Einsatztagebuch samt Fotos und Dokumenten
* die Lagekarte

Bei einem pseudonymisierten Einsatz kannst du im Tagebuch, auf der Lagekarte und bei den Rückmeldungen nichts mehr nachtragen. Mach deine Dokumentation also fertig, bevor die Frist abläuft.

## Was beim Löschen passiert

Der Einsatz wird mit allem entfernt, was dazugehört: Rückmeldungen, Tagebuch, Lagekarte und Dokumentation.

## Du wirst vorher gewarnt

Sieben Tage bevor ein Einsatz an der Reihe ist, zeigt ALARMiator beim Öffnen des Einsatzes einen Hinweis mit Datum und Uhrzeit. Dann hast du noch Zeit, den Bericht zu speichern.

## Backups

Backups, die du vorher erstellt hast, enthalten die alten Daten noch. Überlege dir deshalb auch, wie lange du [Backups](backupdeinesserverserstellen) aufheben willst.
