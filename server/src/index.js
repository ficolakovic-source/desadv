const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const importRoutes = require("./routes/import");
const recordsRoutes = require("./routes/records");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/import", importRoutes);
app.use("/api/records", recordsRoutes);

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/desadv";

app.get("/health", (req, res) => {
  res.json({ ok: true, service: "server", mongoUri: MONGO_URI });
});

async function start() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("✅ Connected to MongoDB");

    const port = process.env.PORT || 5000;
    app.listen(port, () => {
      console.log(`✅ API running on http://localhost:${port}`);
    });
  } catch (err) {
    console.error("❌ Mongo connection error:", err.message);
    process.exit(1);
  }
}

start();
