export default async function handler(req, res) {
  const id = req.query.id;

  if (!id) {
    return res.status(400).json({ error: "Missing product ID" });
  }

  try {
    const response = await fetch(
      `https://www.usfans.com/product/3/${id}?ref=LINOXX`
    );

    const html = await response.text();

    const getMeta = (name) => {
      const match = html.match(
        new RegExp(`<meta[^>]+(?:property|name)=["']${name}["'][^>]+content=["']([^"']+)["']`, "i")
      );
      return match ? match[1] : "";
    };

    return res.status(200).json({
      title: getMeta("og:title"),
      image: getMeta("og:image"),
      price: getMeta("product:price:amount")
    });
  } catch (error) {
    return res.status(500).json({ error: "Product fetch failed" });
  }
}
