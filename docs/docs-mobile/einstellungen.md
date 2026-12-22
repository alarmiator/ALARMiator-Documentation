---
title: "Einstellungen"
slug: /docs-mobile/einstellungen
---

# Einstellungen

Es gibt zwei Stellen für Einstellungen:

* **Menü › Einstellungen** gilt für die ganze App und alle Organisationen.
* Die **Einstellungen je Organisation** öffnest du in den Benutzerprofilen mit dem Zahnrad. Sie gehen für diese Organisation vor.

Oben zeigt die App, ob die **Alarmierung bereit** ist. Fehlt etwas, steht dort, was zu tun ist.

![Einstellungen der App mit Alarmierung bereit und den Tönen](/img/ui/app/ios-einstellungen.png)

## Töne

### Einsatzalarm

* **Auch im Lautlos-Modus** (iPhone): Der Alarm klingelt trotz Stummschalter und Fokus. Auf Android heißen die Schalter **Alarm-Töne selbst steuern** und **Auch bei Lautlos klingeln**, siehe [Besonderheiten Android](androidguidefuerbenutzer.md#töne-einstellen).
* **Ton** und **Lautstärke**, auf Android auch die **Klingeldauer**
* **Ton abspielen** spielt den Ton zur Probe.

Trägst du eine Apple Watch, bleibt das iPhone stumm, solange die Mitteilung auf die Uhr gespiegelt wird, siehe [Besonderheiten iPhone](iosguidefuerbenutzer.md#apple-watch).

### Infoalarm

Eigener **Ton** für Infoalarme und ob er den Lautlos-Modus durchbricht. Infoalarme melden sich auch außerhalb deiner Zeitsteuerung.

### Einsatzabbruch

Eigener **Ton** für die Meldung, dass ein Einsatz abgebrochen wurde. Ein Abbruch klingt so wie vorher der Alarm des Einsatzes: auch im Lautlos-Modus, normal oder gar nicht.

Die Töne für Infoalarm und Einsatzabbruch gelten für alle Organisationen, für die du keinen eigenen Ton festgelegt hast.

### Bei Alarm

* **Stichwort vorlesen**: Ist die App geöffnet, liest sie nach dem Ton das Stichwort vor.
* Auf Android zusätzlich **Bildschirm einschalten** und **Eigene Vorlese-Lautstärke**.

## Nachrichten

**Mitteilung bei neuen Nachrichten** schaltet die Mitteilungen für neue [Nachrichten](nachrichten.md) ein oder aus.

## Karte

Gilt für die Karte im Einsatz und die Hydrantenkarte.

* **Grundkarte**: Google, BayernAtlas Karte oder BayernAtlas Luftbild. Der BayernAtlas deckt nur Bayern ab, außerhalb erscheint Google.
* **Kartenebenen**: OpenFireMap, Rettungspunkte, Hydranten und Bahnstrecken

## Info & Diagnose

Version der App, Angaben zum Gerät und technische Kennungen. Die Kennungen brauchst du nur, wenn der Support danach fragt. Hier schaltest du auch ein, ob Absturzberichte automatisch an das ALARMiator-Team gehen.

## Einstellungen je Organisation

In den Benutzerprofilen öffnest du mit dem Zahnrad die **Instanz-Einstellungen** einer Organisation.

![Instanz-Einstellungen mit Profilfarbe, Tönen und Zeitsteuerung](/img/ui/app/ios-instanz-einstellungen.png)

### Profilfarbe

Erscheint als Streifen an Einsätzen, Nachrichten und Terminen dieser Organisation. So erkennst du sofort, woher ein Alarm kommt.

### Töne dieser Organisation

Unter **Töne** legst du fest, wie Alarme dieser Organisation klingen:

* **Eigene Toneinstellungen**: eigener Ton und eigene Lautstärke. Sonst gelten die Einstellungen der App.
* **Gruppen mit eigenem Ton**: Mit **Gruppe hinzufügen** bekommt eine alarmierte Gruppe einen eigenen Ton, zum Beispiel die Atemschutzgruppe. Werden mehrere Gruppen gleichzeitig alarmiert, gilt die oberste. Die Reihenfolge änderst du mit **Bearbeiten** (Android: **Sortieren**).
* **Stichwort vorlesen** für Alarme dieser Organisation
* **Infoalarm** und **Einsatzabbruch**: eigener Ton oder „Wie in der App“

![Töne einer Organisation](/img/ui/app/ios-instanz-toene.png)

### Zeitsteuerung

Mit der Zeitsteuerung legst du fest, wann Alarme dieser Organisation klingeln. Schalte sie ein und wähle:

* **Alarme zulassen**: Alarme klingeln nur in der gewählten Zeit.
* **Stumm schalten**: Alarme bleiben in der gewählten Zeit stumm.

Dazu wählst du **Von**, **Bis** und die **Tage**. Geht die Zeit über Mitternacht, gilt sie bis zum Folgetag. Die Mitteilung kommt auch dann, wenn der Alarm stumm bleibt.

![Zeitsteuerung: Montag bis Freitag von 22 bis 6 Uhr stumm](/img/ui/app/ios-zeitsteuerung.png)

### Probealarm

Fordert einen [Probealarm](einrichten.md#probealarm) für diese Organisation an.

### Anmeldung

**Neu anmelden** meldet dich erneut an. **Abmelden und Profil entfernen** entfernt das Profil mit seinen Einsätzen und Einstellungen von diesem Gerät.
