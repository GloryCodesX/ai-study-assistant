// routes/chat.js
const router = require('express').Router();
const protect = require('../middleware/auth');
const conversation = require('../models/conversation');
const document = require('../models/document');
const { streamChat } = require('../services/ai.service');

router.use(protect);

// List my conversations
router.get('/', async (req, res) => {
  const list = await Conversation.find({ user: req.user._id })
    .select('title updatedAt document').sort({ updatedAt: -1 });
  res.json(list);
});

// Get one conversation with messages
router.get('/:id', async (req, res) => {
  const convo = await Conversation.findOne({ _id: req.params.id, user: req.user._id });
  if (!convo) return res.status(404).json({ message: 'Not found' });
  res.json(convo);
});

// Delete
router.delete('/:id', async (req, res) => {
  await Conversation.deleteOne({ _id: req.params.id, user: req.user._id });
  res.status(204).end();
});

// Send a message (streams the reply using Server-Sent Events)
router.post('/', async (req, res, next) => {
  try {
    const { conversationId, message, documentId } = req.body;
    if (!message?.trim()) return res.status(400).json({ message: 'Message required' });

    // Find or create the conversation
    let convo;
    if (conversationId) {
      convo = await Conversation.findOne({ _id: conversationId, user: req.user._id });
      if (!convo) return res.status(404).json({ message: 'Conversation not found' });
    } else {
      convo = new Conversation({
        user: req.user._id,
        title: message.slice(0, 50),
        document: documentId || undefined,
      });
    }

    convo.messages.push({ role: 'user', content: message });

    // System prompt (+ the document text if this chat is about a file)
    let system = 'You are a friendly, accurate study assistant.';
    if (convo.document) {
      const doc = await Document.findOne({ _id: convo.document, user: req.user._id });
      if (doc) {
        system += `\nAnswer using this document when relevant:\n<document>\n${doc.text}\n</document>`;
      }
    }

    // Only send the last ~20 messages to control cost; must start with a user message
    let history = convo.messages.slice(-20).map(m => ({ role: m.role, content: m.content }));
    while (history.length && history[0].role !== 'user') history.shift();

    // SSE headers
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders();

    let full = '';
    const stream = streamChat({ system, messages: history });
    req.on('close', () => stream.abort()); // user closed the tab → stop paying

    stream.on('text', (t) => {
      full += t;
      res.write(`data: ${JSON.stringify({ text: t })}\n\n`);
    });

    await stream.finalMessage();

    convo.messages.push({ role: 'assistant', content: full });
    await convo.save();

    res.write(`data: ${JSON.stringify({ done: true, conversationId: convo._id })}\n\n`);
    res.end();
  } catch (err) {
    if (res.headersSent) {
      res.write(`data: ${JSON.stringify({ error: 'Something went wrong' })}\n\n`);
      return res.end();
    }
    next(err);
  }
});

module.exports = router;