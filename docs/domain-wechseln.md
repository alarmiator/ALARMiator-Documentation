---
title: "Auf eine neue Domain umziehen"
slug: /domain-wechseln
---

# Auf eine neue Domain umziehen

Du willst deinen ALARMiator Server unter einer neuen Domain betreiben? Wenn die REST-API hinter einem Reverse Proxy läuft, wechseln die Apps deiner Mitglieder von selbst auf die neue Adresse. Niemand muss sich neu anmelden.

Dafür muss der Server eine Zeit lang unter **beiden** Domains erreichbar sein. In den Beispielen ist `alt.example.com` die bisherige und `neu.example.com` die neue Domain.

<InfoBox type="warning" title="Die alte Domain noch nicht abschalten">
Die Apps erfahren die neue Adresse über die alte. Schalte die alte Domain erst ganz am Ende ab.
</InfoBox>

## 1. Neue Domain einrichten

Lege für die neue Domain einen DNS-Eintrag an, der auf denselben Server zeigt wie die alte. Wie das geht, steht unter [Eigene Domain einrichten](eigenedomaineinrichten.md).

## 2. Neue Domain im Reverse Proxy ergänzen

Im Nginx Proxy Manager:

1. Öffne unter **Proxy Hosts** den bestehenden Eintrag für ALARMiator zum Bearbeiten.
2. Trage unter **Domain Names** die neue Domain **zusätzlich** ein. Die alte bleibt stehen.
3. Fordere im Reiter **SSL** ein neues Zertifikat an, das für beide Domains gilt, und speichere.

Nutzt du einen anderen Reverse Proxy, richte ihn so ein, dass beide Domains gleich weitergeleitet werden und ein gültiges Zertifikat haben.

## 3. Neue Domain testen

Trenne dein Handy vom WLAN und öffne im Browser:

```
https://neu.example.com/api/health/status
```

Es muss eine Antwort ohne Fehlermeldung und ohne Zertifikatswarnung erscheinen. Prüfe auch, ob du dich unter `https://neu.example.com` anmelden kannst. Mach erst weiter, wenn beides klappt.

## 4. Neue Adresse für die REST-API eintragen

1. Öffne **Admin → Plugins** und bearbeite unter **Eingehend** das Plugin **REST API**.
2. **API läuft hinter einem Proxy** muss eingeschaltet sein.
3. Trage bei **Proxy Adresse** die neue Adresse ein, zum Beispiel `https://neu.example.com/api`.
4. Speichere und starte den ALARMiator Server neu.

<InfoBox type="info" title="Schreibweise der Proxy Adresse">
Die Adresse beginnt mit `https://` und endet **ohne** Schrägstrich. Ändere gegenüber dem bisherigen Eintrag nur die Domain.
</InfoBox>

## 5. Externen Domainnamen ändern

Öffne **Admin → Server-Konfiguration** und trage bei **externer Domainname** die neue Domain ein, ohne `https://`, also `neu.example.com`. Klicke auf **Speichern**.

Führe diesen Schritt erst aus, wenn die Schritte 3 und 4 geklappt haben.

## 6. Mitglieder die App öffnen lassen

Bitte alle Mitglieder, die App in den nächsten Tagen einmal **vollständig zu schließen und neu zu öffnen**. Dabei übernimmt die App die neue Adresse. Ist die neue Adresse in dem Moment nicht erreichbar, bleibt die App bei der alten und versucht es später wieder.

Plane dafür genug Zeit ein, am besten mehrere Wochen. Denk auch an Mitglieder, die gerade im Urlaub sind oder die App selten öffnen.

## 7. Den Rest von Hand umstellen

Diese Dinge wechseln **nicht** von selbst:

- [ ] **Spaceport Clients:** neue Serveradresse auf der Konfigurationsseite des Spaceports eintragen, siehe [Spaceport Client anlegen](spaceportclientanlegen.md).
- [ ] **Wallboards:** auf den Anzeigegeräten die neue Adresse aufrufen.
- [ ] **BosMon und andere Anbindungen** an die REST-API: die URL anpassen, siehe [Alarmierung mit BosMon](Alarmierung/alarmierungmitbosmon.md).
- [ ] **Kalender-Abos:** in der Kalender-App neu abonnieren.
- [ ] **Lesezeichen** auf die Verwaltungsoberfläche anpassen.
- [ ] **Ausgedruckte Zugangsdaten**, die noch nicht benutzt wurden, neu erstellen. Der QR-Code darauf enthält die alte Adresse.

## 8. Alte Domain abschalten

Wenn alle Mitglieder die App neu geöffnet haben und alles umgestellt ist, entfernst du die alte Domain aus dem Reverse Proxy.

<InfoBox type="danger">
Wer die App bis dahin nicht vollständig geschlossen und neu geöffnet hat, erreicht den Server nicht mehr. Diese Mitglieder müssen die neue Adresse selbst einrichten, am einfachsten mit **Instanz hinzufügen** und neuen Zugangsdaten.
</InfoBox>
