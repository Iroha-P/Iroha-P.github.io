"""Build the public snapshots or preview them on loopback. Python 3.9+."""
import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[2]
GEMINI = "95adb023558cc32f1290f4970c6a07b51cb66fcb"
HISTORY = "5460a50b876b43fad25f5c81663b7f1f7adb086e"
# Public agent instructions may live in Git, but have no place in a web page.
RULES = ("AGENTS.md", "AGENTS.override.md", "GEMINI.md", "CLAUDE.md")
PRIVATE = {
    ".codex", ".gemini", ".agents", "codex-control", "handoff.md", "agent-notes.md",
    "preferences.md", "workspaces.md", "pitfalls.md", "disagreements.md",
    "project-workflow.md", "imported-memory.md", "project-agents.md",
}
NON_WEB = {".git", ".gitignore", ".github", *(name.casefold() for name in RULES)}


def check_name(path, *, artifact=False):
    parts = path.casefold().split("/")
    if "\\" in path or any(ord(c) < 32 or ord(c) == 127 for c in path):
        raise SystemExit("Unsafe filename in Pages input.")
    if ("docs", "antigravity") in zip(parts, parts[1:]) or PRIVATE.intersection(parts):
        raise SystemExit("Private archive or management file detected. Stopping before upload.")
    if artifact and NON_WEB.intersection(parts):
        raise SystemExit("Repository-only file in Pages artifact.")


def check_tree(ref):
    data = subprocess.check_output(["git", "ls-tree", "-rz", ref], cwd=ROOT)
    for record in data.split(b"\0"):
        if not record:
            continue
        meta, path = record.split(b"\t", 1)
        check_name(os.fsdecode(path))
        if meta.split()[0] == b"120000":
            raise SystemExit("Static snapshots must not contain symlinks.")


def extract(ref, destination):
    # Preserve public documentation and demos. Exclude instructions at every depth.
    exclusions = [":(exclude,icase)docs/antigravity", ":(exclude,icase).github",
                  ":(exclude,icase).gitignore"]
    exclusions.extend(":(exclude,glob,icase)**/" + name for name in RULES)
    with tempfile.TemporaryFile() as archive:
        subprocess.run(["git", "archive", "--format=tar", ref, "--", ".", *exclusions],
                       cwd=ROOT, stdout=archive, check=True)
        archive.seek(0)
        subprocess.run(["tar", "-xf", "-", "-C", str(destination)], stdin=archive, check=True)


def check_artifact(root):
    def fail(error):
        raise error
    if root.is_symlink() or not root.is_dir():
        raise SystemExit("Missing or unsafe Pages directory.")
    for folder, dirs, files in os.walk(root, onerror=fail):
        for name in dirs + files:
            path = Path(folder, name)
            check_name(path.relative_to(root).as_posix(), artifact=True)
            if path.is_symlink():
                raise SystemExit("Symlink in Pages artifact.")
    for name in ("index.html", "experience/index.html", "history/gemini/index.html", "history/cream-purple/index.html"):
        page = root / name
        if not page.is_file() or not page.stat().st_size:
            raise SystemExit("Missing public entry point: " + name)


def build(root):
    # Resolve once so that preflight and archive always see the same revision.
    current = subprocess.check_output(["git", "rev-parse", "--verify", "HEAD^{commit}"],
                                      cwd=ROOT, text=True).strip()
    for ref in (current, GEMINI, HISTORY):
        check_tree(ref)
    root.mkdir()
    extract(current, root)
    history = root / "history" / "cream-purple"
    history.mkdir(parents=True, exist_ok=False)
    extract(HISTORY, history)
    original = root / "history" / "gemini"
    original.mkdir()
    extract(GEMINI, original)
    # Preserve relative history links inside the original homepage.
    nested = original / "history" / "cream-purple"
    nested.mkdir(parents=True)
    extract(HISTORY, nested)
    check_artifact(root)
    print("Validated snapshots:", current[:10], GEMINI[:10], HISTORY[:10], flush=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("mode", choices=("build", "preview"))
    parser.add_argument("--port", type=int, default=8000)
    args = parser.parse_args()
    if args.mode == "build":
        build(ROOT / "_site")
        return
    with tempfile.TemporaryDirectory(prefix="portfolio-") as tmp:
        public = Path(tmp) / "public"
        build(public)
        handler = partial(SimpleHTTPRequestHandler, directory=str(public))
        with ThreadingHTTPServer(("127.0.0.1", args.port), handler) as server:
            print(f"Preview of committed files: http://127.0.0.1:{server.server_port}/", flush=True)
            try:
                server.serve_forever()
            except KeyboardInterrupt:
                pass


if __name__ == "__main__":
    main()
