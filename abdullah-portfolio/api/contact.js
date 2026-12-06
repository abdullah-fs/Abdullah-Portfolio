import mongoose from "mongoose";

// ---------- MODEL ----------
const messageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    email: { type: String, trim: true, lowercase: true, maxlength: 120 },
    subject: { type: String, trim: true, maxlength: 150 },
    message: { type: String, required: true, trim: true, maxlength: 2000 },
    read: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const Message =
  mongoose.models.Message || mongoose.model("Message", messageSchema);

// ---------- DB CONNECTION (dobara dobara connect na ho) ----------
let cached = global._mongoose;
if (!cached) cached = global._mongoose = { conn: null, promise: null };

async function connectDB() {
  if (cached.conn) return cached.conn;
  if (!cached.promise) {
    cached.promise = mongoose.connect(process.env.MONGO_URI, {
      bufferCommands: false,
    });
  }
  cached.conn = await cached.promise;
  return cached.conn;
}

// ---------- HANDLER ----------
export default async function handler(req, res) {
  try {
    await connectDB();

    // GET: apne messages dekho (sirf admin key se)
    if (req.method === "GET") {
      if (req.headers["x-admin-key"] !== process.env.ADMIN_KEY) {
        return res.status(401).json({ error: "Unauthorized" });
      }
      const messages = await Message.find().sort({ createdAt: -1 });
      return res.status(200).json(messages);
    }

    // POST: naya message save karo
    if (req.method === "POST") {
      const { name, email, subject, message, website } = req.body || {};

      // honeypot: bots ko chup chap ignore karo
      if (website) return res.status(201).json({ ok: true });

      if (!name?.trim() || !message?.trim()) {
        return res
          .status(400)
          .json({ error: "Name and message are required." });
      }

      await Message.create({ name, email, subject, message });
      return res.status(201).json({ ok: true });
    }

    return res.status(405).json({ error: "Method not allowed" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Something went wrong." });
  }
}