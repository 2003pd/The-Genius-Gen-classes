import express from "express";
import bodyParser from "body-parser";
import twilio from "twilio";
import dotenv from "dotenv";
import session from "express-session";
import path from "path";

dotenv.config();

const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// 🔐 SESSION (IMPORTANT)
app.use(
  session({
    secret: "adminSecret123",
    resave: false,
    saveUninitialized: false,
  })
);

// 🔥 Static files
app.use(express.static("public"));

// Twilio client
const client = twilio(
  process.env.TWILIO_SID,
  process.env.TWILIO_TOKEN
);

/* ======================
   CONTACT FORM (TWILIO)
====================== */
app.post("/send-message", async (req, res) => {
  const { name, email, message } = req.body;

  try {
    await client.messages.create({
      body: `📩 New Enquiry\n👤 Name: ${name}\n📧 Email: ${email}\n💬 Message: ${message}`,
      from: process.env.TWILIO_FROM,
      to: process.env.TWILIO_TO,
    });

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ======================
   ADMIN LOGIN
====================== */
app.post("/admin-login", (req, res) => {
  const { email, password } = req.body;

  if (
    email === process.env.ADMIN_EMAIL &&
    password === process.env.ADMIN_PASSWORD
  ) {
    req.session.admin = true;
    res.redirect("/admin");
  } else {
    res.send("Invalid Admin Credentials");
  }
});

/* ======================
   ADMIN ROUTE (PROTECTED)
====================== */
app.get("/admin", (req, res) => {
  if (req.session.admin) {
    res.sendFile(path.join(process.cwd(), "public/admin.html"));
  } else {
    res.redirect("/admin-login.html");

  }
});

/* ======================
   SERVER START (LAST)
====================== */
app.listen(3000, () => {
  console.log("🚀 Server running on port 3000");
});
