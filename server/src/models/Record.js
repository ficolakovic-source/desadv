const mongoose = require("mongoose");

const RecordSchema = new mongoose.Schema(
  {
    sourceFile: { type: String, required: true },
    lineNo: { type: Number, required: true },
    raw: { type: String, required: true },
    fields: { type: [String], required: true },
    docKey: { type: String },
    docType: { type: String },
    importedAt: { type: Date, default: Date.now },
  },
  { versionKey: false },
);

// sprečava dupli import iste linije iz istog fajla
RecordSchema.index({ sourceFile: 1, lineNo: 1 }, { unique: true });

module.exports = mongoose.model("Record", RecordSchema);
