export default function handler(req, res) {
  const country = req.headers['x-vercel-ip-country'] || 'TR';
  res.status(200).json({ country });
}
