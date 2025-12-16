import express from "express";
import twilio from "twilio";
import dotenv from "dotenv";
import path from "path";

dotenv.config();

const app = express();

// JSON parsing
app.use(express.json());

// Serve static files from "public"
app.use(express.static("public"));

// Twilio client
const client = twilio(process.env.TWILIO_SID, process.env.TWILIO_TOKEN);

// Route for contact form
app.post("/send-message", async (req, res) => {
  const { name, email, message } = req.body;

  // Basic validation
  if (!name || !email || !message) {
    return res.status(400).json({ error: "All fields are required" });
  }

  try {
    await client.messages.create({
      body: `📩 New Enquiry\n👤 Name: ${name}\n📧 Email: ${email}\n💬 Message: ${message}`,
      from: process.env.TWILIO_FROM,
      to: process.env.TWILIO_TO
    });

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Serve home.html on root
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "home.html"));
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
