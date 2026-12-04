#!/usr/bin/env python3
"""Download current drug shortage reports from Health Product Shortages Canada
(healthproductshortages.ca — the site called Drug Shortages Canada until January 2026).

The only documented machine-readable access is the site's public API, which needs a free account with a
verified email (https://healthproductshortages.ca/blog/52). Credentials come from the environment variables
DSC_EMAIL and DSC_PASSWORD, which the GitHub workflow fills from repository secrets of the same names.
If either is missing, this script prints a notice and exits 0 so the weekly build carries on without it.

Usage: python3 scripts/fetch_shortages.py SOURCES_DIR   -> writes SOURCES_DIR/shortages-raw.json
Never prints the credentials or the auth token.
"""
import datetime, json, os, sys, time, urllib.error, urllib.parse, urllib.request

OUT = sys.argv[1] if len(sys.argv) > 1 else 'sources'
# The API documentation still lists the drugshortagescanada.ca host; the new domain is tried second.
BASES = ['https://www.drugshortagescanada.ca/api/v1', 'https://healthproductshortages.ca/api/v1']
STATUSES = ['active_confirmed', 'anticipated_shortage']   # current and expected shortages only
LIMIT, MAX_PAGES = 1000, 60
UA = 'drug-lookup-updater (+https://github.com/DosePRN/drug-lookup)'


def call(url, data=None, headers=None):
    h = {'User-Agent': UA, 'Accept': 'application/json', **(headers or {})}
    body = urllib.parse.urlencode(data).encode() if data is not None else None
    if body is not None:
        h['Content-Type'] = 'application/x-www-form-urlencoded'
    req = urllib.request.Request(url, data=body, headers=h, method='POST' if body is not None else 'GET')
    with urllib.request.urlopen(req, timeout=90) as r:
        return r.status, dict(r.headers), r.read()


def error_text(e):
    try:
        j = json.loads(e.read().decode('utf-8', 'replace'))
        return (j.get('en') or j.get('error', {}).get('en') or '')[:200] if isinstance(j, dict) else ''
    except Exception:
        return ''


def login(email, password):
    problems = []
    for base in BASES:
        try:
            status, headers, _ = call(base + '/login', {'email': email, 'password': password})
            token = {k.lower(): v for k, v in headers.items()}.get('auth-token')
            if status == 200 and token:
                return base, token
            problems.append(f'{base}: HTTP {status}, no auth-token header')
        except urllib.error.HTTPError as e:
            hint = {400: 'email or password not accepted', 403: 'account email not verified yet'}.get(e.code, '')
            problems.append(f'{base}: HTTP {e.code} {hint} {error_text(e)}'.strip())
        except Exception as e:
            problems.append(f'{base}: {type(e).__name__}: {e}')
    sys.exit('Shortage API login failed:\n  ' + '\n  '.join(problems))


def search(base, token, **params):
    url = base + '/search?' + urllib.parse.urlencode(params)
    for attempt in range(3):
        try:
            _, _, body = call(url, headers={'auth-token': token})
            return json.loads(body)
        except urllib.error.HTTPError as e:
            if e.code == 429 and attempt < 2:      # 1000 requests/hour limit
                time.sleep(60)
                continue
            raise


def main():
    email, password = os.environ.get('DSC_EMAIL', '').strip(), os.environ.get('DSC_PASSWORD', '')
    if not email or not password:
        print('::notice::DSC_EMAIL / DSC_PASSWORD secrets are not set — skipping the drug shortage refresh. '
              'The site keeps whatever data/shortages.json it already has.')
        return
    base, token = login(email, password)
    records = []
    for st in STATUSES:
        offset = 0
        for _ in range(MAX_PAGES):
            j = search(base, token, filter_status=st, limit=LIMIT, offset=offset, orderby='id', order='asc')
            data = j.get('data') or []
            records.extend(data)
            total = int(j.get('total') or 0)
            offset += len(data)
            if not data or offset >= total:
                break
        print(f'{st}: {offset} reports')
    os.makedirs(OUT, exist_ok=True)
    json.dump({'fetched': datetime.datetime.now(datetime.timezone.utc).isoformat(timespec='seconds'), 'api': base,
               'records': records}, open(os.path.join(OUT, 'shortages-raw.json'), 'w'))
    print(f'shortages-raw.json: {len(records)} reports from {base}')


if __name__ == '__main__':
    main()
