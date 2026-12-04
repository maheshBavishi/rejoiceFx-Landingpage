import axios from "axios";

/**
 * Proxies contact form notifications to the configured Slack incoming webhook.
 */
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  const webhookUrl = process.env.SLACK_WEBHOOK_URL;
  if (!webhookUrl) {
    return res.status(500).json({ message: "Slack webhook URL is not configured" });
  }

  const { text } = req.body || {};
  if (!text || typeof text !== "string") {
    return res.status(400).json({ message: "Missing notification text" });
  }

  try {
    await axios.post(webhookUrl, { text });
    return res.status(200).json({ message: "Notification sent" });
  } catch (error) {
    console.error("Error sending Slack notification:", error.message);
    return res.status(502).json({ message: "Failed to send Slack notification" });
  }
}
