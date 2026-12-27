"""One request through a proxy with Requests. PROXY=HOST:PORT:USERNAME:PASSWORD"""
import os
from urllib.parse import quote

import requests


def proxy_url(line: str) -> str:
    host, port, user, password = line.strip().split(":", 3)
    scheme = os.getenv("PROXY_SCHEME") or ("socks5" if port == "1080" else "http")
    # socks5h: the proxy resolves the hostname, not your computer
    scheme = "socks5h" if scheme == "socks5" else scheme
    return f"{scheme}://{quote(user, safe='')}:{quote(password, safe='')}@{host}:{port}"


proxy = proxy_url(os.environ["PROXY"])
response = requests.get("https://ipinfo.io/json", proxies={"http": proxy, "https": proxy}, timeout=30)
response.raise_for_status()
data = response.json()
print(data["ip"], data.get("city", ""), data.get("country", ""))
