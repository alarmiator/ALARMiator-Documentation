---
title: "Einrichten"
slug: /docs-mobile/einrichten
---

# Einrichten

## Das brauchst du

* die ALARMiator-App aus dem [App Store](https://apps.apple.com/de/app/alarmiator-mobile/id1532501247) oder dem [Google Play Store](https://play.google.com/store/apps/details?id=de.alarmiator.android)
* dein Blatt **Zugangsdaten** von deinem Admin, mit QR-Code

## Mit deiner Organisation verbinden

Erlaube beim ersten Start die Mitteilungen. Auf dem iPhone erlaubst du zusätzlich die **kritischen Hinweise**, damit ein Alarm auch im Lautlos-Modus klingelt.

1. Tippe auf **Instanz hinzufügen**.

   ![Startbildschirm ohne Organisation mit dem Knopf Instanz hinzufügen](/img/ui/app/ios-start-ohne-instanz.png)

2. Tippe auf **QR-Code scannen** und halte die Kamera auf den Code auf deinem Blatt. Die App meldet dich dann von selbst an.

   ![Mit deiner Organisation verbinden: QR-Code scannen oder Zugangsdaten eingeben](/img/ui/app/ios-instanz-hinzufuegen.png)

   Ohne Kamera tippst du auf **Zugangsdaten eingeben** und trägst **Server**, **Benutzer** und **Passwort** vom Blatt ab. Mit **Anmelden** geht es weiter.

   ![Zugangsdaten von Hand eingeben](/img/ui/app/ios-zugangsdaten.png)

3. Meldest du dich zum ersten Mal mit dem Startpasswort an, legst du ein **eigenes Passwort** fest und tippst auf **Speichern und weiter**. Ab dann kennst nur du dein Passwort.

   ![Eigenes Passwort festlegen](/img/ui/app/ios-eigenes-passwort.png)

4. Fertig. Die letzte Seite zeigt, ob die Alarmierung bereit ist, und bietet gleich einen **Probealarm** an.

   ![Du bist verbunden, mit dem Hinweis Alarmierung bereit und dem Probealarm](/img/ui/app/ios-verbunden.png)

## Gerätefreigabe

Dein erstes Gerät ist sofort freigeschaltet. Meldest du dich auf einem weiteren Gerät an, zeigt die App **Gerät wartet auf Freigabe**. Bis dein Admin das Gerät freigibt, kommen dort keine Alarme an und du kannst keinen Probealarm anfordern. Sobald es freigegeben ist, bekommst du eine Mitteilung.

Für Admins: [Endgeräte aktivieren](/docs/endgeraet-aktivieren).

## Mehrere Organisationen

Bist du in mehreren Organisationen, zum Beispiel Feuerwehr und Landratsamt, fügst du jede einzeln hinzu: in den **Benutzerprofilen** oben rechts mit dem Symbol für ein neues Profil.

Damit du Alarme auseinanderhältst, gibst du jeder Organisation eine **Profilfarbe**. Sie erscheint als Streifen an Einsätzen, Nachrichten und Terminen dieser Organisation, siehe [Einstellungen je Organisation](einstellungen.md#einstellungen-je-organisation).

## Die Benutzerprofile

Unter **Einsätze** oben rechts öffnest du die Benutzerprofile. Je Organisation siehst du:

* deinen Namen und den Server
* **Verbindung** und **Anmeldung**: wie sicher die App mit dem Server spricht. Steht dort **unverschlüsselt**, wird über HTTP übertragen. Sprich dann deinen Admin auf HTTPS an.
* **Mein Status**, wenn du deinen Status melden kannst, siehe [Mein Status](mein-status.md)
* **Kalender-Abo**, siehe [Termine](termine.md#termine-in-deinem-kalender)
* **Dashboard**, **Statusübersicht**, **Probealarm anfordern** und, mit dem passenden Recht, **Alarm auslösen**

Mit dem Zahnrad öffnest du die [Einstellungen dieser Organisation](einstellungen.md#einstellungen-je-organisation).

![Benutzerprofile mit Verbindung, Mein Status, Kalender-Abo und den Aktionen](/img/ui/app/ios-benutzerprofile.png)

## Probealarm

Mit einem Probealarm prüfst du, ob Ton und Anzeige stimmen.

1. Öffne die Benutzerprofile und tippe auf **Probealarm anfordern**.
2. Wähle den **Zeitpunkt**: sofort oder mit Verzögerung von 30 Sekunden bis 5 Minuten.
3. Tippe auf **Probealarm anfordern**. Sperre dann dein Handy oder schließe die App, so siehst und hörst du den Alarm wie im Einsatz.

![Probealarm mit Auswahl des Zeitpunkts](/img/ui/app/ios-probealarm.png)

Der Probealarm gilt nur für dieses Gerät. Einmal angefordert, lässt er sich nicht zurücknehmen.

## Abmelden

In den Einstellungen der Organisation entfernst du mit **Abmelden und Profil entfernen** das Profil mit seinen Einsätzen und Einstellungen von diesem Gerät. **Neu anmelden** meldet dich erneut an, ohne das Profil zu entfernen.
