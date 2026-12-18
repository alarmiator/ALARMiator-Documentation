---
title: "Übersicht Alarmierung"
slug: /uebersicht-alarmierungen
---

Um die Alarmierungsfunktion von ALARMiator nutzen zu können, müssen mehrere Komponenten eingerichtet werden. Diese Anleitung führt dich Schritt für Schritt durch den Prozess.

## 📋 Voraussetzungen

Bevor du mit der Alarmierungseinrichtung beginnst, sollten bereits vorhanden sein:
- ✅ Mindestens eine [Organisation](eine-organisation-anlegen)
- ✅ Mindestens ein [Standort](einen-standort-anlegen)
- ✅ Mindestens eine [Gruppe](gruppen-anlegen)
- ✅ Mindestens ein [Mitglied](mitglieder-anlegen)
- ✅ Zugehöriger [Benutzer](benutzer-anlegen) für das Mitglied

→ Falls noch nicht geschehen: [Stammdaten-Übersicht](uebersicht-stammdatenanlegen)

## 🔧 Schritt-für-Schritt Einrichtung

### 1. Plugins aktivieren

Aktiviere im Admin-Bereich folgende Plugins:

- **REST-API Plugin** - Grundlegende API-Funktionen
- **ALARMiator Mobile Plugin** - Alarmierung über Mobile Apps

→ [Plugins verwalten](plugins)

### 2. Schleifen anlegen

Schleifen verbinden Alarmcodes mit lesbaren Bezeichnungen und steuern das Wallboard.

→ [Schleifen anlegen](schleifenanlegen)

**Beispiel:**
- Schleifencode: `12345`
- Bezeichner: `FFW Musterstadt - Vollalarm`

### 3. Alarmwege konfigurieren

Lege fest, welche Mitglieder über welche Wege alarmiert werden können.

→ [Alarmwegematrix einstellen](alarmwegematrixeinstellen)

**Verfügbare Alarmwege:**
- Mobile App (Push-Benachrichtigung)
- SMS
- E-Mail
- Webhook

**Wichtig:** Für jeden Alarmweg muss das entsprechende Plugin aktiviert sein!

### 4. Alarmdaten konfigurieren

Bestimme, welche Einsatzinformationen an welche Gruppen übermittelt werden.

→ [Alarmdatenmatrix einstellen](alarmdatenmatrixeinstellen)

**Beispiel-Datenfelder:**
- Einsatzstichwort
- Einsatzort
- Mitteilung Disponent
- Alarmierte Einsatzmittel
- Karte

### 5. Alarmierungsprofile erstellen

Alarmierungsprofile legen fest, welche Gruppen bei welchen Schleifen alarmiert werden.

→ [Alarmierungsprofile anlegen](alarmierungsprofileanlegen)

**Beispiel-Profil:**
```
Wenn Schleife "12345" empfangen wird:
  → Alarmiere Gruppe "Einsatzabteilung"
  → In Organisation "FFW Musterstadt"
```

### 6. Endgeräte prüfen

Das erste Gerät eines Mitglieds ist sofort aktiv. Meldet jemand ein weiteres Gerät an, musst du es freigeben.

→ [Endgeräte aktivieren](endgeraet-aktivieren)

## 📥 Alarmquellen einrichten

Leitstellen arbeiten mit unterschiedlichen Systemen. Wähle die Alarmquellen, die zu deiner Leitstelle und deiner Technik passen. Du kannst auch mehrere nutzen.

| Alarmquelle | Wofür | Anleitung |
| --- | --- | --- |
| KatSys | Leitstellen, die über KatSys alarmieren | [KatSys Cloud Connector](katsyscloudconnector) |
| Alamos FE2 | Alarme und Status aus FE2 über MQTT | Plugin **ALAMOS MQTT Connector** unter [Plugins](plugins) |
| BosMon | Dekodierung von ZVEI, FMS und POCSAG | [Alarmierung mit BosMon](alarmierung-mit-bosmon) |
| Pocsag FME/DME | Meldeempfänger an einer seriellen Schnittstelle | Plugin **Pocsag FME/DME Connector** unter [Plugins](plugins) |
| Textnachrichten (Beta) | Freitext-Alarme, die per REST-API eingehen | Plugin **RegEx Text Parser** unter [Plugins](plugins) |
| REST-API | Eigene Lösungen und andere Dienste | siehe unten |
| Manuell | Ohne Leitstellenanbindung, bei Störungen, für Übungen | [Manuelle Alarmierung auslösen](manuellealarmierungauslsen) |

Wird dein System nicht direkt unterstützt, kannst du einen eigenen Vermittlungsdienst schreiben, der die Alarme deiner Quelle entgegennimmt und über die **REST-API** an ALARMiator übergibt. Dafür brauchst du das REST-API Plugin und ein API-Token.

## ✅ Installation testen

### 1. Probealarm konfigurieren
→ [Zeitgesteuerte Probealarme](zeitgesteuerteprobealarmeanlegen)

### 2. Test-Alarmierung auslösen
- [Manuelle Alarmierung](manuellealarmierungauslsen) nutzen
- Oder Probealarm über Mobile App anfordern

### 3. Prüfen
- ✅ Alarm kommt auf Mobile App an?
- ✅ Rückmeldung funktioniert?
- ✅ Richtige Daten werden angezeigt?
- ✅ Navigation zum Einsatzort möglich?

## 🔍 Troubleshooting

### Alarm kommt nicht an
→ [Es erfolgt keine Alarmierung](eserfolgtkeinealarmierung)

**Häufige Ursachen:**
- Internetverbindung unterbrochen
- Endgerät nicht freigegeben
- Alarmierungsregeln falsch konfiguriert
- Akkuoptimierung nicht deaktiviert (Android)
- Kritische Hinweise nicht aktiviert (iOS)

### Weitere Probleme
- [Endgeräte aktivieren](endgeraet-aktivieren)
- [FCM Tokens prüfen](fcmtokens)
- [Community Forum](https://community.alarmiator.de)

## 📱 Mobile App einrichten

Nach erfolgreicher Server-Konfiguration:

1. **Android**: [Android-Guide](docs-mobile/android-guide-fuer-benutzer)
2. **iOS**: [iOS-Guide](docs-mobile/ios-guide-fuer-benutzer)

## 🎓 Weiterführende Themen

- [Alarmdatenmatrix Details](alarmdatenmatrixeinstellen)
- [Alarmwegematrix Details](alarmwegematrixeinstellen)
- [KatSys Cloud Connector](katsyscloudconnector)
- [API-Tokens verwalten](alarmierung-mit-bosmon)

---

**Tipp:** Teste die Alarmierung zunächst mit einer kleinen Testgruppe, bevor du sie produktiv nutzt!