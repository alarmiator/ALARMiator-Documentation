---
title: "Mitglieder anlegen"
slug: /mitglieder-anlegen
---

# Mitglieder anlegen

## Mitglied manuell anlegen

Navigiere zu **Stammdaten → Mitglieder** und klicke auf **+ Neu**.

![Mitgliederliste unter Stammdaten → Mitglieder](/img/ui/stammdaten/mitglieder-liste.png)

Das Formular ist in mehrere Schritte aufgeteilt. Über die Leiste oben kannst du zwischen ihnen wechseln.

![Schritt Personaldaten im Formular Neues Mitglied anlegen](/img/ui/stammdaten/mitglied-anlegen-personaldaten.png)

Pflichtfelder sind mit einem roten Stern markiert. Hinterlege unter **Kommunikation** möglichst eine E-Mail-Adresse, sonst können dem Mitglied später keine Zugangsdaten geschickt werden.

In den Schritten **Gruppen**, **Rollen** und **Qualifikationen** legst du fest, wozu das Mitglied gehört. Für die Alarmierung sind vor allem die Gruppen wichtig: Sie legen fest, welche Alarmierungen das Mitglied erhält. Wie man eine Gruppe anlegt, erfährst du unter [Gruppen anlegen](/docs/gruppen-anlegen).

![Schritt Gruppen im Mitgliederformular](/img/ui/stammdaten/mitglied-anlegen-zuordnungen.png)

Unter **Login** kannst du direkt einen Benutzer-Account anlegen. Lässt du den Benutzernamen leer, wird kein Login erstellt; das geht auch später unter [Benutzer anlegen](/docs/benutzer-anlegen).

![Schritt Login mit Benutzername und Startpasswort](/img/ui/stammdaten/mitglied-anlegen-login.png)

Klicke auf **Speichern**. Dein neues Mitglied ist nun in der Mitgliederliste zu sehen.

## Mitglied bearbeiten

Klickst du in der Liste auf ein Mitglied, öffnet sich seine Detailseite. Mit dem Stift oben rechts kannst du Anpassungen vornehmen.

![Detailseite eines Mitglieds](/img/ui/stammdaten/mitglied-details.png)

## Mehrere Mitglieder auf einmal bearbeiten

Setze in der Liste links einen Haken bei den Mitgliedern, die du ändern möchtest. Oben erscheint dann eine Leiste.

![Zwei ausgewählte Mitglieder mit der Leiste für Sammelaktionen](/img/ui/stammdaten/mitglieder-sammelbearbeitung.png)

Über **Bearbeiten …** änderst du Angaben für alle ausgewählten Mitglieder gleichzeitig. Du kannst außerdem Stammdatenblätter erstellen, die Auswahl als CSV-Datei speichern oder die Mitglieder löschen.

## Mitglied löschen oder anonymisieren

Über den roten Papierkorb löschst du ein Mitglied mit allem, was dazugehört.

Manchmal geht das nicht, zum Beispiel weil das Mitglied schon bei Einsätzen oder Lehrgängen eingetragen ist. Dann bietet dir ALARMiator an, das Mitglied zu **anonymisieren**.

![Rückfrage zum Anonymisieren eines Mitglieds](/img/ui/stammdaten/mitglied-anonymisieren.png)

Dabei werden alle persönlichen Daten und der Login gelöscht. Die Einträge zu Einsätzen, Ausbildungen und Ausrüstung bleiben erhalten und gehören dann zu "Ehemaliges Mitglied #Nummer". So stimmt deine Dokumentation weiterhin, ohne dass jemand beim Namen genannt wird.

<InfoBox type="warning" title="Nicht rückgängig zu machen">
Prüfe vor dem Bestätigen, ob du das richtige Mitglied ausgewählt hast.
</InfoBox>

## Mitglieder aus Excel importieren

Hast du deine Mitglieder schon in einer Excel-Liste, kannst du sie direkt übernehmen.

### Liste vorbereiten

In der ersten Zeile stehen die Überschriften, darunter kommt pro Zeile ein Mitglied. **Vorname** und **Nachname** sind Pflicht. Speichere die Datei als **.xlsx** oder **.xlsm**. Pro Durchgang gehen bis zu 2000 Zeilen.

Du kannst außerdem diese Angaben mitbringen: Anrede, Titel, Geschlecht, Geburtstag, Datum verstorben, Straße, Postleitzahl, Ort, Bundesland, Land, Mitgliedsnummer, DJF-Nummer, Eintritt, Austritt, Eintritt und Ausscheiden aktiver Dienst, Dienstmonate in anderer Organisation sowie Telefon, Mobiltelefon und E-Mail (privat und dienstlich).

Datumsangaben schreibst du am besten so: Jahr-Monat-Tag, zum Beispiel 1990-04-12.

### Importieren

1. Öffne **Stammdaten → Mitglieder** und klicke auf **Excel-Import**.
2. Wähle deine Datei aus und dann die Organisation, zu der die neuen Mitglieder gehören sollen.

![Excel-Datei auswählen](/img/ui/stammdaten/mitglieder-import-datei.png)

3. Ordne die Spalten zu. Bekannte Überschriften erkennt ALARMiator von selbst. Spalten, die du nicht brauchst, stellst du auf **Nicht importieren**.

![Spalten den Feldern zuordnen](/img/ui/stammdaten/mitglieder-import-spalten.png)

4. Im letzten Schritt prüfst du alles noch einmal. Zeilen mit Fehlern werden nicht importiert, und bei möglichen Doppelgängern bekommst du einen Hinweis. Gespeichert wird erst, wenn du dort den Import bestätigst.
