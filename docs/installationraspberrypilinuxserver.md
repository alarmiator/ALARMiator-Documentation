---
title: "Server einrichten"
slug: /installationraspberrypilinuxserver
---

# Server einrichten

Wir empfehlen dir, ALARMiator auf einer **VPS** zu betreiben. Das ist ein kleiner Server, den du bei einem Anbieter mietest. Er läuft rund um die Uhr in einem Rechenzentrum. Ein Stromausfall oder eine gestörte Internetleitung bei euch legt ihn also nicht lahm, und du brauchst keine Portweiterleitung im Router.

## VPS mieten

Achte beim Buchen auf Folgendes:

* **Betriebssystem**: Debian, 64 Bit.
* **Größe**: 2 CPU-Kerne, 4 GB Arbeitsspeicher und 40 GB Speicherplatz sind ein guter Start
* **Standort**: am besten ein Anbieter mit Rechenzentrum in Deutschland oder der EU. In ALARMiator liegen personenbezogene Daten, schließe deshalb auch einen Vertrag zur Auftragsverarbeitung mit dem Anbieter ab.

## Anmelden

Nach der Buchung bekommst du eine IP-Adresse und Zugangsdaten. Verbinde dich damit per SSH. Unter Windows, macOS und Linux geht das im Terminal:

```
ssh Benutzername@IP-Adresse
```

Bringe den Server zuerst auf den aktuellen Stand:

```
sudo apt-get update && sudo apt-get upgrade
```

## Absichern

* Verwende ein langes, einmaliges Passwort oder besser einen SSH-Schlüssel.
* Gib in der Firewall deines Anbieters nur die Ports frei, die du brauchst: 22 (SSH), 80 und 443. Port 81 brauchst du nur, bis du den [Nginx Proxy Manager abgesichert](nginx-proxy-manager-verschluesseln) hast.

## Wie geht's weiter?

1. Richte eine [Domain](eigenedomaineinrichten) ein, die auf die IP-Adresse deiner VPS zeigt.
2. Installiere ALARMiator mit [Docker Compose](installation-des-servers-via-docker-compose).

## Eigene Hardware

Du kannst ALARMiator auch auf einem eigenen Linux-Rechner bei euch betreiben. Dann kümmerst du dich selbst um Strom, Internetleitung und Portweiterleitung. Ein Raspberry Pi 4 oder 5 mit 64-Bit-System reicht dafür. Schließe ihn am besten per LAN-Kabel an.
