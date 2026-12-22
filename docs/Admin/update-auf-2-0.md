---
title: "Update von 1.6 auf 2.0: Checkliste"
slug: /update-auf-2-0
---

# Update von 1.6 auf 2.0: Checkliste

Version 2.0 bringt eine neue Verwaltungsoberfläche, eine neue App und viele neue Funktionen. Die meisten davon sind nach dem Update **vorhanden, aber ausgeschaltet**, und einige neue Rechte hat zunächst nur der Superuser. Diese Liste zeigt dir, was du vor und nach dem Update erledigen solltest.

Wie das Update selbst abläuft, steht unter [Update des ALARMiator Servers](/docs/updatedesalarmiatorservers).

## Vor dem Update

- [ ] **Backup erstellen und herunterladen.** Unter **Admin → Backup-Dateien**, siehe [Backup deines Servers erstellen](backupdeinesserverserstellen.md).
- [ ] **Telegram ersetzen, falls ihr es nutzt.** Das Telegram-Plugin gibt es nicht mehr. Beim Update werden seine Einstellungen (Bot-Token, Chat-IDs) und die Telegram-Einträge in der [Alarmwege-Matrix](/docs/alarmwegematrixeinstellen) gelöscht. Richte vorher einen anderen Alarmweg ein, zum Beispiel die App, SMS oder E-Mail.
- [ ] **Eigene Anpassungen am Container prüfen.** Das Docker-Image basiert jetzt auf Alpine Linux. Das betrifft dich nur, wenn du Skripte oder Programme im Container selbst nutzt.

## Direkt nach dem Update

### Über alte Einsatzdaten entscheiden

- [ ] ALARMiator kann alte Einsätze jetzt automatisch pseudonymisieren und löschen. Bei bestehenden Installationen ist das **ausgeschaltet**. Bis du entschieden hast, erinnert dich ein Hinweis unter **Admin → Server-Konfiguration** und eine Systemnachricht.

Vorgeschlagen sind 21 Tage bis zum Pseudonymisieren und 365 Tage bis zum Löschen. Stimme die Fristen mit eurer oder eurem Datenschutzbeauftragten ab. Alles Weitere steht unter [Alte Einsätze pseudonymisieren und löschen](aufbewahrung-von-einsatzdaten.md).

### Rechte prüfen

Rechte vergibst du jetzt je Benutzer, **je Organisation** und je Bereich (siehe [Nutzer für die Administration](nutzer-fuer-die-administration.md#so-funktionieren-die-berechtigungen)). Das Update hat die bisherigen Rechte übernommen.

- [ ] **Vererbte Rechte prüfen.** Früher durfte ein Benutzer automatisch alles in den Unterorganisationen seiner Organisation. Das Update hat deshalb seine Rechte auf alle Unter- und Unter-Unterorganisationen kopiert. Prüfe unter **Stammdaten → Benutzer → Berechtigungen**, ob das so bleiben soll.
- [ ] Das Recht **Bestellungen** gibt es nicht mehr. Es ist in **Inventar** aufgegangen, niemand verliert dabei Zugriff.

### Neue Rechte vergeben

| Recht | Wer hat es nach dem Update? | Was du tun solltest |
|---|---|---|
| **Backups** | Nur der Superuser | Gib es gezielt den Personen, die Backups erstellen und herunterladen sollen. Bisher durfte das jeder mit Administrationsrechten. Ein Backup enthält die Daten **aller** Organisationen. |
| **Einsatz beenden (App)** | Nur der Superuser | Gib es den Führungskräften, die Einsätze in der App beenden oder abbrechen sollen. Wer **Alarmierung: Schreiben** hat, darf das auch ohne dieses Recht. |
| **Statusübersichten** | Alle mit **Administration: Schreiben** | Gib es weiteren Personen, die Statusübersichten für die App pflegen sollen. |
| **Verfügbarkeit** | Alle mit **Stammdaten: Schreiben** | Prüfe, ob das passt: Mit diesem Recht sieht man die Gründe von Abwesenheiten und darf den Status anderer setzen. |

- [ ] **Rechte-Vorlagen ergänzen.** In deinen Vorlagen unter **Admin → Rechte-Vorlagen** fehlen die neuen Bereiche. Ergänze sie, siehe [Berechtigungsgruppen anlegen](berechtigungsgruppenanlegen.md).

### Sonstiges

- [ ] **Logfiles:** Sie werden höchstens 14 Tage aufbewahrt. Ein höherer Wert wurde beim Update auf 14 gesetzt.
- [ ] **App aktualisieren:** Bitte deine Mitglieder, die App auf Version 2.0 zu aktualisieren. Was neu ist, steht im [App-Handbuch](/docs/docs-mobile/intro).

## Neue Funktionen einrichten

Die folgenden Punkte sind nicht zwingend, aber erst damit nutzt ihr die neuen Funktionen.

### Persönlicher Status und Verfügbarkeit

- [ ] **„Status melden“ einschalten.** Das ist bei jedem Mitglied zunächst aus. Für viele Mitglieder auf einmal: Markiere sie unter **Stammdaten → Mitglieder**, wähle **Bearbeiten …** und schalte **Status melden** ein. Du siehst vorher eine Vorschau und kannst die Änderung rückgängig machen.
- [ ] **Funkgeräte zuordnen**, wenn Mitglieder ihren Status per Funk melden und das Gerät nicht über das Inventar zugeordnet ist.
- [ ] **Status 3 und Erinnerungen** unter **Admin → Einstellungen** festlegen.

Mehr dazu unter [Status und Verfügbarkeit](/docs/status-und-verfuegbarkeit).

### Rückmeldungen und Qualifikationen

- [ ] **Persönlichen Status je Rückmeldung festlegen.** Unter **Alarmierung → Rückmelde-Status** legst du fest, welche Rückmeldung den Status auf 4 (oder 3) setzt. Voreingestellt ist das bei „komme“ und „komme nach“. Siehe [Rückmeldungen zur Alarmierung](/docs/rckmeldungenzuralarmierung).
- [ ] **Qualifikationen sortieren und einordnen.** Unter **Stammdaten → Qualifikationen** legst du die Reihenfolge und die **Stärke-Ebene** fest: Einheitsführer, Unterführer oder Mannschaft. Davon hängen die Stärke in der App und die Spalten der Feedback-Matrix ab. Siehe [Qualifikationen anlegen](/docs/qualifikationen-anlegen).

### Status von Fahrzeugen und Mannschaft

- [ ] **Statusübersichten anlegen.** Unter **Wallboards → Statusübersichten** stellst du zusammen, welche Fahrzeuge und Mitglieder deine Leute in der App sehen. Siehe [Statusübersichten für die App](/docs/status-und-verfuegbarkeit#statusübersichten-für-die-app).
- [ ] **FMS-Farben prüfen.** Die Standardfarben der Status 1, 2, 3, 4 und 6 wurden an den persönlichen Status angeglichen, damit Fahrzeuge und Mitglieder überall gleich aussehen. Selbst gewählte Farben sind geblieben. Du findest sie unter **Einsätze → FMS Status**.
- [ ] **Widget „Bereitschaft“** in eure Wallboards einbauen. Es zeigt, wie viele Mitglieder verfügbar sind. Siehe [Wallboard-Builder](/docs/wallboard-builder).

### Termine

- [ ] **Alte Terminkategorien ausschalten.** Unter **Termine → Terminkategorien** kannst du Kategorien deaktivieren. Sie bleiben bei den alten Terminen erhalten, werden für neue aber nicht mehr angeboten.
- [ ] **Anwesenheit per QR-Code** je Kategorie als Standard einschalten, zum Beispiel für Übungen. Siehe [Termin anlegen](/docs/terminanlegen#anwesenheit-per-qr-code).

### Einsatzdokumentation

- [ ] **Gruppen mit eigener Dokumentation markieren.** Dokumentiert eine Gruppe Einsätze für sich, zum Beispiel eine SEG mit Mitgliedern aus mehreren Organisationen, schalte bei der Gruppe **Eigenständige Einsatzdokumentation** ein.
- [ ] **Gerätebenutzer anlegen.** Für Tablets, etwa im Einsatzleitwagen, legst du unter **Stammdaten → Gerätebenutzer** eigene Konten an. Sie werden nicht als Person alarmiert und erscheinen nicht in Personal- und Rückmeldelisten.

### Ehemalige Mitglieder

- [ ] Ein Mitglied, das noch in Einsätzen oder anderen Einträgen vorkommt, lässt sich nicht löschen. Die Oberfläche bietet dir dann an, es zu **anonymisieren**. Die Einträge bleiben erhalten, gehören aber zu „Ehemaliges Mitglied“. Name, Kontakt- und Notfalldaten, Login, Geräte, Abwesenheiten sowie Atemschutz- und G26-Daten werden gelöscht. Das lässt sich nicht rückgängig machen.
