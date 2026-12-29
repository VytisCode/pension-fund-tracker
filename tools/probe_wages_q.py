#!/usr/bin/env python3
"""Patikra: ketvirčių vidutinis darbo užmokestis (VDA S3R0050_M3060322, visa šalis) – IRR skirtuko prielaidai. Tik spausdina."""
import re
from fetch_wages import BASE, get

for o in re.findall(r"<g:Obs>(.*?)</g:Obs>", get(BASE + "data/S3R0050_M3060322"), re.S):
    kv = dict(re.findall(r'<g:Value id="([^"]+)" value="([^"]*)"', o))
    v = re.search(r'ObsValue value="([^"]+)"', o)
    if v and kv.get("savivaldybesRegdb") == "00" and kv.get("Lytis") == "0" and kv.get("darboM3060321") == "bruto" and kv.get("MATVNT") == "eur" and kv["LAIKOTARPIS"] >= "2017":
        print("Q", kv["Ekon_sektoriusM3061118"], kv["LAIKOTARPIS"], v.group(1), kv.get("OBS_STATUS", ""), flush=True)
