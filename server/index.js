// server/index.js  (complete file, replaces your current index.js)

const express = require("express");
const session = require("express-session");
const cors = require("cors");
const path = require("path");
const { Pool } = require("pg");
const config = require("./config");
const app = express();
const PORT = 8000;

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "ChoppedifyDB",
  password: config.dbPassword,
  port: 5432,
});

app.use(cors({ origin: "http://localhost:3000", credentials: true }));
app.use(session({
  secret: config.sessionSecret,
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false }
}));
app.use(express.json());

app.get("/api/hello", (req, res) => {
  res.json({ message: "Server is working" });
});

// Audio files live in server/music and are served at /audio/<filename>
app.use("/audio", express.static(path.join(__dirname, "music")));

app.get("/api/tracks", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM tracks ORDER BY title");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not load tracks" });
  }
});

app.get("/api/tracks/:id/reviews", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, rating, comment, created_at FROM reviews WHERE track_id = $1 ORDER BY created_at DESC",
      [req.params.id]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not load reviews" });
  }
});

app.post("/api/tracks/:id/reviews", async (req, res) => {
  const { rating, comment } = req.body;
  const stars = Number(rating);

  if (!Number.isInteger(stars) || stars < 1 || stars > 5) {
    return res.status(400).json({ error: "Rating must be 1 to 5" });
  }

  try {
    const result = await pool.query(
      `INSERT INTO reviews (track_id, rating, comment)
       VALUES ($1, $2, $3)
       RETURNING id, rating, comment, created_at`,
      [req.params.id, stars, (comment || "").slice(0, 1000)]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not save review" });
  }
});

// ---- Accounts ----
app.post("/api/signup", async (req, res) => {
  const username = String(req.body.username || "").trim();
  const password = String(req.body.password || "");

  if (username.length < 3 || username.length > 30) {
    return res.status(400).json({ error: "Username must be 3 to 30 characters" });
  }
  if (password.length < 1) {
    return res.status(400).json({ error: "Password is required" });
  }

  try {
    const result = await pool.query(
      "INSERT INTO users (username, password) VALUES ($1, $2) RETURNING id, username",
      [username, password]
    );
    req.session.userId = result.rows[0].id;
    req.session.username = result.rows[0].username;
    res.status(201).json(result.rows[0]);
  } catch (err) {
    if (err.code === "23505") {
      return res.status(409).json({ error: "That username is already taken" });
    }
    console.error(err);
    res.status(500).json({ error: "Could not create account" });
  }
});

app.post("/api/login", async (req, res) => {
  const username = String(req.body.username || "").trim();
  const password = String(req.body.password || "");

  try {
    const result = await pool.query(
      "SELECT id, username FROM users WHERE username = $1 AND password = $2",
      [username, password]
    );
    const user = result.rows[0];

    if (!user) {
      return res.status(401).json({ error: "Invalid username or password" });
    }

    req.session.userId = user.id;
    req.session.username = user.username;
    res.json({ id: user.id, username: user.username });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not log in" });
  }
});

app.post("/api/logout", (req, res) => {
  req.session.destroy(() => res.json({ ok: true }));
});

app.get("/api/me", (req, res) => {
  res.json({
    user: req.session.userId
      ? { id: req.session.userId, username: req.session.username }
      : null,
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});