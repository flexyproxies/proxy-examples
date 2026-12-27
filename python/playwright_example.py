"""Open a page in Chromium through an HTTP proxy. PROXY=HOST:PORT:USERNAME:PASSWORD"""
import os

from playwright.sync_api import sync_playwright

host, port, user, password = os.environ["PROXY"].strip().split(":", 3)
if port == "1080" or os.getenv("PROXY_SCHEME") == "socks5":
    raise SystemExit("Chromium cannot log in to SOCKS5 proxies. Use the HTTP port.")

with sync_playwright() as p:
    browser = p.chromium.launch(
        proxy={"server": f"http://{host}:{port}", "username": user, "password": password}
    )
    try:
        page = browser.new_page()
        page.goto("https://ipinfo.io/json", timeout=60_000)
        print(page.inner_text("body"))
    finally:
        browser.close()
