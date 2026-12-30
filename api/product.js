export default async function handler(req, res) {
  try {
    const response = await fetch(
      "https://www.usfans.com/assets/js/product-0iBMTULL.js"
    );

    const js = await response.text();

    const terms = [
      "productDetail",
      "product/detail",
      "goodsDetail",
      "getProduct",
      "productId",
      "goodsId",
      "request("
    ];

    const results = {};

    for (const term of terms) {
      const index = js.indexOf(term);

      results[term] = index === -1
        ? "Not found"
        : js.slice(Math.max(0, index - 400), index + 900);
    }

    return res.status(200).json(results);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}
