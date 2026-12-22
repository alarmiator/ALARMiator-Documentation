---
title: "Benutzer anlegen"
slug: /benutzer-anlegen
---

# Benutzer anlegen

Für den Zugriff auf ALARMiator benötigt ein Mitglied zwingend einen eigenen Benutzer-Account. Diesen kannst Du hier anlegen. Dieser Benutzer-Account kann dann verwendet werden für:

* Anmeldung an der ALARMiator-Weboberfläche
* Anmeldung und Nutzung der ALARMiator Mobile Apps (Android und iOS)

Alternativ kannst Du den Account auch direkt beim [Anlegen des Mitglieds](/docs/mitglieder-anlegen) erstellen.

Navigiere zu **Stammdaten → Benutzer** und klicke auf **+ Neu**.

![Benutzerliste unter Stammdaten → Benutzer](/img/ui/stammdaten/benutzer-liste.png)

Ein Gerät, das zu keiner einzelnen Person gehört (zum Beispiel das Tablet im Einsatzleitwagen), legst du nicht hier an, sondern unter **Stammdaten → Gerätebenutzer**.

Wähle als erstes das **Mitglied** aus, für das Du einen Benutzer-Account erstellen möchtest. Es werden nur Mitglieder angezeigt, die noch keinen Login haben. Vergib dann einen **Benutzernamen**; er kann später nicht mehr geändert werden.

![Schritt Benutzer im Formular Neuen Benutzer anlegen](/img/ui/stammdaten/benutzer-anlegen-benutzer.png)

Im Schritt **Passwort** gibst Du ein Startpasswort ein oder lässt mit **Generieren** eines erzeugen. Es muss beim ersten Login geändert werden. Mit **Zugangsdaten per E-Mail an das Mitglied senden** bekommt das Mitglied seine Zugangsdaten zugeschickt. Dafür muss in den Stammdaten des Mitglieds eine E-Mail-Adresse hinterlegt sein.

![Schritt Passwort mit generiertem Startpasswort](/img/ui/stammdaten/benutzer-anlegen-passwort.png)

Im Schritt **Berechtigungen** legst Du fest, was der Benutzer darf. Ein "normaler" Nutzer der nichts administrieren soll, braucht keine extra Berechtigungen und sieht somit nur seinen Account. Die Rechte werden je Organisation und je Bereich (z.B. Stammdaten, Alarmierung, Einsätze) vergeben, in den Stufen **Kein Zugriff**, **Lesen**, **Lesen & Schreiben** und **Lesen, Schreiben & Löschen**. So kann ein Benutzer z.B. in seiner eigenen Wehr Einsätze bearbeiten, in einer anderen Organisation aber nur lesen.

Du kannst einem Benutzer höchstens die Stufe geben, die Du selbst in dieser Organisation hast. Mit **Vorlage anwenden** übernimmst Du die Rechte einer [Rechte-Vorlage](/docs/berechtigungsgruppen-anlegen).

![Schritt Berechtigungen mit den Rechten je Organisation](/img/ui/stammdaten/benutzer-anlegen-berechtigungen.png)

Klicke auf **Speichern**. Der Account taucht nun in Deiner Benutzerliste auf.

In der Liste kannst Du einen Benutzer bearbeiten, löschen und deaktivieren. Außerdem kannst Du seine Zugangsdaten als PDF herunterladen, über einen [Spaceport-Client](/docs/spaceport-client-anlegen) drucken oder per E-Mail senden (Briefumschlag).

![Aktionen eines Benutzers in der Liste](/img/ui/stammdaten/benutzer-aktionen.png)

Ob die E-Mail erfolgreich versandt wurde, siehst Du unter **Admin → E-Mail-Warteschlange**. Diese Seite sehen nur Benutzer mit dem Recht **Administration**.
