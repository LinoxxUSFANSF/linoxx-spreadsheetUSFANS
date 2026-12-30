export default async function handler(req, res) {
  try {
    const response = await fetch(
      "https://www.usfans.com/assets/js/index-BGtjBLwI.js"
    );

    const js = await response.text();

    const keywords = ["product", "detail", "api"];

    const results = {};

    for (const word of keywords) {
      const positions = [...js.matchAll(new RegExp(word, "gi"))]
        .slice(0, 10)
        .map(match => js.slice(
          Math.max(0, match.index - 150),
          match.index + 250
        ));

      results[word] = positions;
    }

    return res.status(200).json({
      status: response.status,
      length: js.length,
      results
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}
