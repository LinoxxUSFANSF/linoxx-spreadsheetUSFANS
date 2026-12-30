export default async function handler(req, res) {
  try {
    const url = "https://www.usfans.com/assets/js/product-0iBMTULL.js";

    const response = await fetch(url);
    const js = await response.text();

    const matches = [...js.matchAll(/https?:[^"'` ]+|\/api\/[^"'` ]+/g)]
      .map(m => m[0])
      .slice(0, 40);

    return res.status(200).json({
      status: response.status,
      length: js.length,
      matches,
      preview: js.slice(0, 1500)
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}
