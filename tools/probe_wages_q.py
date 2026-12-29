#!/usr/bin/env python3
"""Ketvirčių vidutinis bruto darbo užmokestis (VDA) – LB IRR skaičiavimo prielaidai (IRR skirtukas). Tik spausdina."""
import re
from concurrent.futures import ThreadPoolExecutor
from fetch_wages import BASE, get

flows = []
for p in re.split(r"<(?:\w+:)?Dataflow\b", get(BASE + "dataflow/"))[1:]:
    m = re.search(r'\bid="([^"]+)"', p)
    n = re.findall(r'<(?:\w+:)?Name xml:lang="lt">([^<]+)<', p) or [""]
    if m and re.search(r"darbo užmokest", n[0], re.I):
        flows.append((m.group(1), n[0]))
        print("F", m.group(1), n[0], flush=True)


def one(f):
    try:
        t = get(BASE + "data/" + f[0])
    except Exception as e:
        return f, None, str(e)
    obs = []
    for o in re.findall(r"<g:Obs>(.*?)</g:Obs>", t, re.S):
        kv = dict(re.findall(r'<g:Value id="([^"]+)" value="([^"]*)"', o))
        v = re.search(r'ObsValue value="([^"]+)"', o)
        if v and re.fullmatch(r"20\d\dK[1-4]", kv.get("LAIKOTARPIS", "")):
            obs.append((kv, v.group(1)))
    return f, obs, ""


with ThreadPoolExecutor(4) as ex:
    for f, obs, err in ex.map(one, flows):
        print("==", f, len(obs or []), err, flush=True)
        if obs:
            tot = [x for x in obs if all(v in ("TOTAL", "0", "00", "eur", "bruto") or k == "LAIKOTARPIS" or re.search("TOTAL|bruto|eur", v) for k, v in x[0].items())]
            print("  pvz.", obs[0], obs[-1])
            for kv, v in sorted(tot, key=lambda x: x[0]["LAIKOTARPIS"])[-60:]:
                print("  Q", kv, v)
