export default async function handler(req, res) {
  const path = req.url.replace(/^\/sb/, '');
  const host = 'yvifyllreysihmriyeuv' + '.supabase.co';
  const headers = { ...req.headers, host };
  delete headers['content-length'];
  const body = ['GET', 'HEAD'].includes(req.method) ? undefined : JSON.stringify(req.body);
  const r = await fetch('https://' + host + path, { method: req.method, headers, body });
  const text = await r.text();
  res.status(r.status).send(text);
}
