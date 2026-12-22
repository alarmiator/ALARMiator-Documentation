---
title: "Nutzer für die Administration erstellen"
slug: /nutzer-fuer-die-administration
---

# Nutzer für die Administration erstellen

Wie beim `root`-Benutzer unter Linux gilt: Arbeite nicht mit dem Administrator-Konto, mit dem du deinen Server eingerichtet hast. Dieses Konto (der **Superuser**) darf alles, in jeder Organisation. Sichere es mit einem langen, sicheren Passwort und nutze für die normale Administration einen eigenen oder einen dedizierten Account.

## Superuser absichern

Melde dich mit dem Superuser an, klicke oben rechts auf das Kontosymbol und wähle **Passwort ändern**. Verwende ein langes, zufälliges Passwort (mindestens 16 Zeichen), das du nirgendwo sonst benutzt. Am einfachsten erzeugt und speichert es ein Passwort-Manager, zum Beispiel [Bitwarden](https://bitwarden.com/) (kostenlos nutzbar) oder [KeePassXC](https://keepassxc.org/).

Ein sicheres Passwort kannst du auch in der Kommandozeile unter Linux oder macOS erzeugen:

```
openssl rand -base64 24
```

## Warum ein eigener Account?

Das hat drei Vorteile:

* Ein Versehen oder ein gestohlenes Passwort betrifft nur einen Teil deines Servers.
* Du kannst Aufgaben abgeben, zum Beispiel das Inventar an den Gerätewart.
* Verlässt jemand die Organisation, deaktivierst du nur dieses eine Konto. Nutzen mehrere Personen den Superuser gemeinsam, müsstest du stattdessen das Passwort ändern und allen anderen neu mitteilen.

Einige Aufgaben kann ausschließlich der Superuser erledigen. Diese Berechtigungen lassen sich nicht auf andere Konten übertragen:

* Plugins verwalten
* Backups wiederherstellen und die Datenbank herunterladen
* Den Server neu starten oder herunterfahren
* Eine neue Organisation ohne übergeordnete Organisation anlegen

Backups erstellen und herunterladen kannst du dagegen mit den Rechten **Administration** und **Backups** an andere abgeben.

Bewahre das Passwort des Superusers sicher auf, zum Beispiel in einem Passwort-Manager, auf den mindestens zwei Personen Zugriff haben.

## So funktionieren die Berechtigungen

Rechte vergibst du bei jedem Benutzer **je Organisation** und **je Bereich**. Für jeden Bereich wählst du eine Stufe: **Kein Zugriff**, **Lesen**, **Lesen & Schreiben** oder **Lesen, Schreiben & Löschen**. Im Menü sieht ein Benutzer nur das, wofür er Rechte hat.

Damit du mehrere Rechte nicht jedes Mal einzeln einstellen musst, legst du [Rechte-Vorlagen](berechtigungsgruppen-anlegen) an und wendest sie beim Benutzer an.

<InfoBox type="info" title="Gut zu wissen">

* Eine Vorlage wird beim Anwenden in den Benutzer **kopiert**. Änderst du die Vorlage später, ändert sich bei den Benutzern, die sie schon erhalten haben, nichts. Die Änderung gilt für einen Benutzer erst, wenn du die Vorlage bei ihm erneut anwendest.
* Beim Anwenden werden die Rechte dieser Organisation durch die Vorlage **ersetzt**. Wende die erste Vorlage an und ergänze weitere Bereiche von Hand, oder lege für eine Kombination eine eigene Vorlage an.
* Du kannst nur Rechte vergeben, die du in dieser Organisation selbst hast.
* Wer Benutzer verwalten soll, braucht **Stammdaten: Lesen & Schreiben**.
* Mit den Bereichen **Administration** und **Backups** lassen sich Einstellungen ändern, die den ganzen Server betreffen, oder die komplette Datenbank einsehen. Gib sie nur vertrauenswürdigen Personen, die den Server administrieren sollen. Sie gelten serverweit, egal in welcher Organisation du sie vergibst.

</InfoBox>

## Persönliche Konten oder Funktionskonten?

**Persönliche Konten** sind der empfohlene Weg: Jede Person hat ein Konto und bekommt darin die Rechte für ihre Aufgaben. So ist nachvollziehbar, wer gearbeitet hat.

**Funktionskonten** sind eigene Konten für eine Aufgabe, zum Beispiel "Server-Technik" oder "Inventar". Sie sind sinnvoll, wenn du Verwaltung und Alltag trennen möchtest: Mit dem persönlichen Konto nutzt du die App, mit dem Funktionskonto verwaltest du.

Jedes Konto gehört zu einem Mitglied, und jedes Mitglied kann nur ein Konto haben. Für ein Funktionskonto legst du deshalb zuerst ein eigenes [Mitglied](mitglieder-anlegen) an, zum Beispiel mit dem Vornamen "Verwaltung" und dem Nachnamen "Inventar". Ordne ihm keine Gruppen zu, damit es nicht alarmiert wird. Beachte, dass es in deiner Mitgliederliste erscheint.

Gib das Passwort eines Funktionskontos nur an wenige Personen weiter und ändere es, wenn eine davon die Aufgabe abgibt.

## Vorschläge für Rechte-Vorlagen

Passe die Vorschläge an deine Organisation an. Alle nicht genannten Bereiche bleiben auf **Kein Zugriff**.

| Vorlage | Bereiche und Stufen |
|---|---|
| Mitgliederverwaltung | Stammdaten: Lesen, Schreiben & Löschen |
| Alarmierungsverwaltung | Alarmierung, Alarmierbare Assets und Alarmregeln: Lesen, Schreiben & Löschen<br />Alarm Admin (Probealarme): Lesen & Schreiben<br />Stammdaten: Lesen |
| Einsatzleitung / Disposition | Einsätze und Alarmierung: Lesen & Schreiben |
| Gerätewart | Inventar: Lesen, Schreiben & Löschen<br />Stammdaten: Lesen |
| Atemschutzgerätewart | Atemschutz: Lesen & Schreiben<br />Stammdaten: Lesen |
| Ausbildung | Ausbildung: Lesen, Schreiben & Löschen<br />Stammdaten: Lesen |
| Terminplanung | Kalender: Lesen, Schreiben & Löschen |
| Anzeigen | Wallboards und Statusübersichten: Lesen, Schreiben & Löschen |
| Server-Technik | Administration: Lesen, Schreiben & Löschen<br />Backups: Lesen & Schreiben |

Um eine Alarmierung in der Weboberfläche auszulösen, braucht ein Konto **beide** Rechte: **Einsätze** und **Alarmierung**, jeweils mindestens **Lesen & Schreiben**. Um in der App zu alarmieren, braucht es **Alarmierung: Lesen, Schreiben & Löschen**.

Weitere Bereiche wie **Berichte**, **Ehrungen**, **Hydranten**, **Gerätestatus**, **Verfügbarkeit** oder **Einsatz beenden (App)** ergänzt du bei Bedarf.

## Schritt für Schritt einrichten

1. Melde dich mit dem Superuser an.
2. Lege unter **Admin → Rechte-Vorlagen** die Vorlagen an, die du brauchst.
3. Lege, falls noch nicht vorhanden, deine [Organisation](eine-organisation-anlegen) und das [Mitglied](mitglieder-anlegen) an.
4. Öffne **Stammdaten → Benutzer** und [lege den Benutzer an](benutzer-anlegen).
5. Wähle im Schritt **Berechtigungen** bei der passenden Organisation unter **Vorlage anwenden** deine Vorlage und speichere.
6. Melde dich mit dem neuen Konto an, am besten in einem privaten Browserfenster. Prüfe, ob im Menü das Richtige erscheint und ob die Aufgabe funktioniert.
7. Melde den Superuser ab.

![Berechtigungen eines Benutzers je Organisation](/img/ui/stammdaten/benutzer-anlegen-berechtigungen.png)

Richte als Erstes ein Konto für die Server-Technik und eines für die Verwaltung deiner Organisation ein. Danach brauchst du den Superuser im Alltag nicht mehr.

## Eine Organisation

Ein Beispiel für eine einzelne Feuerwehr:

| Konto | Vorlagen bzw. Rechte |
|---|---|
| Wehrführung | alle Bereiche außer Administration und Backups |
| Schriftführung | Mitgliederverwaltung, zusätzlich von Hand Kalender: Lesen, Schreiben & Löschen |
| Gerätewart | Gerätewart |
| Funktionskonto "Server-Technik" | Server-Technik |
| Alle anderen | keine zusätzlichen Rechte |

Weil niemand mehr Rechte vergeben kann, als er selbst hat, kann die Wehrführung mit diesen Rechten alle Aufgaben in der Organisation an andere weitergeben.

## Mehrere Organisationen

Bei mehreren Organisationen, zum Beispiel einer Gemeinde mit mehreren Ortswehren, legst du die Ortswehren als [Organisationen](eine-organisation-anlegen) **unter** der Gemeinde an. Jede Ortswehr wählst du dabei unter **Übergeordnete Organisation** aus.

Beim Anlegen bekommt die neue Organisation eine Kopie der Rechte der übergeordneten Organisation: Wer die Gemeinde verwalten darf, darf zunächst dasselbe in der neuen Ortswehr.

<InfoBox type="warning" title="Die Rechte werden nur einmal übernommen">
Spätere Änderungen an den Rechten in der übergeordneten Organisation gelten **nicht** automatisch für die Unterorganisationen. Stelle sie dort einzeln ein. Lege deshalb am besten zuerst die Konten für die Gemeinde an und erst danach die Ortswehren.
</InfoBox>

Ein Konto kann in jeder Organisation andere Rechte haben:

| Konto | Gemeinde | Ortswehr Nord | Ortswehr Süd |
|---|---|---|---|
| Gemeindewehrführung | alle Bereiche außer Administration und Backups | ebenso | ebenso |
| Wehrführung Nord | Kein Zugriff | alle Bereiche außer Administration und Backups | Kein Zugriff |
| Gerätewart der Gemeinde | Gerätewart | Gerätewart | Gerätewart |
| Disposition | Einsatzleitung / Disposition | Einsatzleitung / Disposition | Einsatzleitung / Disposition |

So verwaltet jede Ortswehr ihre eigenen Daten, während übergreifende Aufgaben bei der Gemeinde bleiben.

Eine Organisation **unter** einer anderen kann anlegen, wer dort **Stammdaten: Lesen & Schreiben** hat. Für eine Organisation ohne übergeordnete Organisation brauchst du den Superuser. Er vergibt dort auch die ersten Rechte.

## Wenn etwas nicht klappt

* **Ein Menüpunkt fehlt:** Dem Konto fehlt das Recht für diesen Bereich. Prüfe es unter **Stammdaten → Benutzer → Berechtigungen** und melde dich danach neu an.
* **Daten einer Organisation fehlen:** Das Konto hat in dieser Organisation keine Rechte.
* **Ein Recht lässt sich nicht vergeben:** Du hast es in dieser Organisation selbst nicht, oder nicht in dieser Stufe.
