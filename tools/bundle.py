"""Build the React app that index.html loads.

    python3 tools/bundle.py build     # frontend/app.jsx -> assets/app.<hash>.js + index.html

frontend/app.jsx is the source. It is compiled ahead of time with esbuild
(JSX -> plain JS), so the browser no longer downloads Babel (3 MB) to compile
it on every visit. React / ReactDOM are the production builds in assets/.
All files in assets/ are cached for a year (see _headers): a new app build
gets a new file name, so visitors always get the latest version.

index.html keeps its small self-unpacking bundle (fonts + page markup); this
script only points its <script> tags at the files in assets/.
Needs Node (npx downloads esbuild the first time).
"""
import base64, glob, gzip, hashlib, json, os, re, subprocess, sys

HTML = "index.html"
SRC = "frontend/app.jsx"
ASSETS = "assets"
ESBUILD = "esbuild@0.24.2"
REACT = "/assets/react-18.3.1.min.js"
REACT_DOM = "/assets/react-dom-18.3.1.min.js"
# Old in-manifest assets: React dev, ReactDOM dev, Babel standalone, app source.
OLD = {
    "d83e04b0-8045-4e2a-ba26-2c9e69eeae36": REACT,
    "e3c109cb-93b6-4a00-bd5a-16aca2fa0a22": REACT_DOM,
    "835d9ef3-0cae-41ca-b016-9896fd6a4688": None,
    "cac0e528-d38f-44bb-8f89-a73919a26c38": "APP",
}
MANIFEST = re.compile(r'(<script type="__bundler/manifest">\s*)(.*?)(\s*</script>)', re.S)
TEMPLATE = re.compile(r'(<script type="__bundler/template">\s*)(.*?)(\s*</script>)', re.S)
APP_TAG = re.compile(r'<script src="/assets/app\.[0-9a-f]+\.js"></script>')


def compile_app():
    out = subprocess.run(
        ["npx", "--yes", ESBUILD, SRC, "--loader:.jsx=jsx", "--target=es2017",
         "--minify", "--legal-comments=none", "--charset=utf8"],
        check=True, capture_output=True).stdout
    name = "app.%s.js" % hashlib.sha256(out).hexdigest()[:10]
    for old in glob.glob(os.path.join(ASSETS, "app.*.js")):
        if os.path.basename(old) != name:
            os.remove(old)
    open(os.path.join(ASSETS, name), "wb").write(out)
    return "/" + ASSETS + "/" + name, len(out)


def build():
    app_url, size = compile_app()
    html = open(HTML, encoding="utf-8").read()
    m = MANIFEST.search(html)
    manifest = json.loads(m.group(2))
    t = TEMPLATE.search(html)
    template = json.loads(t.group(2))

    for uuid, url in OLD.items():
        manifest.pop(uuid, None)
        tag = re.compile(r'<script[^>]*src="%s"[^>]*>\s*</script>\s*' % uuid)
        if url is None:
            template = tag.sub("", template)
        elif url == "APP":
            template = tag.sub('<script src="APP"></script>\n', template)
        else:
            template = tag.sub('<script src="%s"></script>\n' % url, template)
    template = APP_TAG.sub('<script src="APP"></script>', template)
    if template.count('<script src="APP"></script>') != 1:
        sys.exit("app <script> tag not found in the template")
    template = template.replace('<script src="APP"></script>', '<script src="%s"></script>' % app_url)
    for need in (REACT, REACT_DOM):
        if need not in template:
            sys.exit("missing %s in the template" % need)

    html = (html[:m.start(2)] + json.dumps(manifest, separators=(",", ":")) + html[m.end(2):t.start(2)]
            + json.dumps(template, ensure_ascii=False).replace("</", "<\\u002F") + html[t.end(2):])
    open(HTML, "w", encoding="utf-8").write(html)
    print("built %s (%d KB), rebuilt %s (%d KB)" % (app_url, size // 1024, HTML, len(html.encode()) // 1024))


if __name__ == "__main__":
    if sys.argv[1:] == ["build"]:
        build()
    else:
        sys.exit(__doc__)
