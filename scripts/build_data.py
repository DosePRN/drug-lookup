#!/usr/bin/env python3
"""Rebuild data/products.json and data/odb.json from the three official sources.

Usage: python3 scripts/build_data.py SOURCES_DIR
SOURCES_DIR must contain:
  allfiles.zip   Health Canada Drug Product Database extract (marketed products)
  odb.xml        ODB Formulary / CDI XML data extract
  eap.xlsx       Ontario "EAP drugs with DINs" spreadsheet
  sources.json   (optional) {"odb_url":..., "eap_url":...} written by fetch_sources.py
"""
import csv, io, json, re, sys, zipfile, collections, datetime, os
import xml.etree.ElementTree as ET

SRC = sys.argv[1] if len(sys.argv) > 1 else 'sources'
OUT = os.path.join(os.path.dirname(__file__), '..', 'data')

SALTS = set("""HYDROCHLORIDE HCL SODIUM CALCIUM MESYLATE MESILATE MALEATE ERBUMINE ARGININE BESYLATE BESILATE SUCCINATE
TARTRATE FUMARATE CITRATE POTASSIUM MAGNESIUM HYCLATE MONOHYDRATE DIHYDRATE TRIHYDRATE HEMIHYDRATE SESQUIHYDRATE SULFATE
SULPHATE ACETATE BROMIDE CILEXETIL MEDOXOMIL XINAFOATE PROPIONATE FUROATE DIPROPIONATE HYDROBROMIDE OXALATE DISODIUM
DIMESYLATE HEMIFUMARATE NITRATE PHOSPHATE LACTATE GLUCONATE BITARTRATE DIHYDROCHLORIDE ANHYDROUS TROMETHAMINE MALATE
STEARATE PAMOATE DECANOATE ENANTHATE CYPIONATE VALERATE BENZOATE TOSYLATE NAPADISYLATE SALICYLATE ACETONIDE PIVALATE
CAMSYLATE EDISYLATE AXETIL PIVOXIL MONOSODIUM""".split())
KEEP = {'DIMETHYL FUMARATE', 'MONOMETHYL FUMARATE', 'DIROXIMEL FUMARATE', 'SODIUM POLYSTYRENE SULFONATE',
        'CALCIUM POLYSTYRENE SULFONATE', 'MAGNESIUM SULFATE', 'FERROUS SULFATE', 'FERROUS FUMARATE', 'FERROUS GLUCONATE',
        'ZINC SULFATE', 'CALCIUM CARBONATE', 'CALCIUM ACETATE', 'POTASSIUM CHLORIDE', 'SODIUM BICARBONATE',
        'LITHIUM CARBONATE', 'LITHIUM CITRATE', 'MAGNESIUM HYDROXIDE', 'SODIUM CHLORIDE', 'SODIUM FLUORIDE',
        'SODIUM PICOSULFATE', 'PEG 3350', 'POTASSIUM CITRATE', 'SEVELAMER CARBONATE', 'LANTHANUM CARBONATE',
        'CALCIUM GLUCONATE', 'MAGNESIUM CITRATE'}
CATIONS = {'SODIUM', 'POTASSIUM', 'CALCIUM', 'MAGNESIUM', 'AMMONIUM', 'ZINC', 'BENZALKONIUM', 'CETYLPYRIDINIUM', 'FERRIC',
           'FERROUS', 'STRONTIUM', 'CHROMIC', 'CUPRIC', 'MANGANESE', 'LITHIUM'}


def norm(n):
    n = re.sub(r'\s*\(.*?\)\s*', '', n).strip().upper()
    if n in KEEP:
        return n
    w = n.split()
    while len(w) > 1 and (w[-1] in SALTS or (w[-1] == 'CHLORIDE' and len(w) == 2 and w[0] not in CATIONS)):
        w.pop()
    return ' '.join(w)


# ---------- Health Canada DPD ----------
def build_dpd():
    z = zipfile.ZipFile(os.path.join(SRC, 'allfiles.zip'))
    rd = lambda f: list(csv.reader(io.TextIOWrapper(z.open(f), encoding='latin-1')))
    extract_date = max(datetime.datetime(*i.date_time) for i in z.infolist()).date().isoformat()
    drug = {r[0]: r for r in rd('drug.txt') if r[2] == 'Human'}
    ing = collections.defaultdict(list)
    for r in rd('ingred.txt'):
        if r[0] in drug:
            ing[r[0]].append([r[2], r[4], r[5], r[7], r[9]])

    def multi(f, col):
        m = collections.defaultdict(list)
        for r in rd(f):
            if r[0] in drug and r[col] not in m[r[0]]:
                m[r[0]].append(r[col])
        return m
    form, route, sch = multi('form.txt', 2), multi('route.txt', 2), multi('schedule.txt', 1)
    comp = {r[0]: r[3] for r in rd('comp.txt')}
    ther = {}
    for r in rd('ther.txt'):
        if r[0] in drug and r[0] not in ther:
            ther[r[0]] = (r[1], r[2])
    names = set(z.namelist())
    bios = {r[0] for r in rd('biosimilar.txt')} if 'biosimilar.txt' in names else set()
    T = lambda s: s.title() if s else s
    P = []
    for c, r in drug.items():
        ai = ing.get(c, [])
        mol = ' + '.join(sorted({norm(a[0]) for a in ai})) or norm(r[4])
        t = ther.get(c, ('', ''))
        P.append({'c': int(c), 'd': r[3], 'b': r[4], 'de': r[5] or None, 'co': comp.get(c, ''), 'ai': ai, 'm': mol,
                  'f': [T(x) for x in form.get(c, [])], 'r': [T(x) for x in route.get(c, [])], 's': sch.get(c, []),
                  'atc': t[0], 'atcn': t[1], 'bio': 1 if c in bios else 0})
    return P, extract_date


# ---------- ODB XML ----------
def txt(e, tag):
    c = e.find(tag)
    return c.text.strip() if c is not None and c.text else None


def build_odb():
    root = ET.parse(os.path.join(SRC, 'odb.xml')).getroot()
    man = {m.get('id'): (m.text or '') for m in root.iter('manufacturer')}
    fm = root.find('formulary')
    odb, LU, gnotes = {}, {}, {}
    for p2 in fm.findall('pcg2'):
        cat = txt(p2, 'name')
        for p6 in p2.findall('pcg6'):
            for gn in p6.findall('genericName'):
                gname = txt(gn, 'name')
                if txt(gn, 'note'):
                    gnotes[gname] = txt(gn, 'note')
                for g in gn.findall('pcgGroup'):
                    lid = g.get('lccId')
                    if lid and lid not in LU:
                        LU[lid] = [[n.get('reasonForUseId') or '', n.get('type') or '', ''.join(n.itertext()).strip()]
                                   for n in g.findall('lccNote')]
                    for p9 in g.findall('pcg9'):
                        pn = txt(p9, 'note')
                        for d in p9.findall('drug'):
                            a = {k: v for k, v in d.attrib.items() if k != 'id'}
                            rec = {'g': gname, 'cat': cat, 'st': txt(p9, 'strength'), 'df': txt(p9, 'dosageForm'),
                                   'n': txt(d, 'name'), 'mf': man.get(txt(d, 'manufacturerId'), txt(d, 'manufacturerId')),
                                   'pr': txt(d, 'individualPrice'), 'pay': txt(d, 'amountMOHLTCPays'),
                                   'dc': txt(d, 'dailyCost') or txt(p9, 'dailyCost'), 'ld': txt(d, 'listingDate'),
                                   'note': txt(d, 'note') or pn, 'a': a}
                            if lid:
                                rec['lu'] = lid
                            odb[d.get('id')] = {k: v for k, v in rec.items() if v is not None}
    meta = {'formularyDate': fm.get('formularyDate'), 'extractCreated': root.get('createDate'), 'edition': fm.get('edition')}
    return odb, LU, gnotes, meta


# ---------- EAP list ----------
def build_eap():
    import openpyxl
    wb = openpyxl.load_workbook(os.path.join(SRC, 'eap.xlsx'), read_only=True, data_only=True)
    eap, title = {}, ''
    for ws in wb.worksheets:
        hdr = None
        for row in ws.iter_rows(values_only=True):
            cells = ['' if v is None else str(v).strip() for v in row]
            if not hdr:
                if cells and cells[0] == 'Generic Name':
                    hdr = cells
                elif cells and cells[0].startswith('EAP Drug List'):
                    title = cells[0]
                continue
            if len(cells) > 1 and cells[1]:
                din = re.sub(r'\D', '', cells[1].split('.')[0]).zfill(8)
                eap[din] = [cells[0], cells[2] if len(cells) > 2 else '', cells[3] if len(cells) > 3 else '',
                            cells[4] if len(cells) > 4 else '']
        if eap:
            break
    return eap, title


def main():
    P, dpd_date = build_dpd()
    odb, LU, gnotes, meta = build_odb()
    eap, eap_title = build_eap()
    src = {}
    if os.path.exists(os.path.join(SRC, 'sources.json')):
        src = json.load(open(os.path.join(SRC, 'sources.json')))
    dins = {p['d'] for p in P}
    for din, o in odb.items():
        if din in dins:
            continue
        P.append({'c': 0, 'd': din, 'b': (o.get('n') or '').upper(), 'co': o.get('mf', ''),
                  'ai': [[o['g'], o.get('st') or '', '', '', '']],
                  'm': ' + '.join(sorted({norm(x) for x in re.split(r'\s*&\s*', o['g'])})),
                  'f': [o.get('df') or ''], 'r': [], 's': ['ODB LISTING'], 'odbOnly': 1})
    for p in P:
        for k in list(p):
            if p[k] in (None, [], '', 0) and k != 'c':
                del p[k]
    meta.update({'source': src.get('odb_url', ''), 'eapSource': src.get('eap_url', ''), 'eapList': eap_title or 'EAP drug list',
                 'dpdExtract': dpd_date, 'built': datetime.date.today().isoformat()})
    # sanity checks: refuse to publish an obviously broken build
    assert len(P) > 10000, f'only {len(P)} products'
    assert len(odb) > 5000, f'only {len(odb)} ODB DINs'
    assert len(eap) > 500, f'only {len(eap)} EAP DINs'
    os.makedirs(OUT, exist_ok=True)
    json.dump(P, open(os.path.join(OUT, 'products.json'), 'w'), separators=(',', ':'))
    json.dump({'meta': meta, 'odb': odb, 'LU': LU, 'gnotes': gnotes, 'eap': eap},
              open(os.path.join(OUT, 'odb.json'), 'w'), separators=(',', ':'))
    print(json.dumps({'products': len(P), 'odb': len(odb), 'lu': len(LU), 'eap': len(eap), **meta}))


if __name__ == '__main__':
    main()
