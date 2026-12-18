#!/usr/bin/env python3
"""Startet das Werkzeug lokal zum Entwickeln: alle Dienste in einem Terminal.

    python dev.py                 alle Dienste starten, danach den Browser öffnen
    python dev.py api             nur die genannten Dienste (Namen siehe SERVICES)
    python dev.py --setup         vorher npm ci ausführen, auch wenn node_modules aktuell ist
    python dev.py --no-browser    keinen Browser öffnen

Strg+C beendet alle Dienste. Beendet sich ein Dienst von selbst, beendet das Skript auch die anderen.
Braucht nur Python ≥ 3.9 (Standardbibliothek), dazu uv bzw. Node, je nach Dienst.
"""

# ── Konfiguration dieses Repos ───────────────────────────────────────────────────
# name:  Präfix in der Ausgabe und Name für `python dev.py <name>`
# cwd:   Arbeitsordner, relativ zu dieser Datei
# cmd:   Befehl als Liste. "python" steht für den Python, mit dem dev.py läuft (für Skripte, die nur
#        die Standardbibliothek brauchen). `uv run …` installiert die Python-Abhängigkeiten selbst; liegt im
#        Arbeitsordner eine package.json, ruft das Skript vorher `npm ci` auf, wenn node_modules
#        fehlt oder älter als package-lock.json ist.
# port:  Port, auf dem der Dienst lauscht. Ist er beim Start schon belegt, bricht das Skript ab.
# open:  Pfad, der im Browser geöffnet wird, sobald alle Dienste bereit sind (weglassen: keiner)
SERVICES = [
    {"name": "api", "cwd": ".", "cmd": ["uv", "run", "uvicorn", "paket.api.main:app", "--reload"], "port": 8000},
    {"name": "web", "cwd": "frontend", "cmd": ["npm", "run", "dev"], "port": 5173, "open": "/"},
]

# ══ Ab hier für alle Repos gleich. Vorlage: pdl-lib-design/templates/dev.py — dort ändern. ══

import argparse
import os
import shutil
import signal
import socket
import subprocess
import sys
import threading
import time
import webbrowser
from pathlib import Path

ROOT = Path(__file__).resolve().parent
WINDOWS = os.name == "nt"
COLORS = ["36", "35", "33", "32", "34"]
_print_lock = threading.Lock()


def _use_color() -> bool:
    if os.environ.get("NO_COLOR") or not sys.stdout.isatty():
        return False
    if WINDOWS:
        os.system("")  # schaltet ANSI-Farben in der Windows-Konsole ein
    return True


COLOR = _use_color()


def say(prefix: str, line: str, color: str = "0") -> None:
    tag = f"\033[{color}m{prefix}\033[0m" if COLOR else prefix
    with _print_lock:
        print(f"{tag} {line}", flush=True)


def info(line: str) -> None:
    say("[dev]", line, "1")


def port_open(port: int) -> bool:
    # "localhost" statt 127.0.0.1: Vite lauscht unter Linux oft nur auf ::1.
    try:
        with socket.create_connection(("localhost", port), timeout=0.3):
            return True
    except OSError:
        return False


def executable(name: str) -> str:
    if name in ("python", "python3"):
        return sys.executable
    path = shutil.which(name)  # findet unter Windows auch npm.cmd
    if path:
        return path
    hint = {
        "uv": "uv installieren: https://docs.astral.sh/uv/",
        "npm": "Node installieren (Git-Bash unter Windows: vorher eval \"$(fnm env --shell bash)\")",
    }.get(name, "")
    sys.exit(f"[dev] „{name}“ nicht gefunden. {hint}")


def npm_setup(cwd: Path, force: bool) -> None:
    if not (cwd / "package.json").exists():
        return
    lock = cwd / "package-lock.json"
    marker = cwd / "node_modules" / ".package-lock.json"
    stale = not marker.exists() or (lock.exists() and lock.stat().st_mtime > marker.stat().st_mtime)
    if not (force or stale):
        return
    info(f"npm ci in {cwd.relative_to(ROOT).as_posix() or '.'} …")
    if subprocess.run([executable("npm"), "ci"], cwd=cwd).returncode != 0:
        sys.exit("[dev] npm ci fehlgeschlagen.")


def start(svc: dict, color: str) -> subprocess.Popen:
    cwd = ROOT / svc.get("cwd", ".")
    env = dict(os.environ, PYTHONUNBUFFERED="1")
    env.pop("VIRTUAL_ENV", None)  # ein aktiviertes fremdes venv würde uv stören
    if COLOR:
        env.setdefault("FORCE_COLOR", "1")
    kwargs = {"creationflags": subprocess.CREATE_NEW_PROCESS_GROUP} if WINDOWS else {"start_new_session": True}
    proc = subprocess.Popen(
        [executable(svc["cmd"][0]), *svc["cmd"][1:]], cwd=cwd, env=env,
        stdin=subprocess.DEVNULL, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, **kwargs,
    )
    prefix = f"[{svc['name']}]"

    def pump() -> None:
        for raw in iter(proc.stdout.readline, b""):
            say(prefix, raw.decode("utf-8", "replace").rstrip(), color)

    threading.Thread(target=pump, daemon=True).start()
    return proc


def stop(proc: subprocess.Popen) -> None:
    if proc.poll() is not None:
        return
    if WINDOWS:
        subprocess.run(["taskkill", "/T", "/F", "/PID", str(proc.pid)], capture_output=True)
        return
    try:
        os.killpg(proc.pid, signal.SIGTERM)
        proc.wait(timeout=5)
    except subprocess.TimeoutExpired:
        os.killpg(proc.pid, signal.SIGKILL)
    except ProcessLookupError:
        pass


def main() -> int:
    names = [s["name"] for s in SERVICES]
    ap = argparse.ArgumentParser(description=f"{ROOT.name} lokal starten")
    ap.add_argument("only", nargs="*", metavar="dienst", help=f"nur diese Dienste ({', '.join(names)})")
    ap.add_argument("--setup", action="store_true", help="npm ci auf jeden Fall ausführen")
    ap.add_argument("--no-browser", action="store_true", help="keinen Browser öffnen")
    args = ap.parse_args()
    unknown = [n for n in args.only if n not in names]
    if unknown:
        ap.error(f"unbekannter Dienst: {', '.join(unknown)} (vorhanden: {', '.join(names)})")
    services = [s for s in SERVICES if not args.only or s["name"] in args.only]

    for svc in services:
        if svc.get("port") and port_open(svc["port"]):
            sys.exit(f"[dev] Port {svc['port']} ({svc['name']}) ist belegt. Läuft das Werkzeug "
                     "oder ein anderes schon? Erst dort beenden.")
        cwd = ROOT / svc.get("cwd", ".")
        if (cwd / ".env.example").exists() and not (cwd / ".env").exists():
            info(f"Hinweis: {(cwd / '.env').relative_to(ROOT).as_posix()} fehlt "
                 "(Vorlage: .env.example). Das Werkzeug läuft dann mit den Voreinstellungen.")
        npm_setup(cwd, args.setup)

    signal.signal(signal.SIGTERM, lambda *_: (_ for _ in ()).throw(KeyboardInterrupt))
    procs = []
    code = 0
    try:
        for i, svc in enumerate(services):
            procs.append((svc, start(svc, COLORS[i % len(COLORS)])))
        target = next((s for s in services if "open" in s), None)
        opened = target is None or args.no_browser
        if target:
            info(f"Adresse: http://localhost:{target['port']}{target['open']}")
        info("Beenden mit Strg+C.")
        while True:
            for svc, proc in procs:
                if proc.poll() is not None:
                    code = proc.returncode or 0
                    info(f"{svc['name']} hat sich beendet (Code {code}), beende die übrigen Dienste.")
                    return code
            if not opened and all(port_open(s["port"]) for s in services if s.get("port")):
                webbrowser.open(f"http://localhost:{target['port']}{target['open']}")
                opened = True
            time.sleep(0.5)
    except KeyboardInterrupt:
        info("Beende …")
        return 0
    finally:
        for _, proc in reversed(procs):
            stop(proc)


if __name__ == "__main__":
    sys.exit(main())
