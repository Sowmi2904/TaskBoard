const express = require('express');
const auth = require('../middleware/auth');
const Message = require('../models/Message');
const router = express.Router();

// GET /api/messages
router.get('/', auth, async (req, res) => {
  try {
    const messages = await Message.find().sort({ timestamp: 1 }).limit(500);
    res.json(messages);
  } catch (err) { res.status(500).send('Server error'); }
});

// POST /api/messages
router.post('/', auth, async (req, res) => {
  try {
    const { message } = req.body;
    const msg = new Message({ userId: req.user.id, userName: req.body.userName, message });
    await msg.save();

    res.json(msg);
  } catch (err) { res.status(500).send('Server error'); }
});

module.exports = router;
