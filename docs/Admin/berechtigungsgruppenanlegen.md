---
title: "Berechtigungsgruppen anlegen"
slug: /berechtigungsgruppen-anlegen
---

# Berechtigungsgruppen anlegen

Berechtigungsgruppen heißen in der Oberfläche **Rechte-Vorlagen**. Du findest sie unter **Admin → Rechte-Vorlagen**. Dort siehst du eine Übersicht deiner angelegten Vorlagen und welche Bereiche sie freigeben.

![Rechte-Vorlagen](/img/ui/admin/rechte-vorlagen-liste.png)

Eine Vorlage fasst Berechtigungen zusammen und kann bei einem Benutzer unter **Stammdaten → Benutzer → Berechtigungen** mit **Vorlage anwenden** je Organisation übernommen werden.

## Eigene Vorlagen erstellen

Klicke oben rechts auf **+ Neu**. Gib im ersten Schritt einen Namen an und lege im Schritt **Berechtigungen** für jeden Bereich fest, was die Vorlage erlaubt. Es gibt folgende Optionen:

* Kein Zugriff
* Lesen
* Lesen & Schreiben
* Lesen, Schreiben & Löschen

![Neue Rechte-Vorlage](/img/ui/admin/rechte-vorlage-anlegen.png)

Es empfiehlt sich, je Aufgabe eine eigene Vorlage anzulegen. Beim Anwenden **ersetzt** eine Vorlage die Rechte des Benutzers in dieser Organisation. Soll jemand mehrere Aufgaben übernehmen, wende eine Vorlage an und ergänze die weiteren Bereiche von Hand, oder lege für die Kombination eine eigene Vorlage an.

Eine beispielhafte Vorlage für die Mitgliederverwaltung hat also nur bei **Stammdaten** die Stufe **Lesen, Schreiben & Löschen**, alle anderen Bereiche stehen auf **Kein Zugriff**.

Der Bereich **Verfügbarkeit** regelt, wer [Status und Abwesenheiten](status-und-verfuegbarkeit) anderer sehen und ändern darf. Mit **Einsatz beenden (App)** erlaubst du jemandem, Einsätze in der App zu beenden oder abzubrechen.

Wie du mit Vorlagen Aufgaben auf mehrere Konten und Organisationen verteilst, erfährst du unter [Nutzer für die Administration erstellen](nutzer-fuer-die-administration).
