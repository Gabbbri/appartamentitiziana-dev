"""Staging-only URL adaptation; production source paths remain unchanged."""
from pathlib import Path
import re, json

root = Path("dist")
base = "/appartamentitiziana-dev"
# Match only root-relative URLs in generated markup, srcset, CSS and inline JS.
pattern = re.compile(r"""(?P<lead>["'=,(]|,\s+|url\(\s*)(?P<path>/(?!/)[^\s"'<>),;]*)""")
def rewrite(text):
    def replace(m):
        path = m.group("path")
        if path == base or path.startswith(base + "/"):
            return m.group(0)
        candidate = root / path.lstrip("/").split("?")[0].split("#")[0]
        if candidate.is_file() or candidate.is_dir():
            return m.group("lead") + base + path
        return m.group(0)
    return pattern.sub(replace, text)

for file in root.rglob("*"):
    if file.suffix in {".html", ".css", ".js", ".webmanifest"}:
        file.write_text(rewrite(file.read_text(encoding="utf-8")), encoding="utf-8")

# Allow crawlers to read the existing noindex meta tags.
(root / "robots.txt").write_text("User-agent: *\nAllow: /\n", encoding="utf-8")
(root / "sitemap.xml").unlink(missing_ok=True)
# Staging must not advertise a sitemap belonging to the production site.
for file in root.rglob("*.html"):
    html = file.read_text(encoding="utf-8")
    html = re.sub(r'<link\b[^>]*rel="sitemap"[^>]*>', '', html)
    if 'name="robots"' not in html:
        html = html.replace("<head>", '<head><meta name="robots" content="noindex,nofollow">', 1)
    if not re.search(r'name="robots" content="noindex,\s*nofollow"', html):
        raise SystemExit(f"Missing noindex: {file}")
    file.write_text(html, encoding="utf-8")
