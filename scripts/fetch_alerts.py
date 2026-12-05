#!/usr/bin/env python3
"""Download the Government of Canada Recalls and Safety Alerts open data (all categories, English JSON) into
SOURCES_DIR/alerts-raw.json. Dataset: open.canada.ca d38de914-c94c-429b-8ab1-8776c31643e3 (Open Government Licence – Canada).
The file URL is read from the open.canada.ca catalogue so a move doesn't break the build; the known URL is the fallback."""
import json, os, sys, urllib.request

OUT = sys.argv[1] if len(sys.argv) > 1 else 'sources'
UA = {'User-Agent': 'Mozilla/5.0 (compatible; drug-lookup-updater; +https://github.com/DosePRN/drug-lookup)', 'Accept': '*/*'}
DATASET = 'https://open.canada.ca/data/api/action/package_show?id=d38de914-c94c-429b-8ab1-8776c31643e3'
KNOWN = 'https://recalls-rappels.canada.ca/sites/default/files/opendata-donneesouvertes/HCRSAMOpenData.json'


def get(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=180) as r:
        return r.read()


def main():
    os.makedirs(OUT, exist_ok=True)
    url = KNOWN
    try:
        res = json.loads(get(DATASET))['result']['resources']
        hits = [r['url'] for r in res if (r.get('format') or '').upper() == 'JSON' and 'HCRSAM' in r.get('url', '')]
        if hits:
            url = hits[0]
    except Exception as e:  # catalogue down: use the known URL
        print(f'Catalogue lookup failed ({e}); using {KNOWN}')
    data = get(url)
    if len(data) < 1_000_000:
        sys.exit(f'{url} returned only {len(data)} bytes — probably blocked or moved.')
    open(os.path.join(OUT, 'alerts-raw.json'), 'wb').write(data)
    print(f'alerts-raw.json: {len(data):,} bytes from {url}')


if __name__ == '__main__':
    main()
