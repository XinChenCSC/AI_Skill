import argparse
import contextlib
import importlib.util
import json
import os
from pathlib import Path
import re
import subprocess
import sys
from datetime import datetime
from urllib.parse import urlsplit

sys.dont_write_bytecode = True
base = Path(__file__).resolve().parents[1]
cfg = json.loads((base / "local.json").read_text(encoding="utf-8-sig"))
source = Path(cfg["source"])
output = Path(cfg["output"])
connectors = source / "workspace" / "custom-connectors"
x_file = connectors / "custom.x_thread" / "bin" / "x_thread.py"
ig_file = connectors / "custom.instagram_media" / "bin" / "instagram_media.py"
revision = "52619956593c0ad99b9024ac7f564bed973b4528"

def load(name, path):
    spec = importlib.util.spec_from_file_location(name, path)
    module = importlib.util.module_from_spec(spec)
    sys.modules[name] = module
    spec.loader.exec_module(module)
    return module

def folder():
    dest = output / datetime.now().strftime("%Y%m%d-%H%M%S-%f")
    dest.mkdir(exist_ok=False, parents=True)
    return dest

def pdf(path):
    import pymupdf
    with pymupdf.open(path) as doc:
        if doc.needs_pass or not doc.is_pdf:
            raise ValueError("Expected an unlocked PDF")
        dest = folder()
        with (dest / "pages.txt").open("w", encoding="utf-8") as out:
            for page in doc:
                print(f"Page {page.number + 1}", page.get_text(), sep="\n", file=out)
        print(dest / "pages.txt")

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("mode", choices=["check", "post", "thread", "instagram", "pdf"])
    parser.add_argument("target", nargs="?", default="")
    args = parser.parse_args()
    if args.mode == "pdf":
        if Path(args.target).suffix.lower() != ".pdf":
            parser.error("Expected a PDF path")
        return pdf(Path(args.target).resolve(strict=True))
    def git(*parts):
        return subprocess.check_output(["git", "-C", str(source), *parts], text=True).strip()
    if git("rev-parse", "HEAD") != revision or git("status", "--porcelain", "--", "workspace/custom-connectors"):
        parser.error("Check connector revision and local edits before running")
    if args.mode == "check":
        import pymupdf
        x = load("muse_x", x_file)
        ig = load("muse_ig", ig_file)
        assert x.status_target("https://x.com/example/status/1234567890")[1] == "1234567890"
        assert ig.shortcode_from_permalink("https://www.instagram.com/p/abc_12/") == "abc_12"
        items = ig.parse_children('<img class="EmbeddedMediaImage" src="https://example.org/image.jpg">')
        assert len(items) == 1 and items[0]["url"] == "https://example.org/image.jpg"
        with pymupdf.open() as doc:
            page = doc.new_page()
            page.insert_text((40, 60), "Muse PDF test")
            with pymupdf.open(stream=doc.tobytes(), filetype="pdf") as test:
                assert "Muse PDF test" in test[0].get_text()
        print("PASS: X URL, Instagram HTML, PDF round trip")
        return
    u = urlsplit(args.target)
    host = (u.hostname or "").removeprefix("www.")
    if u.scheme != "https" or u.username or u.password or u.port:
        parser.error("Use an HTTPS permalink")
    if args.mode == "instagram":
        match = re.fullmatch(r"/(?:p|reel|reels)/([a-zA-Z0-9_-]{1,64})/?", u.path)
        if host != "instagram.com" or not match:
            parser.error("Expected a public Instagram permalink")
        ig = load("muse_ig", ig_file)
        dest = folder()
        ig.MEDIA_ROOT = str(dest)
        ig.MANIFEST = str(dest / "manifest.json")
        with contextlib.redirect_stdout(sys.stderr):
            code = ig.main(["one", match[1], "--children"])
        if code or not list(dest.rglob("*.jpg")):
            sys.exit("Instagram returned no usable images")
        print(dest)
        return
    match = re.fullmatch(r"/([a-zA-Z0-9_]{1,15})/status/([0-9]{1,21})/?", u.path)
    if host not in ("x.com", "twitter.com") or not match:
        parser.error("Expected an X status permalink")
    url = "https://x.com" + u.path
    result = subprocess.run([sys.executable, "-B", "-X", "utf8", str(x_file), url,
                             "--mode", args.mode, "--json"], capture_output=True,
                            timeout=120, encoding="utf-8", env={**os.environ, "X_THREAD_DEBUG":"0"})
    if result.returncode:
        sys.exit(result.stderr.strip() or "X request failed")
    data = json.loads(result.stdout)
    if not data.get("posts"):
        sys.exit("X returned no posts")
    print(json.dumps(data, ensure_ascii=False))

if __name__ == "__main__":
    main()
