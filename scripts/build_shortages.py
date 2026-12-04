#!/usr/bin/env python3
"""Build data/shortages.json from SOURCES_DIR/shortages-raw.json (written by fetch_shortages.py).

Output: {"meta": {...}, "s": {DIN: {"st": status, "r": reason, "end": anticipated end date, "start": start date,
         "up": last updated, "id": report id, "u": report URL, "b": brand, "str": strength}}}
Only shortage reports (not discontinuations) with status active_confirmed or anticipated_shortage are kept.
If shortages-raw.json is missing (no API secrets), nothing is written and the script exits 0.
"""
import datetime, json, os, re, sys

SRC = sys.argv[1] if len(sys.argv) > 1 else 'sources'
OUT = os.path.join(os.path.dirname(__file__), '..', 'data', 'shortages.json')
REPORT_URL = 'https://healthproductshortages.ca/shortage/{id}'
KEEP = {'active_confirmed': 0, 'anticipated_shortage': 1}   # lower wins when a DIN has several reports


def first(rec, *keys):
    for k in keys:
        v = rec.get(k)
        if v not in (None, '', 'null'):
            return v
    return None


def day(v):
    return str(v)[:10] if v else None


def rank(item):
    return (KEEP[item['st']], -int(re.sub(r'\D', '', item.get('up') or '') or 0))


def din_of(rec):
    raw = first(rec, 'din') or (rec.get('drug') or {}).get('din')
    d = re.sub(r'\D', '', str(raw or ''))
    return d.zfill(8) if 1 <= len(d) <= 8 and int(d) else None


def main():
    path = os.path.join(SRC, 'shortages-raw.json')
    if not os.path.exists(path):
        print('No shortages-raw.json (API secrets not set or fetch skipped) — leaving data/shortages.json as is.')
        return
    raw = json.load(open(path))
    recs = raw['records']
    out, kinds = {}, {}
    for rec in recs:
        kind = ((rec.get('type') or {}).get('label') if isinstance(rec.get('type'), dict) else rec.get('type')) or 'shortage'
        kinds[kind] = kinds.get(kind, 0) + 1
        st = rec.get('status')
        din = din_of(rec)
        if kind != 'shortage' or st not in KEEP or not din:
            continue
        reason = rec.get('shortage_reason')
        reason = reason.get('en_reason') if isinstance(reason, dict) else reason
        rid = rec.get('id')
        item = {'st': st, 'r': reason,
                'end': day(first(rec, 'estimated_end_date', 'anticipated_end_date')),
                'start': day(first(rec, 'actual_start_date', 'anticipated_start_date')),
                'up': day(first(rec, 'updated_date')), 'id': rid,
                'u': REPORT_URL.format(id=int(rid)) if str(rid or '').isdigit() else None,
                'b': first(rec, 'en_drug_brand_name', 'brand_name'), 'str': first(rec, 'drug_strength')}
        item = {k: v for k, v in item.items() if v not in (None, '')}
        old = out.get(din)
        if not old or rank(item) < rank(old):   # prefer confirmed over anticipated, then the newest report
            out[din] = item
    # sanity checks: refuse to publish an obviously broken build (Canada usually has 1,000+ active reports)
    assert len(recs) >= 100, f'only {len(recs)} reports downloaded'
    assert len(out) >= 100, f'only {len(out)} usable DINs out of {len(recs)} reports (field names changed?) types={kinds}'
    assert sum(1 for v in out.values() if v['st'] == 'active_confirmed') >= 50, 'fewer than 50 active shortages'
    meta = {'source': 'Health Product Shortages Canada (healthproductshortages.ca, formerly Drug Shortages Canada)',
            'fetched': raw.get('fetched'), 'built': datetime.date.today().isoformat(), 'count': len(out),
            'active': sum(1 for v in out.values() if v['st'] == 'active_confirmed')}
    json.dump({'meta': meta, 's': out}, open(OUT, 'w'), separators=(',', ':'), ensure_ascii=False)
    print(json.dumps(meta))


if __name__ == '__main__':
    main()
