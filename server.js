const express = require("express");
const path = require("path");
const fs = require("fs").promises;

const app = express();
const PORT = 3000;

// Serve static files (CSS, JS, images) from public
app.use(express.static(path.join(__dirname, "public")));

// Serve views (HTML files)
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "index.html"));
});

app.get("/about", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "about.html"));
});

app.get("/contact", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "contact.html"));
});

app.get("/blog", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "blog.html"));
});

// API route for blog posts
app.get("/api/posts", async (req, res) => {
  try {
    const filePath = path.join(__dirname, "data", "posts.json");
    const data = await fs.readFile(filePath, "utf-8");
    res.json(JSON.parse(data));
  } catch (err) {
    console.error("Error reading posts.json:", err.message);
    res.status(500).json({ error: "Failed to load posts" });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
