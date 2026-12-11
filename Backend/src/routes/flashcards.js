// routes/flashcards.js
const router = require('express').Router();
const protect = require('../middleware/auth');
const document = require('../models/document');
const flashcardSet = require('../models/flashcardSet');
const { generateFlashcards } = require('../services/ai.service');

router.use(protect);

// Generate from a document
router.post('/generate/:documentId', async (req, res, next) => {
  try {
    const doc = await Document.findOne({ _id: req.params.documentId, user: req.user._id });
    if (!doc) return res.status(404).json({ message: 'Document not found' });

    const count = Math.min(Number(req.body.count) || 15, 40);
    // Very long files: use the first ~100k chars (or the summary) to stay within limits
    const source = doc.text.length > 100000 ? doc.text.slice(0, 100000) : doc.text;

    const { title, cards } = await generateFlashcards(source, count);
    const set = await flashcardSet.create({
      user: req.user._id, document: doc._id, title, cards,
    });
    res.status(201).json(set);
  } catch (err) { next(err); }
});

router.get('/', async (req, res) => {
  res.json(await flashcardSet.find({ user: req.user._id }).select('title createdAt document').sort({ createdAt: -1 }));
});

router.get('/:id', async (req, res) => {
  const set = await flashcardSet.findOne({ _id: req.params.id, user: req.user._id });
  if (!set) return res.status(404).json({ message: 'Not found' });
  res.json(set);
});

router.delete('/:id', async (req, res) => {
  await flashcardSet.deleteOne({ _id: req.params.id, user: req.user._id });
  res.status(204).end();
});

module.exports = router;