const express = require("express");

const app = express();

app.get("/health", (_req, res) => {
  res.status(200).json({
    status: "ok",
    service: "node-api",
    timestamp: new Date().toISOString(),
  });
});

module.exports = app;