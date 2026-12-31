#!/usr/bin/env python3
"""Prepare a freshly flashed DietPi v10 SD card for an ALARMiator wallboard.
Run on the PC/Mac before the Pi's first boot; no third-party Python packages.
"""
import argparse
import getpass
import os
from pathlib import Path
import re
import sys
from urllib.parse import urlsplit

POST_INSTALL = """#!/bin/bash
set -eu
# DietPi executes this script as root after its initial software installation.
cat > /etc/systemd/system/alarmiator-watchdog.service <<'EOF'
[Unit]
Description=ALARMiator Wallboard Browser Watchdog

[Service]
Type=oneshot
ExecStart=/bin/sh -c 'if ! /usr/bin/pgrep -u dietpi -x chromium >/dev/null; then echo "Chromium not running. Restarting kiosk session."; /usr/bin/systemctl --no-block restart getty@tty1.service; fi'
EOF
cat > /etc/systemd/system/alarmiator-watchdog.timer <<'EOF'
[Unit]
Description=ALARMiator Wallboard Watchdog Timer

[Timer]
OnBootSec=180s
OnUnitInactiveSec=60s
AccuracySec=5s

[Install]
WantedBy=timers.target
EOF
systemctl daemon-reload
# Enable for next boot, not during the initial installation.
systemctl enable dietpi-wifi-monitor.service alarmiator-watchdog.timer
echo "ALARMiator watchdogs enabled for next boot."
"""

def set_option(text, name, value, allow_missing=False):
    pattern = re.compile(r"^[ \t]*#?[ \t]*" + re.escape(name) + r"=.*$", re.M)
    matches = list(pattern.finditer(text))
    if len(matches) == 1:
        return pattern.sub(lambda _: name + "=" + value, text)
    if not matches and allow_missing:
        return text.rstrip("\n") + "\n" + name + "=" + value + "\n"
    raise ValueError(f"Unbekannte oder mehrdeutige Option: {name}. Bitte DietPi-Image prüfen.")

def shell_quote(s):
    return "'" + s.replace("'", "'\"'\"'") + "'"

def read_text(p):
    return p.read_text(encoding="utf-8-sig")

def write_atomic(p, content):
    tmp = p.with_name(p.name + ".wallboard-tmp")
    if tmp.exists():
        raise ValueError(f"Temporäre Datei existiert bereits: {tmp.name}")
    try:
        with tmp.open("x", encoding="utf-8", newline="\n") as f:
            f.write(content.rstrip("\n") + "\n")
            f.flush()
            os.fsync(f.fileno())
        os.replace(tmp, p)
    finally:
        if tmp.exists():
            tmp.unlink()

def prepare_config(text, host, passwd, url):
    settings = {
        "AUTO_SETUP_GLOBAL_PASSWORD": passwd,
        "AUTO_SETUP_KEYBOARD_LAYOUT": "de",
        "AUTO_SETUP_TIMEZONE": "Europe/Berlin",
        "AUTO_SETUP_NET_ETHERNET_ENABLED": "0",
        "AUTO_SETUP_NET_WIFI_ENABLED": "1",
        "AUTO_SETUP_NET_WIFI_COUNTRY_CODE": "DE",
        "AUTO_SETUP_NET_USESTATIC": "0",
        "AUTO_SETUP_DHCP_TO_STATIC": "0",
        "AUTO_SETUP_NET_HOSTNAME": host,
        "AUTO_SETUP_BOOT_WAIT_FOR_NETWORK": "1",
        "CONFIG_SERIAL_CONSOLE_ENABLE": "0",
        "AUTO_SETUP_SSH_SERVER_INDEX": "-1",
        "AUTO_SETUP_DESKTOP": "none",
        "AUTO_SETUP_LOGGING_INDEX": "-1",
        "AUTO_SETUP_BROWSER_INDEX": "-2",
        "AUTO_SETUP_AUTOSTART_TARGET_INDEX": "11",
        "AUTO_SETUP_AUTOSTART_LOGIN_USER": "dietpi",
        "AUTO_SETUP_INSTALL_SOFTWARE_ID": "chromium",
        "AUTO_SETUP_AUTOMATED": "1",
        "AUTO_SETUP_CUSTOM_SCRIPT_EXEC": "0",
        "SOFTWARE_DISABLE_SSH_PASSWORD_LOGINS": "0",
        "SOFTWARE_CHROMIUM_RES_X": "1920",
        "SOFTWARE_CHROMIUM_RES_Y": "1080",
        "SOFTWARE_CHROMIUM_AUTOSTART_URL": url,
        "SURVEY_OPTED_IN": "0",
    }
    for k, v in settings.items():
        text = set_option(text, k, v)
    return text

def prepare_wifi(text, networks):
    # Use the DietPi image's own indexed configuration template.
    for index, (ssid, psk) in enumerate(networks):
        for key, value in (("SSID", ssid), ("KEY", psk), ("KEYMGR", "WPA-PSK")):
            text = set_option(text, f"aWIFI_{key}[{index}]", shell_quote(value))
    return text

def ask_network(label, optional=False):
    while True:
        ssid = input(label + " SSID" + (" (leer = überspringen)" if optional else "") + ": ")
        if optional and not ssid:
            return None
        if not 1 <= len(ssid.encode("utf-8")) <= 32 or any(ord(c) < 32 for c in ssid):
            print("SSID muss 1 bis 32 UTF-8-Bytes und keine Steuerzeichen enthalten.")
            continue
        psk = getpass.getpass("WLAN-Passwort (WPA2-Personal): ")
        if not 8 <= len(psk) <= 63 or not all(32 <= ord(c) <= 126 for c in psk):
            print("Bitte ein WPA2-Passwort mit 8–63 druckbaren ASCII-Zeichen eingeben.")
            continue
        if psk != getpass.getpass("WLAN-Passwort wiederholen: "):
            print("Passwörter stimmen nicht überein.")
            continue
        return ssid, psk

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("sd", nargs="?", help="Ordner der SD-Karte mit dietpi.txt und dietpi-wifi.txt")
    args = parser.parse_args()
    print("ALARMiator Wallboard – SD-Karten-Assistent v0.1")
    print("Für frisch geflashte DietPi-v10-Images, noch nicht gebootet.")
    print("Voraussetzung: Internetzugang über WPA2-Personal (2,4 GHz beim Zero 2 W).")
    sd = Path(args.sd or input("Pfad zur DietPi-Konfigurationspartition: ").strip().strip('"')).expanduser().resolve()
    config, wifi, post = (sd / name for name in ("dietpi.txt", "dietpi-wifi.txt", "Automation_Custom_Script.sh"))
    if not config.is_file() or not wifi.is_file():
        raise ValueError("Keine DietPi-Konfigurationspartition gefunden. Keine Dateien geändert.")
    if post.exists():
        raise ValueError("Ein First-Boot-Skript existiert bereits. Es wird nicht überschrieben.")
    original_config, original_wifi = read_text(config), read_text(wifi)
    # Refuse unknown or already configured templates before asking for credentials.
    if not re.search(r"^AUTO_SETUP_AUTOMATED=0\s*$", original_config, re.M):
        raise ValueError("Erwartet ein frisches, nicht automatisiertes DietPi-Image.")
    print("Ziel:", sd)
    host = input("Hostname [ALARM-WALLBOARD]: ").strip() or "ALARM-WALLBOARD"
    if not re.fullmatch(r"[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?", host):
        raise ValueError("Hostname ungültig (1–63 Buchstaben, Ziffern und Bindestriche).")
    url = input("Wallboard-URL (HTTPS): ").strip()
    parsed = urlsplit(url)
    if parsed.scheme != "https" or not parsed.hostname or parsed.username or parsed.password or any(ord(c) < 33 for c in url):
        raise ValueError("Bitte eine gültige HTTPS-URL ohne eingebettete Benutzerkennung verwenden.")
    first = ask_network("Erstes WLAN (am Ort des ersten Starts)")
    second = ask_network("Zweites WLAN", optional=True)
    if second and second[0] == first[0]:
        raise ValueError("Die SSIDs müssen unterschiedlich sein.")
    while True:
        passwd = getpass.getpass("Neues Passwort für root und dietpi (mindestens 16 Zeichen, A–Z/a–z/0–9): ")
        if not re.fullmatch(r"[A-Za-z0-9]{16,64}", passwd) or passwd.lower() == passwd.upper() or not re.search(r"[0-9]", passwd):
            print("Bitte 16–64 Buchstaben und Ziffern, mindestens einen Buchstaben und eine Ziffer, verwenden.")
            continue
        if passwd != getpass.getpass("Systempasswort wiederholen: "):
            print("Passwörter stimmen nicht überein.")
            continue
        break
    networks = [first] + ([second] if second else [])
    updated = prepare_config(original_config, host, passwd, url)
    updated_wifi = prepare_wifi(original_wifi, networks)
    print(f"\nHostname: {host}\nWLAN-Profile: {len(networks)}\nAuflösung: 1920 × 1080")
    print("Die Datei enthält vor dem ersten Start das Systempasswort, die WLAN-Daten und die Wallboard-URL.")
    print("SD-Karte und URL vertraulich behandeln. Das Script sendet keine Daten.")
    if input("DietPi-Erstinstallation automatisieren und die drei Dateien schreiben? [ja/NEIN]: ").strip().lower() != "ja":
        print("Abgebrochen. Keine Dateien geändert.")
        return
    # Write automation flag last so an interrupted setup does not boot unattended prematurely.
    write_atomic(post, POST_INSTALL)
    write_atomic(wifi, updated_wifi)
    write_atomic(config, updated)
    print("Fertig. SD-Karte sicher auswerfen, in den Pi einsetzen und Monitor vor dem Einschalten anschließen.")
    print("Der erste Start benötigt Internet und kann beim Zero 2 W 20–40 Minuten oder länger dauern.")
    print("Wenn die automatische Einrichtung abgeschlossen ist, sollte der Pi in den Kioskmodus starten. Falls nötig einmal regulär neu starten.")
    print("SSH: root@<IP-Adresse aus dem Router> – das von dir gewählte Passwort.")
    print("Prüfen: systemctl list-timers alarmiator-watchdog.timer; systemctl status dietpi-wifi-monitor")
    print("Zum manuellen Wartungsbetrieb zuerst den Timer deaktivieren: systemctl disable --now alarmiator-watchdog.timer")

if __name__ == "__main__":
    try:
        main()
    except (ValueError, OSError, KeyboardInterrupt, EOFError) as exc:
        print(f"\nAbbruch: {exc}", file=sys.stderr)
        sys.exit(1)
