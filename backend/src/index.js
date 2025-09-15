const express = require("express");
const jwt = require("jsonwebtoken");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(express.json());

const SECRET = process.env.JWT_SECRET || "secret";
const LOG_DIR = process.env.LOG_DIR || "/var/log/app";
const LOG_FILE = path.join(LOG_DIR, "app.log");

// ฟังก์ชัน logger → append log แบบ JSON
function log(level, message, extra = {}) {
  const logLine = JSON.stringify({
    "@timestamp": new Date().toISOString(),
    level,
    message,
    ...extra,
  }) + "\n";

  fs.appendFileSync(LOG_FILE, logLine);
}

// Middleware log ทุก request
app.use((req, res, next) => {
  log("info", "Incoming request", { method: req.method, url: req.url });
  next();
});

app.post("/api/login", (req, res) => {
  const { email, password } = req.body;
  if (email === "demo@demo.com" && password === "password") {
    const token = jwt.sign({ email }, SECRET, { expiresIn: "1h" });
    log("info", "User logged in", { email });
    return res.json({ token });
  }
  log("warn", "Invalid login attempt", { email });
  res.status(401).json({ error: "invalid_credentials" });
});

app.get("/api/dashboard", (req, res) => {
  const auth = req.headers.authorization;
  if (!auth) {
    log("error", "Missing token");
    return res.status(401).json({ error: "missing_token" });
  }
  try {
    const token = auth.replace("Bearer ", "");
    const decoded = jwt.verify(token, SECRET);
    log("info", "Dashboard access", { email: decoded.email });
    res.json({ message: "Welcome to dashboard", user: decoded.email });
  } catch (e) {
    log("error", "Invalid token");
    res.status(401).json({ error: "invalid_token" });
  }
});

app.listen(3000, () => {
  log("info", "API running on 3000");
  console.log("API running on 3000");
});
