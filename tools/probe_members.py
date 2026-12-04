#!/usr/bin/env python3
"""Patikra (2026-12-04): ar veikia Solactive indeksų sudėties rinkimas (fetch_market.py --members) visiems 6 indeksams.
Sudėtį įrašo į probe_out/index_members/ (šaka probe-results); data/ nekeičia."""
import pathlib, shutil, subprocess, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
out = pathlib.Path("probe_out"); out.mkdir(exist_ok=True)
r = subprocess.run([sys.executable, str(ROOT / "tools" / "fetch_market.py"), "--members"], capture_output=True, text=True, timeout=1200)
(out / "probe_members.txt").write_text(r.stdout[-20000:] + "\n--- stderr ---\n" + r.stderr[-5000:], encoding="utf-8")
src = ROOT / "data" / "index_members"
if src.exists():
    shutil.copytree(src, out / "index_members", dirs_exist_ok=True)
print(r.stdout[-3000:], r.stderr[-2000:])
