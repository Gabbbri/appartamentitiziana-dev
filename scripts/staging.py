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
# Normalize robots directives on every page, including legacy redirects.
for file in root.rglob("*.html"):
    html = file.read_text(encoding="utf-8")
    html = re.sub(r'<link\b[^>]*rel="sitemap"[^>]*>', '', html)
    html = re.sub(r'<meta\b(?=[^>]*\bname\s*=\s*["\x27](?:robots|googlebot)["\x27])[^>]*>', '', html, flags=re.I)
    html, count = re.subn(r'<head\b[^>]*>', lambda m: m.group(0) + '<meta name="robots" content="noindex,nofollow"><meta name="googlebot" content="noindex,nofollow">', html, count=1, flags=re.I)
    if count != 1:
        raise SystemExit(f"Missing head: {file}")
    file.write_text(html, encoding="utf-8")
