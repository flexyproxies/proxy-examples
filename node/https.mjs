// One request through an HTTP proxy, no packages needed. Node.js 24.5 or newer.
// PROXY=HOST:PORT:USERNAME:PASSWORD
import https from 'node:https';

const [host, port, user, ...rest] = (process.env.PROXY ?? '').trim().split(':');
const password = rest.join(':');
if (!password) throw new Error('Set PROXY to HOST:PORT:USERNAME:PASSWORD');
if (port === '1080' || process.env.PROXY_SCHEME === 'socks5') {
  throw new Error('This example needs the HTTP port of your proxy.');
}

const proxy = `http://${encodeURIComponent(user)}:${encodeURIComponent(password)}@${host}:${port}`;
const agent = new https.Agent({ proxyEnv: { HTTPS_PROXY: proxy } });

https
  .get('https://ipinfo.io/json', { agent, timeout: 30_000 }, (res) => {
    let body = '';
    res.setEncoding('utf8');
    res.on('data', (chunk) => (body += chunk));
    res.on('end', () => {
      if (res.statusCode !== 200) {
        console.error(`HTTP ${res.statusCode}`);
        process.exitCode = 1;
        return;
      }
      const { ip, city, country } = JSON.parse(body);
      console.log(ip, city, country);
    });
  })
  .on('timeout', function () {
    this.destroy(new Error('Timeout'));
  })
  .on('error', (error) => {
    // Node.js puts the full proxy URL into some messages, so hide the login
    console.error(error.message.replaceAll(proxy, `${host}:${port}`));
    process.exitCode = 1;
  });
