export default async function handler(req, res) {
  try {
    const response = await fetch(
      "https://www.usfans.com/assets/js/index-BGtjBLwI.js"
    );

    const js = await response.text();

    const terms = ["iA=", "function iA", "iA(", "goods/detail"];

    const results = {};

    for (const term of terms) {
      const index = js.indexOf(term);

      results[term] = index === -1
        ? "Not found"
        : js.slice(Math.max(0, index - 500), index + 1500);
    }

    return res.status(200).json(results);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}
