#!/usr/bin/env python3
"""Crawl the site's sitemap (or a list of URLs) and report on-page SEO basics.

Standard library only. Usage:
    python3 scripts/seo_crawl.py https://table-tennis-tools.vercel.app
    python3 scripts/seo_crawl.py https://table-tennis-tools.vercel.app --urls /  # skip sitemap, check these paths
"""
import json
import re
import sys
import urllib.error
import urllib.parse
import urllib.request
from html.parser import HTMLParser

UA = "seo-crawl/1.0 (site audit)"


class Page(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.title = None
        self.description = None
        self.canonical = None
        self.robots = None
        self.h1 = 0
        self.jsonld = []
        self.in_title = False
        self.in_jsonld = False
        self.buf = []
        self.text = []
        self.skip = 0

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag in ("script", "style"):
            self.skip += 1
            if tag == "script" and a.get("type") == "application/ld+json":
                self.in_jsonld, self.buf = True, []
        elif tag == "title":
            self.in_title, self.buf = True, []
        elif tag == "h1":
            self.h1 += 1
        elif tag == "meta":
            if a.get("name") == "description":
                self.description = a.get("content", "")
            elif a.get("name") == "robots":
                self.robots = a.get("content", "")
        elif tag == "link" and a.get("rel") == "canonical":
            self.canonical = a.get("href")

    def handle_endtag(self, tag):
        if tag in ("script", "style"):
            self.skip = max(0, self.skip - 1)
            if tag == "script" and self.in_jsonld:
                self.jsonld.append("".join(self.buf))
                self.in_jsonld = False
        elif tag == "title" and self.in_title:
            self.title = "".join(self.buf).strip()
            self.in_title = False

    def handle_data(self, data):
        if self.in_title or self.in_jsonld:
            self.buf.append(data)
        elif not self.skip:
            self.text.append(data)


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return r.status, r.read().decode("utf-8", "replace"), r.geturl()
    except urllib.error.HTTPError as e:
        return e.code, "", url
    except Exception as e:  # network errors
        return 0, "", url


def sitemap_urls(base):
    status, body, _ = fetch(base.rstrip("/") + "/sitemap.xml")
    if status != 200:
        return []
    return re.findall(r"<loc>\s*([^<]+?)\s*</loc>", body)


def audit(url):
    status, body, final = fetch(url)
    row = {"url": url, "status": status, "final_url": final, "bytes": len(body.encode())}
    if status != 200:
        row["problems"] = [f"HTTP {status}"]
        return row
    p = Page()
    p.feed(body)
    words = len(re.findall(r"\b\w+\b", " ".join(p.text)))
    jsonld_ok = []
    for block in p.jsonld:
        try:
            json.loads(block)
            jsonld_ok.append(True)
        except ValueError:
            jsonld_ok.append(False)
    row.update({
        "title": p.title,
        "title_len": len(p.title or ""),
        "description_len": len(p.description or ""),
        "h1": p.h1,
        "canonical": p.canonical,
        "robots": p.robots,
        "jsonld_blocks": len(p.jsonld),
        "jsonld_valid": all(jsonld_ok) if jsonld_ok else None,
        "words": words,
    })
    problems = []
    if not p.title:
        problems.append("missing title")
    elif len(p.title) > 60:
        problems.append(f"title {len(p.title)} chars (>60)")
    if not p.description:
        problems.append("missing meta description")
    elif len(p.description) > 155:
        problems.append(f"description {len(p.description)} chars (>155)")
    if p.h1 != 1:
        problems.append(f"{p.h1} H1 tags (want 1)")
    if not p.canonical:
        problems.append("no canonical")
    if p.robots and "noindex" in p.robots:
        problems.append("noindex")
    if not all(jsonld_ok):
        problems.append("invalid JSON-LD")
    row["problems"] = problems
    return row


def main():
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(1)
    base = sys.argv[1].rstrip("/")
    if "--urls" in sys.argv:
        paths = sys.argv[sys.argv.index("--urls") + 1:]
        urls = [urllib.parse.urljoin(base + "/", p.lstrip("/")) for p in paths]
    else:
        urls = sitemap_urls(base) or [base + "/"]
    rows = [audit(u) for u in urls]
    print(json.dumps(rows, indent=2, ensure_ascii=False))
    bad = sum(1 for r in rows if r.get("problems"))
    print(f"\n{len(rows)} URLs checked, {bad} with problems", file=sys.stderr)


if __name__ == "__main__":
    main()
