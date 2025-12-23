const fs = require("fs");
const path = require("path");

const DB_PATH = path.join(__dirname, "keys.json");

function loadKeys() {
  if (!fs.existsSync(DB_PATH)) return [];
  const raw = fs.readFileSync(DB_PATH, "utf8");
  if (!raw.trim()) return [];
  return JSON.parse(raw); // array
}

function saveKeys(keys) {
  fs.writeFileSync(DB_PATH, JSON.stringify(keys, null, 2), "utf8");
}

module.exports = { loadKeys, saveKeys };
