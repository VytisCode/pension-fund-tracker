#!/usr/bin/env python3
"""Patikra (2026-12-01): ar VDA SDMX (osp-rs.stat.gov.lt) turi minimalios mėnesinės algos (MMA) rinkinį su neto verte.
Rezultatas – probe_out/mma.txt (probe_pillar3.yml įrašo į šaką probe-results). Nieko neįrašo į data/."""
import re, sys, urllib.request, pathlib
UA = {"User-Agent": "Mozilla/5.0 (pension fund tracker)"}
BASE = "https://osp-rs.stat.gov.lt/rest_xml/"
out = pathlib.Path("probe_out"); out.mkdir(exist_ok=True)
lines = []
def log(s): print(s); lines.append(s)
def get(u):
    with urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=180) as r: return r.read().decode("utf-8", "replace")
try:
    df = get(BASE + "dataflow/")
    log(f"dataflow bytes: {len(df)}")
    flows = re.findall(r'<str:Dataflow[^>]*id="([^"]+)"[^>]*>(.*?)</str:Dataflow>', df, re.S)
    log(f"dataflows: {len(flows)}")
    hits = []
    for fid, body in flows:
        names = " | ".join(re.findall(r'<com:Name[^>]*>([^<]*)</com:Name>', body))
        if re.search(r"minimal|MMA|minimum (monthly )?wage", names, re.I):
            hits.append(fid); log(f"HIT {fid}: {names}")
    hits = sys.argv[1:] or hits   # argumentai – konkretūs rinkiniai (pvz. S3R300_M3060102_2)
    for fid in hits[:8]:
        try:
            d = get(BASE + "data/" + fid)
            obs = re.findall(r"<g:Obs>(.*?)</g:Obs>", d, re.S)
            log(f"--- {fid}: {len(obs)} obs")
            dims = {}
            for o in obs:
                for k, v in re.findall(r'<g:Value id="([^"]+)" value="([^"]*)"', o): dims.setdefault(k, set()).add(v)
            for k, v in dims.items(): log(f"   dim {k}: {sorted(v)[-12:]}")
            for o in obs[-30:]:
                kv = re.findall(r'<g:Value id="([^"]+)" value="([^"]*)"', o); v = re.search(r'ObsValue value="([^"]+)"', o)
                log(f"   {kv} = {v.group(1) if v else None}")
        except Exception as e: log(f"--- {fid}: ERROR {e}")
except Exception as e:
    log(f"ERROR {e}")
(out / "mma.txt").write_text("\n".join(lines), encoding="utf-8")
