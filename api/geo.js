module.exports = (req, res) => {
  const countryHeader =
    req.headers['x-vercel-ip-country'] ||
    req.headers['cf-ipcountry'] ||
    'IN';
  const country = String(countryHeader).trim().toUpperCase() || 'IN';

  res.setHeader('Cache-Control', 'no-store, max-age=0');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.status(200).json({ country });
};
