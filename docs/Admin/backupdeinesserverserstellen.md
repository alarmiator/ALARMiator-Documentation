---
title: "Backup deines Servers erstellen"
slug: /backupdeinesserverserstellen
---

# Backup deines Servers erstellen

Navigiere zuerst zu **Admin → Backup-Dateien**.

![Backup-Dateien](/img/ui/admin/backup-dateien.png)

## Backup anfertigen

Um ein Backup zu erzeugen klickst du auf **Backup erstellen**. Danach kannst du ein Passwort für das Backup festlegen. Wir empfehlen dringend, eines zu vergeben, denn das Backup enthält alle Daten deines Servers. Speichere das Passwort in deinem Passwort-Manager, du brauchst es zum Wiederherstellen.

Das Backup sollte nun in der Liste der Backups zu sehen sein. Im Namen des Backups ist am Ende in folgender Reihenfolge das Datum und die Zeit enthalten:

Jahr, Monat, Tag, Stunde, Minute, Sekunde also z.B "20220213225445" - 13.02.2022 um 22:54:45 Uhr

Mit **Datenbank herunterladen** kannst du außerdem die aktuelle Datenbank direkt herunterladen (nur für Superuser).

## Backups wiederherstellen

Backups stellst du unter **Admin → System** im Bereich **Backup wiederherstellen** wieder her: Wähle das Backup aus der Liste aus und klicke auf **Wiederherstellen**. Danach wird die Datenbank und die Bilder durch den Stand des Backups ersetzt und der Server startet neu. Wiederherstellen darf nur der Superuser.

![Admin → System](/img/ui/admin/system.png)

Liegt dein Backup nicht mehr auf dem Server? Dann lade es zuerst unter **Admin → Backup-Dateien** mit **Backup hochladen** wieder hoch.
