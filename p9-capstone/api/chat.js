// Serverless function template for Vercel.
// Configure AI_API_URL and AI_API_KEY in the hosting dashboard.
// Your instructor must provide the correct provider endpoint, model and request format.
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const message = req.body?.message;
  if (typeof message !== "string" || !message.trim() || message.length > 500) {
    return res.status(400).json({ error: "Enter a message up to 500 characters." });
  }

  const apiKey = process.env.AI_API_KEY;
  const apiUrl = process.env.AI_API_URL;
  if (!apiKey || !apiUrl) return res.status(500).json({ error: "AI service is not configured." });

  try {
    // Adapt headers/body to the API provider and model specified by your instructor.
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Authorization": `Bearer ${apiKey}` },
      body: JSON.stringify({
        message: message.trim(),
        system: "You are a helpful study assistant. Answer clearly in at most three sentences."
      })
    });
    if (!response.ok) return res.status(502).json({ error: "AI service request failed." });
    const data = await response.json();
    return res.status(200).json({ reply: data.reply || data.output_text || "No reply returned." });
  } catch {
    return res.status(500).json({ error: "Unable to contact the AI service." });
  }
}
