export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Only POST method allowed" });
  }

  try {
    const { imageUrl } = req.body;

    const response = await fetch("https://api.thehive.ai/api/v2/task/sync", {
      method: "POST",
      headers: {
        "Authorization": "Token rvVILugW4vRtZWg6Y+nkbQ==",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "deepfake-detection",
        image: imageUrl,
      }),
    });

    const data = await response.json();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
