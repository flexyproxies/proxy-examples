// Open a page in Chrome through an HTTP proxy.
// PROXY=HOST:PORT:USERNAME:PASSWORD
import puppeteer from 'puppeteer';

const [host, port, username, ...rest] = (process.env.PROXY ?? '').trim().split(':');
const password = rest.join(':');
if (!password) throw new Error('Set PROXY to HOST:PORT:USERNAME:PASSWORD');
if (port === '1080') throw new Error('Chrome cannot log in to SOCKS5 proxies. Use the HTTP port.');

const browser = await puppeteer.launch({ args: [`--proxy-server=http://${host}:${port}`] });
try {
  const page = await browser.newPage();
  await page.authenticate({ username, password }); // the login goes here, not into --proxy-server
  await page.goto('https://ipinfo.io/json', { timeout: 60_000 });
  console.log(await page.evaluate(() => document.body.innerText));
} finally {
  await browser.close();
}
