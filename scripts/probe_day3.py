#!/usr/bin/env python3
"""Temporary probe 2: look for downloadable formulary files on plan pages."""
import re, urllib.request, urllib.parse
UA = {'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36', 'Accept': 'text/html,*/*'}
def get(url):
    try:
        with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=90) as r:
            return r.status, r.geturl(), r.headers.get('Content-Type'), r.read()
    except Exception as e:
        return getattr(e, 'code', 'ERR'), url, str(e)[:200], b''
for u in ['https://nihb-ssna.express-scripts.ca/en', 'https://nihb-ssna.express-scripts.ca/en/0205140506092019/16/160407',
          'https://nihb-ssna.express-scripts.ca/en/0/a/16', 'https://formulary.drugplan.ehealthsask.ca/',
          'https://www.ab.bluecross.ca/dbl/', 'https://www.ab.bluecross.ca/dbl/publications.php', 'https://idbl.ab.bluecross.ca/idbl/load.do',
          'https://www.ramq.gouv.qc.ca/en/about-us/list-medications', 'https://web22.gov.mb.ca/eFormulary/',
          'https://www2.gov.bc.ca/gov/content/health/practitioner-professional-resources/pharmacare/formulary']:
    s, f, ct, b = get(u)
    t = re.search(rb'<title[^>]*>(.*?)</title>', b, re.S | re.I)
    print(u, '->', s, f, ct, len(b), (t.group(1).strip()[:120] if t else b''))
    hrefs = sorted(set(re.findall(rb'href="([^"#]+)"', b, re.I)))
    for l in hrefs:
        L = urllib.parse.urljoin(f, l.decode('latin-1'))
        if re.search(r'\.(csv|xlsx?|xml|json|zip|txt|pdf)(\?|$)|download|export|benefit|formular|dbl|list', L, re.I):
            print('    ', L)
    if s == 200 and len(b) < 4000: print('   BODY', b[:1500])
