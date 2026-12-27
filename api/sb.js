export default async function handler(req, res) {
  const path = req.url.replace(/^\/sb/, '');
  const target = 'https://yvifyllreysihmriyeuv.supabase.co' + path;
  const headers = { ...req.headers };
  delete headers.host;
  const body = ['GET', 'HEAD'].includes(req.method) ? undefined : JSON.stringify(req.body);
  const r = await fetch(target, { method: req.method, headers, body });
  const text = await r.text();
  res.status(r.status).send(text);
}
