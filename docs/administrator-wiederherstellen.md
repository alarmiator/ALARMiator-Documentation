---
title: "Administrator wiederherstellen"
slug: /administrator-wiederherstellen
---

# Administrator wiederherstellen

`recover-admin.js` macht ein **vorhandenes** Benutzerkonto zum Superuser: Das Konto wird aktiviert und bekommt volle Rechte auf alle Organisationen. Das Passwort bleibt unverändert.

<InfoBox type="danger" title="Nur für Server-Administratoren">
Diese Anleitung kann nur ein Administrator ausführen, der **SSH-Zugriff** auf den Host hat und dort Mitglied der Gruppe **`docker`** ist.

Sie ist ausschließlich dafür gedacht, **ein einzelnes** Superuser-Konto bewusst wiederherzustellen.
</InfoBox>

## Skript herunterladen

Wechsle auf deinem Server in den Ordner, in dem deine `docker-compose.yml` liegt, und lade das Skript herunter:

```bash
wget https://alarmiator.github.io/ALARMiator-Documentation/scripts/recover-admin.js
```

Du kannst es auch [im Browser öffnen](pathname:///scripts/recover-admin.js) und selbst auf den Server kopieren.

## Ausführen

Führe die Befehle im selben Ordner aus. Der Server muss dabei laufen.

Ersetze `max.muster` durch den Benutzernamen.

1. Prüfe zuerst, was geändert würde:

   ```bash
   docker compose exec -T -u alarmiator alarmiator_service node - max.muster < recover-admin.js
   ```

   Gibt es den Benutzernamen nicht, zeigt das Skript die vorhandenen Superuser an.

2. Führe die Änderung aus:

   ```bash
   docker compose exec -T -u alarmiator alarmiator_service node - max.muster --apply < recover-admin.js
   ```

3. Melde dich ab und wieder an.

<InfoBox type="warning" title="Sicherungskopie löschen">
Vor der Änderung legt das Skript eine Kopie der Datenbank an. Sie enthält die Passwort-Hashes aller Benutzer. Lösche sie, sobald alles funktioniert:

```bash
docker compose exec -u alarmiator alarmiator_service sh -c 'rm store/coredatabase.before-admin-recovery-*.db'
```
</InfoBox>
