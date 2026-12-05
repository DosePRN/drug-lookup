#!/usr/bin/env python3
"""Temporary probe 3: link check (status, final URL, title) for cited sources."""
import re, urllib.request
UA = {'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36'}
for u in open('scripts/links.txt').read().split():
    try:
        with urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60) as r:
            b = r.read(200000); t = re.search(rb'<title[^>]*>(.*?)</title>', b, re.S | re.I)
            print(r.status, u, '->', r.geturl(), r.headers.get('Content-Type'), (t.group(1).strip()[:100] if t else b[:8]))
    except Exception as e:
        print('ERR', u, getattr(e, 'code', ''), str(e)[:100])
