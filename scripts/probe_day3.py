#!/usr/bin/env python3
"""Temporary probe (throwaway branch): inspect official open-data feeds and plan links from the Actions runner."""
import json, re, sys, urllib.request, urllib.parse, io, csv

UA = {'User-Agent': 'Mozilla/5.0 (compatible; drug-lookup-updater; +https://github.com/DosePRN/drug-lookup)', 'Accept': '*/*'}


def get(url, n=None):
    try:
        with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=90) as r:
            b = r.read() if n is None else r.read(n)
            return r.status, r.geturl(), r.headers.get('Content-Type'), b
    except Exception as e:
        return getattr(e, 'code', 'ERR'), url, str(e)[:200], b''


def show_json(b):
    try:
        d = json.loads(b.decode('utf-8-sig'))
    except Exception as e:
        print('  not json', e); return
    if isinstance(d, dict):
        print('  dict keys', list(d)[:20])
        for k, v in d.items():
            if isinstance(v, list) and v:
                print('  list', k, len(v)); d = v; break
    if isinstance(d, list):
        print('  records', len(d))
        for r in d[:3]:
            print('  REC', json.dumps(r, ensure_ascii=False)[:1500])
        cats = {}
        for r in d:
            if isinstance(r, dict):
                for k, v in r.items():
                    if re.search(r'categ|type|organi|class', k, re.I) and isinstance(v, str):
                        cats[(k, v[:60])] = cats.get((k, v[:60]), 0) + 1
        for (k, v), n in sorted(cats.items(), key=lambda x: -x[1])[:60]:
            print('  CAT', k, '=', v, n)


print('=== RECALLS ===')
for u in ['https://recalls-rappels.canada.ca/sites/default/files/opendata-donneesouvertes/HCRSAMOpenData.json',
          'https://recalls-rappels.canada.ca/sites/default/files/opendata-donneesouvertes/HCRSAMOpenData.csv',
          'https://healthycanadians.gc.ca/recall-alert-rappel-avis/api/recent/en']:
    s, f, ct, b = get(u)
    print(u, s, f, ct, len(b))
    if b and 'json' in (ct or '') or u.endswith('.json'):
        show_json(b)
    elif b:
        print('  HEAD', b[:800])


def ckan(base, q, rows=8):
    s, f, ct, b = get(base + '/api/3/action/package_search?' + urllib.parse.urlencode({'q': q, 'rows': rows}))
    print(f'--- CKAN {base} q={q!r}: {s}')
    try:
        res = json.loads(b)['result']['results']
    except Exception as e:
        print('  fail', e, b[:200]); return
    for p in res:
        t = p.get('title') or ''
        if isinstance(t, dict): t = t.get('en') or str(t)
        print('  PKG', p.get('name'), '|', t[:120], '|', (p.get('organization') or {}).get('name'))
        for r in p.get('resources', [])[:12]:
            print('     RES', r.get('format'), r.get('url'))


ckan('https://open.canada.ca/data', 'recalls safety alerts')
ckan('https://open.canada.ca/data', 'Non-Insured Health Benefits drug benefit list')
ckan('https://open.canada.ca/data', 'NIHB drug')
ckan('https://catalogue.data.gov.bc.ca', 'pharmacare formulary')
ckan('https://catalogue.data.gov.bc.ca', 'pharmacare drug')
ckan('https://open.alberta.ca', 'drug benefit list')
ckan('https://www.donneesquebec.ca/recherche', 'liste des médicaments RAMQ')
ckan('https://www.donneesquebec.ca/recherche', 'médicaments assurés')

print('=== LINKS ===')
for u in ['https://www.sac-isc.gc.ca/eng/1572888328565/1572888420703',
          'https://nihb-ssna.express-scripts.ca/en/0/a/16',
          'https://www.sac-isc.gc.ca/eng/1576790320164/1576790364553',
          'https://pharmacareformularysearch.gov.bc.ca/',
          'https://idbl.ab.bluecross.ca/idbl/load.do',
          'https://formulary.drugplan.ehealthsask.ca/',
          'https://www.gov.mb.ca/health/mdbif/',
          'https://www.ramq.gouv.qc.ca/en/about-us/list-medications',
          'https://www.ramq.gouv.qc.ca/fr/a-propos/liste-medicaments']:
    s, f, ct, b = get(u)
    t = re.search(rb'<title[^>]*>(.*?)</title>', b, re.S | re.I)
    print(u, '->', s, f, (t.group(1).strip()[:120] if t else b''))
    links = sorted(set(re.findall(rb'href="([^"]+\.(?:csv|xlsx?|xml|json|zip|pdf|txt))"', b, re.I)))
    for l in links[:40]:
        print('    FILE', urllib.parse.urljoin(f, l.decode('latin-1')))
    for l in sorted(set(re.findall(rb'href="([^"]*(?:drug|formulary|benefit|nihb|dbl|list)[^"]*)"', b, re.I)))[:40]:
        print('    LINK', urllib.parse.urljoin(f, l.decode('latin-1')))
