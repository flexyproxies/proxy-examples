// Open a page in Chromium through an HTTP proxy.
// PROXY=HOST:PORT:USERNAME:PASSWORD
import { chromium } from 'playwright';

const [host, port, username, ...rest] = (process.env.PROXY ?? '').trim().split(':');
const password = rest.join(':');
if (!password) throw new Error('Set PROXY to HOST:PORT:USERNAME:PASSWORD');
if (port === '1080') throw new Error('Chromium cannot log in to SOCKS5 proxies. Use the HTTP port.');

const browser = await chromium.launch({
  proxy: { server: `http://${host}:${port}`, username, password },
});
try {
  const page = await browser.newPage();
  await page.goto('https://ipinfo.io/json', { timeout: 60_000 });
  console.log(await page.innerText('body'));
} finally {
  await browser.close();
}
