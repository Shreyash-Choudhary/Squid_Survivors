// filepath: server/models/OCRResult.js
const mongoose = require("mongoose");

const OCRResultSchema = new mongoose.Schema({
    text: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("OCRResult", OCRResultSchema);