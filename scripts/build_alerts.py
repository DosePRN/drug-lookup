#!/usr/bin/env python3
"""Build data/alerts.json from SOURCES_DIR/alerts-raw.json (written by fetch_alerts.py).

Keeps health-product recalls and advisories (drugs, biologics/vaccines, natural health products, "health products")
from the last 3 years, and matches each one to molecules by name. Matching is deliberately conservative:
  - generic names: whole-word match of a Health Canada ingredient name (5+ letters) in the alert title or product field;
  - brand names: single-word prescription brands (6+ letters) that belong to exactly one ingredient set and never
    appear in non-health recalls (so everyday words can't match).
  - "unauthorized product", "undeclared drug" and "sold without market authorization" advisories are left out: they
    are about illegal or adulterated products, not the licensed drug.
  - a longer name is matched first and then removed, so "ethinyl estradiol" doesn't also count as "estradiol".
Output: {"meta": {...}, "a": [{"id","t","u","d","c","cls","iss"}...newest first], "m": {INGREDIENT: [index, ...]}}
"""
import collections, datetime, json, os, re, sys

SRC = sys.argv[1] if len(sys.argv) > 1 else 'sources'
ROOT = os.path.join(os.path.dirname(__file__), '..')
OUT = os.path.join(ROOT, 'data', 'alerts.json')
HEALTH_CATS = {'drugs', 'biologic or vaccine', 'health products', 'natural health products'}
HEALTH_ORGS = {'drugs and health products', 'marketed health products'}
SKIP_TITLE = re.compile(r'unauthori[sz]ed|undeclared|without (?:a )?market authori[sz]ation', re.I)
STOP = {'ALCOHOL', 'WATER', 'GLYCERIN', 'OXYGEN', 'NITROGEN', 'SODIUM', 'POTASSIUM', 'CALCIUM', 'MAGNESIUM', 'IRON',
        'SULFUR', 'ACETONE', 'MENTHOL', 'CAMPHOR', 'HONEY', 'GLUCOSE', 'DEXTROSE', 'SUCROSE', 'LACTOSE', 'STARCH'}
YEARS = 3


def tok(s):
    return ' ' + re.sub(r'[^A-Z0-9]+', ' ', (s or '').upper()).strip() + ' '


def field(r, *names):
    low = {k.lower(): v for k, v in r.items()}
    for n in names:
        v = low.get(n.lower())
        if v not in (None, ''):
            return str(v).strip()
    return ''


def main():
    path = os.path.join(SRC, 'alerts-raw.json')
    raw = json.load(open(path, encoding='utf-8-sig'))
    recs = raw if isinstance(raw, list) else next(v for v in raw.values() if isinstance(v, list))
    P = json.load(open(os.path.join(ROOT, 'data', 'products.json')))

    # --- vocabulary ---
    gen = sorted({c for p in P for c in p['m'].split(' + ') if len(c) >= 5 and c not in STOP and not re.search(r'\d', c)},
                 key=len, reverse=True)
    brand_sets = collections.defaultdict(set)
    for p in P:
        b = (p.get('b') or '').strip().upper()
        if re.fullmatch(r'[A-Z]{6,}', b) and any('PRESCRIPTION' in s for s in p.get('s', [])):
            brand_sets[b].add(p['m'])
    other_words = collections.Counter()
    today = datetime.date.today()
    since = (today - datetime.timedelta(days=365 * YEARS + 1)).isoformat()
    health = []
    for r in recs:
        cat, org = field(r, 'Category').lower(), field(r, 'Organization').lower()
        text = tok(field(r, 'Title')) + tok(field(r, 'Product'))
        if cat in HEALTH_CATS or org in HEALTH_ORGS:
            if field(r, 'Last updated')[:10] >= since and not SKIP_TITLE.search(field(r, 'Title')):
                health.append((r, text))
        else:
            other_words.update(set(text.split()))
    gens = set(gen)
    brands = {b: next(iter(ms)) for b, ms in brand_sets.items() if len(ms) == 1 and other_words[b] == 0 and b not in gens}

    # --- match ---
    gen_rx = [(g, re.compile(' ' + re.escape(g) + ' ')) for g in gen]
    alerts, idx = [], collections.defaultdict(list)
    health.sort(key=lambda x: field(x[0], 'Last updated'), reverse=True)
    for r, text in health:
        hit, rest = set(), text
        for g, rx in gen_rx:   # longest names first
            if rx.search(rest):
                hit.add(g)
                rest = rx.sub('  ', rest)
        for w in set(text.split()):
            if w in brands:
                hit.update(brands[w].split(' + '))
        if not hit:
            continue
        url = field(r, 'URL')
        a = {'id': field(r, 'NID'), 't': field(r, 'Title'), 'u': url if url.startswith('https://recalls-rappels.canada.ca/') else '',
             'd': field(r, 'Last updated')[:10], 'c': field(r, 'Category'), 'cls': field(r, 'Recall class'), 'iss': field(r, 'Issue')}
        a = {k: v for k, v in a.items() if v}
        for g in sorted(hit):
            idx[g].append(len(alerts))
        alerts.append(a)

    # sanity checks: refuse to publish an obviously broken build
    assert len(recs) > 10000, f'only {len(recs)} records in the feed'
    assert len(health) > 200, f'only {len(health)} health-product alerts in {YEARS} years (field names changed?)'
    assert len(alerts) > 30, f'only {len(alerts)} alerts matched a molecule'
    assert len(idx) > 20, f'only {len(idx)} molecules matched'
    meta = {'source': 'Government of Canada Recalls and Safety Alerts (recalls-rappels.canada.ca), open data',
            'built': today.isoformat(), 'since': since, 'feed': len(recs), 'health': len(health), 'matched': len(alerts),
            'molecules': len(idx), 'brands': len(brands)}
    json.dump({'meta': meta, 'a': alerts, 'm': dict(sorted(idx.items()))}, open(OUT, 'w'), separators=(',', ':'), ensure_ascii=False)
    print(json.dumps(meta))
    top = sorted(idx.items(), key=lambda kv: -len(kv[1]))[:25]
    print('Most alerts:', ', '.join(f'{k} {len(v)}' for k, v in top))


if __name__ == '__main__':
    main()
