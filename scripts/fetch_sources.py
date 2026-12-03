#!/usr/bin/env python3
"""Download the latest official source files into SOURCES_DIR.
The ODB XML and EAP spreadsheet file names change each release, so their current links
are read from the ontario.ca pages that list them."""
import json, os, re, sys, urllib.request, urllib.parse

OUT = sys.argv[1] if len(sys.argv) > 1 else 'sources'
UA = {'User-Agent': 'Mozilla/5.0 (compatible; drug-lookup-updater; +https://github.com)', 'Accept': '*/*'}
DPD_ZIP = 'https://www.canada.ca/content/dam/hc-sc/documents/services/drug-product-database/allfiles.zip'
ODB_PAGE = 'https://www.ontario.ca/document/ontario-drug-benefit-odb-formulary-comparative-drug-index-cdi-and-monthly-formulary-0'
EAP_PAGE = 'https://www.ontario.ca/page/exceptional-access-program'


def get(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=120) as r:
        return r.read()


def find_link(page, pattern):
    html = get(page).decode('utf-8', 'replace')
    links = re.findall(r'href="([^"]+)"', html)
    hits = [urllib.parse.urljoin(page, l) for l in links if re.search(pattern, l, re.I)]
    if not hits:
        sys.exit(f'No link matching {pattern} on {page} — the page layout may have changed.')
    return sorted(set(hits))[-1]   # newest date sorts last


def main():
    os.makedirs(OUT, exist_ok=True)
    odb_url = find_link(ODB_PAGE, r'formulary.*data-extract.*\.xml$')
    eap_url = find_link(EAP_PAGE, r'eap-drug-identification-numbers.*\.xlsx$')
    for url, name in [(DPD_ZIP, 'allfiles.zip'), (odb_url, 'odb.xml'), (eap_url, 'eap.xlsx')]:
        data = get(url)
        if len(data) < 50_000:
            sys.exit(f'{url} returned only {len(data)} bytes — probably blocked or moved.')
        open(os.path.join(OUT, name), 'wb').write(data)
        print(f'{name}: {len(data):,} bytes from {url}')
    json.dump({'odb_url': odb_url, 'eap_url': eap_url}, open(os.path.join(OUT, 'sources.json'), 'w'))


if __name__ == '__main__':
    main()
