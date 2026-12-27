export default async function handler(req, res) {
  try {
    const path = req.url.replace(/^\/sb/, '');
    const host = 'yvifyllreysihmriyeuv' + '.supabase.co';
    const headers = {};
    for (const [k, v] of Object.entries(req.headers)) {
      if (['apikey', 'authorization', 'content-type', 'x-client-info'].includes(k.toLowerCase())) {
        headers[k] = v;
      }
    }
    const body = ['GET', 'HEAD'].includes(req.method)
      ? undefined
      : (typeof req.body === 'string' ? req.body : JSON.stringify(req.body || {}));
    const r = await fetch('https://' + host + path, { method: req.method, headers, body });
    const text = await r.text();
    res.setHeader('Content-Type', r.headers.get('content-type') || 'application/json');
    res.status(r.status).send(text);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}
