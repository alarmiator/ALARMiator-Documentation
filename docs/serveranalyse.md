---
title: "Serveranalyse für den Support"
slug: /serveranalyse
---

# Serveranalyse für den Support

`analyze-server.js` erstellt einen Bericht über deine Installation: Versionen, Speicherplatz, Zustand der Datenbank, Einstellungen, Plugins und Benutzerrechte. Das Skript ändert nichts.

## Skript herunterladen

Wechsle auf deinem Server in den Ordner, in dem deine `docker-compose.yml` liegt, und lade das Skript herunter:

```bash
wget https://alarmiator.github.io/ALARMiator-Documentation/scripts/analyze-server.js
```

Du kannst es auch [im Browser öffnen](pathname:///scripts/analyze-server.js) und selbst auf den Server kopieren.

## Ausführen

Führe den Befehl im selben Ordner aus. Der Server muss dabei laufen.

```bash
docker compose exec -T -u alarmiator alarmiator_service node - < analyze-server.js > alarmiator-report.txt
```

Der Bericht liegt danach in `alarmiator-report.txt`. Er ist **keine Sicherung** deiner Datenbank, dafür ist das [Backup](Admin/backupdeinesserverserstellen.md) da. Lies ihn durch, bevor du ihn weitergibst.
