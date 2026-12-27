"""Several requests at once, each on its own connection. PROXY=HOST:PORT:USERNAME:PASSWORD"""
import asyncio
import os
from urllib.parse import quote

import httpx

REQUESTS = 5
AT_ONCE = 3


def proxy_url(line: str) -> str:
    host, port, user, password = line.strip().split(":", 3)
    scheme = os.getenv("PROXY_SCHEME") or ("socks5" if port == "1080" else "http")
    return f"{scheme}://{quote(user, safe='')}:{quote(password, safe='')}@{host}:{port}"


async def exit_ip(proxy: str, limit: asyncio.Semaphore) -> str:
    async with limit:
        try:
            # A new client means a new connection, so a rotating proxy can give a new IP.
            async with httpx.AsyncClient(proxy=proxy, timeout=30) as client:
                response = await client.get("https://ipinfo.io/json")
                response.raise_for_status()
                return response.json()["ip"]
        except httpx.HTTPError as error:
            return f"failed: {type(error).__name__}"


async def main() -> None:
    proxy = proxy_url(os.environ["PROXY"])
    limit = asyncio.Semaphore(AT_ONCE)
    for result in await asyncio.gather(*(exit_ip(proxy, limit) for _ in range(REQUESTS))):
        print(result)


asyncio.run(main())
