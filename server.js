const express = require("express");
const cors = require("cors");
const { loadKeys, saveKeys } = require("./db");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// GET /redeem?key=AAA111&userId=123456
app.get("/redeem", (req, res) => {
  const key = (req.query.key || "").trim();
  const userId = (req.query.userId || "").trim();

  if (!key || !userId) {
    return res.status(400).json({
      valid: false,
      message: "Missing key or userId"
    });
  }

  const keys = loadKeys();
  const entry = keys.find(k => k.key === key);

  if (!entry) {
    return res.json({
      valid: false,
      message: "Key does not exist"
    });
  }

  if (entry.used === undefined) entry.used = false;
  if (entry.ownerUserId === undefined) entry.ownerUserId = null;

  // first redemption → bind key to this user
  if (!entry.used && !entry.ownerUserId) {
    entry.used = true;
    entry.ownerUserId = userId;
    saveKeys(keys);
    return res.json({
      valid: true,
      message: "Key redeemed successfully (first use)"
    });
  }

  // same user using their own key again
  if (String(entry.ownerUserId) === String(userId)) {
    return res.json({
      valid: true,
      message: "Key already redeemed by you"
    });
  }

  // some other user trying to use it
  return res.json({
    valid: false,
    message: "Key already redeemed by another user"
  });
});

app.listen(PORT, () => {
  console.log("Key API listening on port " + PORT);
});
