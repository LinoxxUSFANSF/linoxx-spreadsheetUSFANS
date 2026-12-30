export default async function handler(req, res) {
  const id = req.query.id;

  if (!id) {
    return res.status(400).json({ error: "Missing ID" });
  }

  try {
    const response = await fetch(
      `https://www.usfans.com/product/3/${id}?ref=LINOXX`,
      {
        headers: {
          "User-Agent": "Mozilla/5.0",
          "Accept": "text/html"
        }
      }
    );

    const html = await response.text();

    const scripts = html.match(/<script[^>]*src=["'][^"']+["'][^>]*>/gi) || [];

    const meta = [...html.matchAll(/<meta[^>]+>/gi)].map(m => m[0]);

    return res.status(200).json({
      status: response.status,
      pageLength: html.length,
      scripts: scripts.slice(0, 15),
      metadata: meta.slice(0, 30)
    });

  } catch (error) {
    return res.status(500).json({
      error: error.message
    });
  }
}
