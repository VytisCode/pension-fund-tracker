"""Kelias į e.seb.lt (savininkas 2026-12-29). Nuo 2026-12-29 SEB tinklas GitHub serveriams neatsako (jungtis
nutrūksta, nors naršyklėje puslapis veikia), todėl nepavykus prisijungti tiesiogiai naudojamas jau apmokėtas
Luminor tarpinis serveris (Secrets LUMINOR_PROXY_*). Tiesioginis kelias visada bandomas pirmas – kai SEB vėl
atsakys, proxy nebenaudojamas savaime. Proxy adreso niekur nespausdinti (žurnalai vieši)."""
import os
import socket
import sys
from functools import lru_cache
from pathlib import Path

HOST = "e.seb.lt"


def direct_ok(tries: int = 2, timeout: float = 8) -> bool:
    for _ in range(tries):
        try:
            socket.create_connection((HOST, 443), timeout=timeout).close()
            return True
        except OSError:
            pass
    return False


@lru_cache(maxsize=1)
def proxy():
    """Playwright `proxy` nustatymas arba None (jungiamasi tiesiogiai)."""
    if not os.getenv("LUMINOR_PROXY_SERVER", "").strip() or direct_ok():
        return None
    sys.path.insert(0, str(Path(__file__).resolve().parent / "sources"))
    from luminor_pensions import LuminorPensionsScraper
    s = LuminorPensionsScraper()
    server = s.resolve_playwright_proxy_server()
    if not server:
        return None
    print("e.seb.lt tiesiogiai neatsako – jungiamasi per tarpinį serverį.", flush=True)
    out = {"server": server}
    if s.resolve_proxy_username():
        out.update(username=s.resolve_proxy_username(), password=s.resolve_proxy_password())
    return out


def save_traffic(page) -> None:
    """Per proxy nesiunčiami paveikslėliai ir šriftai (taupomas apmokėtas srautas)."""
    page.route("**/*", lambda r: r.abort() if r.request.resource_type in ("image", "font", "media") else r.continue_())
