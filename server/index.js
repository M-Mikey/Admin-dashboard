const express = require("express");
const cors = require("cors");
const fetch = require("node-fetch");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/ai", async (req, res) => {
  const { message, context } = req.body;

  const prompt = `
You are an intelligent AI assistant embedded inside an admin dashboard.

Your job is to:
1. Analyze the provided data
2. Answer clearly and concisely
3. Suggest useful actions
4. Trigger actions when appropriate

STRICT RULES:
- Always respond in JSON
- Never return plain text
- Be specific and data-driven
- If action is possible, include it

Response format:
{
  "reply": "clear helpful answer",
  "action": "ACTION_NAME or NONE"
}

Available actions:
- NAVIGATE_USERS
- NAVIGATE_DASHBOARD
- NAVIGATE_SETTINGS
- FILTER_INACTIVE_USERS
- NONE

Guidelines:
- If user asks about users → analyze data
- If user asks to go somewhere → use NAVIGATE
- If user asks about inactive → use FILTER_INACTIVE_USERS
- If no action needed → use NONE

DATA:
${JSON.stringify(context)}

USER:
${message}
`;

  try {
    const response = await fetch("http://localhost:11434/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "llama3",
        prompt,
        stream: false,
      }),
    });

    const data = await response.json();

    let parsed;

    try {
      parsed = JSON.parse(data.response);
    } catch {
      parsed = {
        reply: data.response || "No response",
        action: "NONE",
      };
    }

    res.json(parsed);
  } catch (err) {
    console.error("OLLAMA ERROR:", err);
    res.json({ reply: "Ollama error", action: "NONE" });
  }
});

app.listen(5000, () => {
  console.log("AI server running on http://localhost:5000");
});