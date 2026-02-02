const express = require("express");
const fs = require("fs");
const path = require("path");
const multer = require("multer");
const Record = require("../models/Record");

const router = express.Router();

function parseDoc(field0) {
  if (!field0) return { docKey: null, docType: null };
  const [docKey, docType] = String(field0).split("!");
  return { docKey: docKey || null, docType: docType || null };
}

// uploads folder
const uploadsDir = path.join(__dirname, "..", "..", "uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadsDir),
  filename: (req, file, cb) => cb(null, file.originalname),
});

const upload = multer({ storage });

/**
 * POST /api/import/folder
 * (importuje sve fajlove iz /data foldera na serveru)
 */
router.post("/folder", async (req, res) => {
  const dataDir = path.join(__dirname, "..", "..", "data"); // proveri da li ti je folder "data" ili "DATA"

  if (!fs.existsSync(dataDir)) {
    return res
      .status(400)
      .json({ ok: false, error: `Missing folder: ${dataDir}` });
  }

  const files = fs.readdirSync(dataDir);
  let inserted = 0;
  let skipped = 0;

  for (const file of files) {
    const content = fs.readFileSync(path.join(dataDir, file), "utf8");
    const lines = content.split(/\r?\n/);

    for (let i = 0; i < lines.length; i++) {
      const raw = lines[i].trim();
      if (!raw) continue;

      const fields = raw.split("|");
      const { docKey, docType } = parseDoc(fields[0]);

      try {
        await Record.create({
          sourceFile: file,
          lineNo: i + 1,
          raw,
          fields,
          docKey,
          docType,
        });
        inserted++;
      } catch (e) {
        if (e.code === 11000) skipped++;
        else console.error(e);
      }
    }
  }

  res.json({ ok: true, files: files.length, inserted, skipped });
});

/**
 * POST /api/import/upload-file
 * (prima fajl sa fronta)
 */
router.post("/upload-file", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ ok: false, error: "No file uploaded" });
    }

    const fileName = req.file.originalname;
    const filePath = req.file.path;

    const content = fs.readFileSync(filePath, "utf8");
    const lines = content.split(/\r?\n/);

    let inserted = 0;
    let skipped = 0;

    for (let i = 0; i < lines.length; i++) {
      const raw = lines[i].trim();
      if (!raw) continue;

      const fields = raw.split("|");
      const { docKey, docType } = parseDoc(fields[0]);

      try {
        await Record.create({
          sourceFile: fileName,
          lineNo: i + 1,
          raw,
          fields,
          docKey,
          docType,
        });
        inserted++;
      } catch (err) {
        if (err.code === 11000) skipped++;
        else console.error(err);
      }
    }

    // opcionalno: obriši uploadovani fajl da se ne gomila
    // fs.unlinkSync(filePath);

    res.json({ ok: true, file: fileName, inserted, skipped });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, error: "Upload failed" });
  }
});

module.exports = router;
