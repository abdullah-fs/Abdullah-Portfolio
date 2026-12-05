const express = require("express");
const rateLimit = require("express-rate-limit");
const Message = require("../models/Message");

const router = express.Router();

// ek banda 15 minute me sirf 5 message bhej sakay (spam se bachao)
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: { error: "Too many messages. Please try again later." },
});

// POST /api/contact -> message save karo
router.post("/", limiter, async (req, res) => {
  try {
    const { name, email, subject, message, website } = req.body;

    // honeypot: bots hidden field bhar dete hain, unhe chup chap ignore karo
    if (website) return res.status(201).json({ ok: true });

    if (!name?.trim() || !message?.trim()) {
      return res.status(400).json({ error: "Name and message are required." });
    }

    await Message.create({ name, email, subject, message });
    res.status(201).json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong." });
  }
});

// GET /api/contact -> apne messages dekho (sirf admin key se)
router.get("/", async (req, res) => {
  if (req.headers["x-admin-key"] !== process.env.ADMIN_KEY) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  const messages = await Message.find().sort({ createdAt: -1 });
  res.json(messages);
});

module.exports = router;