# Proxy examples

Small, complete examples that send a request through an HTTP or SOCKS5 proxy and print the exit IP. Made for [Flexyproxies](https://flexyproxies.com/?utm_source=github&utm_medium=proxy-examples), but they work with any provider that uses `host:port:username:password`.

| Tool | File | Install |
|---|---|---|
| cURL | [curl/request.sh](curl/request.sh) | nothing |
| Python Requests | [python/requests_example.py](python/requests_example.py) | `pip install "requests[socks]"` |
| Python HTTPX, many requests at once | [python/httpx_async.py](python/httpx_async.py) | `pip install "httpx[socks]"` |
| Python Playwright | [python/playwright_example.py](python/playwright_example.py) | `pip install playwright && playwright install chromium` |
| Node.js, no packages | [node/https.mjs](node/https.mjs) | Node.js 24.5 or newer |
| Node.js Playwright | [node/playwright.mjs](node/playwright.mjs) | `npm install playwright && npx playwright install chromium` |
| Node.js Puppeteer | [node/puppeteer.mjs](node/puppeteer.mjs) | `npm install puppeteer` |

## Quick start

1. Create a proxy line in your [dashboard](https://flexyproxies.com/login). It looks like this:

   ```text
   HOST:PORT:USERNAME:PASSWORD
   ```

2. Put the whole line into the `PROXY` environment variable.

   ```bash
   # Linux, macOS, Git Bash
   export PROXY='HOST:PORT:USERNAME:PASSWORD'
   ```

   ```powershell
   # Windows PowerShell
   $env:PROXY = 'HOST:PORT:USERNAME:PASSWORD'
   ```

3. Run an example.

   ```bash
   python python/requests_example.py
   ```

   ```text
   203.0.113.7 Frankfurt am Main DE
   ```

Never commit real proxy lines. Keep them in environment variables or a secret store.

## Protocol and port

The examples read the protocol from the port. On Flexyproxies residential and mobile proxies:

| Port | Protocol |
|---|---|
| 7777 | HTTP |
| 1080 | SOCKS5 |

Your provider uses other ports? Set `PROXY_SCHEME` to `http` or `socks5`.

**Browsers:** Chromium does not support SOCKS5 with username and password. Use the HTTP port for the Playwright and Puppeteer examples.

## Rotating or sticky

You choose this when you create the proxy line, not in code.

- **Rotating:** new connections can get a new IP. Good for many independent pages.
- **Sticky:** the line keeps the same IP for the time you set. Good for logins and carts.

Keep in mind that HTTP clients reuse open connections. If you want a new IP for each request, open a new connection each time, as [httpx_async.py](python/httpx_async.py) does.

## Troubleshooting

| What you see | What to check |
|---|---|
| `407 Proxy Authentication Required` | Username or password is wrong, or a part of the line is missing |
| Timeout | Try a second line and another target website first |
| Works in cURL, fails in the browser | You are using SOCKS5 with a password, switch to the HTTP port |
| The country looks wrong | IP databases disagree at times, compare with a second one |

To test a whole list, use our [proxy-checker](https://github.com/FlexyProxies/proxy-checker) or the [online version](https://flexyproxies.com/tools/proxy-checker?utm_source=github&utm_medium=proxy-examples).

## Help

[How to set up a proxy](https://flexyproxies.com/guides/how-to-set-up-a-proxy) · [SOCKS5 vs HTTP](https://flexyproxies.com/guides/socks5-vs-http-proxy) · [Telegram support](https://t.me/flexyproxiessupport)

Follow the law and the terms of the websites you visit.

## License

[MIT](LICENSE)
