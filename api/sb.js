import https from 'node:https';

export default function handler(req, res) {
  const path = req.url.replace(/^\/sb/, '');
  const host = 'yvifyllreysihmriyeuv' + '.supabase.co';
  const headers = {};
  for (const [k, v] of Object.entries(req.headers)) {
    if (['apikey', 'authorization', 'content-type', 'x-client-info'].includes(k.toLowerCase())) {
      headers[k] = v;
    }
  }
  headers.host = host;

  const body = ['GET', 'HEAD'].includes(req.method)
    ? null
    : (typeof req.body === 'string' ? req.body : JSON.stringify(req.body || {}));
  if (body) headers['content-length'] = Buffer.byteLength(body);

  const proxyReq = https.request({ hostname: host, port: 443, path, method: req.method, headers, family: 4 }, (proxyRes) => {
    let data = '';
    proxyRes.on('data', (chunk) => { data += chunk; });
    proxyRes.on('end', () => {
      res.setHeader('Content-Type', proxyRes.headers['content-type'] || 'application/json');
      res.status(proxyRes.statusCode).send(data);
    });
  });

  proxyReq.on('error', (err) => {
    res.status(500).json({ message: err.message });
  });

  if (body) proxyReq.write(body);
  proxyReq.end();
}
