import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

app.post("/chat", (req, res) => {
  const userMsg = req.body.message;

  // Mock AI (replace with OpenAI later)
  let reply = "Accessibility tip: WCAG requires contrast ratio of 4.5:1.";

  if (userMsg.toLowerCase().includes("wcag"))
    reply = "WCAG ensures web content is accessible for all disabilities.";

  res.json({ reply });
});

app.listen(3000, () =>
  console.log("AI server running on port 3000")
);
const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.static("public"));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public/index.html"));
});

app.get("/simulation", (req, res) => {
  res.sendFile(path.join(__dirname, "public/simulation.html"));
});

app.get("/impact", (req, res) => {
  res.sendFile(path.join(__dirname, "public/impact.html"));
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
