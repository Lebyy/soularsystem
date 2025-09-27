// whatsappWebhook.js
import express from "express";
import bodyParser from "body-parser"; // Note: express.json() is now preferred
import sqlite3 from "sqlite3";
import { open } from "sqlite";

const app = express();
const PORT = process.env.PORT || 5000;
const VERIFY_TOKEN = process.env.WHATSAPP_VERIFY_TOKEN || "your_verify_token_here";

// Middleware
app.use(express.json()); // Use modern express middleware for JSON parsing

async function initializeDatabase() {
  const db = await open({
    filename: "messages.db",
    driver: sqlite3.Database,
  });
  await db.exec(`
    CREATE TABLE IF NOT EXISTS whatsapp_messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      message_id TEXT,
      sender_id TEXT,
      timestamp TEXT,
      text TEXT,
      raw_json TEXT
    )
  `);
  console.log("Database initialized successfully.");
  return db;
}

// Verify webhook (Meta will call this when you set it up)
function handleWebhookVerification(req, res) {
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode === "subscribe" && token === VERIFY_TOKEN) {
    console.log("Webhook verified successfully!");
    return res.status(200).send(challenge);
  }
  console.warn("Webhook verification failed.");
  return res.sendStatus(403);
}

// Receive messages
function createMessageHandler(db) {
  return async (req, res) => {
    try {
      const body = req.body;
      if (body.object === "whatsapp_business_account" && body.entry) {
        for (const entry of body.entry) {
          for (const change of entry.changes || []) {
            const value = change.value || {};
            const messages = value.messages || [];
            for (const m of messages) {
              const msgId = m.id;
              const sender = m.from;
              const ts = m.timestamp;
              const text = m.text ? m.text.body : null;

              await db.run(
                `INSERT INTO whatsapp_messages (message_id, sender_id, timestamp, text, raw_json)
                 VALUES (?, ?, ?, ?, ?)`,
                [msgId, sender, ts, text, JSON.stringify(m)]
              );
            }
          }
        }
      }
      res.status(200).json({ status: "ok" });
    } catch (err) {
      console.error("Error handling webhook:", err);
      res.sendStatus(500);
    }
  };
}

async function startServer() {
  try {
    const db = await initializeDatabase();
    app.get("/webhook", handleWebhookVerification);
    app.post("/webhook", createMessageHandler(db));
    app.listen(PORT, () => console.log(`WhatsApp webhook running on port ${PORT}`));
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
}

startServer();