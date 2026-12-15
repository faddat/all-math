#!/usr/bin/env python3
"""Porkbun DNS for all-math.lol (run from GitHub Actions; secrets PORKBUN_API_KEY / PORKBUN_SECRET).
Usage: dns.py list | apply <A-ipv4> <AAAA-ipv6>"""
import json, os, sys, urllib.request
AUTH = {'apikey': os.environ['PORKBUN_API_KEY'], 'secretapikey': os.environ['PORKBUN_SECRET']}
DOMAIN = 'all-math.lol'
def api(path, body=None):
    data = dict(AUTH, **(body or {}))
    req = urllib.request.Request(f'https://api.porkbun.com/api/json/v3/dns/{path}', data=json.dumps(data).encode(),
                                 headers={'Content-Type': 'application/json', 'User-Agent': 'all-math-dns/1.0'})
    try:
        return json.load(urllib.request.urlopen(req, timeout=30))
    except urllib.error.HTTPError as e:
        body = e.read().decode(errors='ignore')
        print(f'HTTP {e.code} from Porkbun:', body[:500]); sys.exit(2)
cmd = sys.argv[1]
if cmd == 'list':
    for r in api(f'retrieve/{DOMAIN}')['records']:
        print(f"{r['id']:>12}  {r['type']:6} {r['name']:26} {r['content'][:50]}")
elif cmd == 'apply':
    a, aaaa = sys.argv[2], sys.argv[3]
    for r in api(f'retrieve/{DOMAIN}')['records']:
        if r['type'] in ('A', 'AAAA', 'ALIAS', 'URL', 'CNAME') and r['name'] in (DOMAIN, 'www.' + DOMAIN):
            print('delete', r['type'], r['name'], r['content'][:40]); api(f'delete/{DOMAIN}/{r["id"]}')
    for t, c in (('A', a), ('AAAA', aaaa)):
        if c: print('create', t, c, api(f'create/{DOMAIN}', {'type': t, 'content': c, 'ttl': 600}))
    print('create CNAME www', api(f'create/{DOMAIN}', {'type': 'CNAME', 'name': 'www', 'content': DOMAIN + '.', 'ttl': 600}))
    print('--- now ---'); os.system(f'python3 {sys.argv[0]} list')
