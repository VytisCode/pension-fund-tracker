"""Bandomasis tools/fetch_ee_mof.py paleidimas per probe_pillar3.yml: rezultatai į probe_out/ee_mof (ne į data/)."""
import os
import runpy
import sys

os.environ["EE_MOF_OUT"] = "probe_out/ee_mof"   # tuščias aplankas – surenkama viskas
os.makedirs("probe_out", exist_ok=True)
sys.argv = ["fetch_ee_mof.py"]
runpy.run_path(os.path.join(os.path.dirname(__file__), "fetch_ee_mof.py"), run_name="__main__")
