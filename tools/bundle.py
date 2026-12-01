"""Extract / rebuild the React app that lives compressed inside index.html.

    python3 tools/bundle.py extract   # index.html -> frontend/app.jsx
    python3 tools/bundle.py build     # frontend/app.jsx -> index.html

index.html is a self-contained bundle (assets gzip+base64 in a JSON
manifest). Only the app source is touched; everything else stays as is.
"""
import base64, gzip, json, re, sys

HTML = "index.html"
SRC = "frontend/app.jsx"
APP_UUID = "cac0e528-d38f-44bb-8f89-a73919a26c38"
RX = re.compile(r'(<script type="__bundler/manifest">\s*)(.*?)(\s*</script>)', re.S)

def main(cmd):
    html = open(HTML, encoding="utf-8").read()
    m = RX.search(html)
    manifest = json.loads(m.group(2))
    entry = manifest[APP_UUID]
    if cmd == "extract":
        raw = base64.b64decode(entry["data"])
        open(SRC, "wb").write(gzip.decompress(raw) if entry.get("compressed") else raw)
        print("wrote", SRC)
    elif cmd == "build":
        data = open(SRC, "rb").read()
        entry["data"] = base64.b64encode(gzip.compress(data, mtime=0) if entry.get("compressed") else data).decode()
        html = html[:m.start(2)] + json.dumps(manifest, separators=(",", ":")) + html[m.end(2):]
        open(HTML, "w", encoding="utf-8").write(html)
        print("rebuilt", HTML)
    else:
        sys.exit(__doc__)

if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "")
