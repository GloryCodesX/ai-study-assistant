// routes/documents.js
const router = require('express').Router();
const fs = require('fs/promises');
const protect = require('../middleware/auth');
const upload = require('../middleware/upload');
const document = require('../models/document');
const { extractText } = require('../services/extract.service');

router.use(protect);

router.post('/', upload.single('file'), async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

    const text = (await extractText(req.file)).trim();
    if (text.length < 50) {
      await fs.unlink(req.file.path);
      return res.status(422).json({
        message: 'Could not read text from this file (it may be a scanned image).',
      });
    }

    const doc = await document.create({
      user: req.user._id,
      originalName: req.file.originalname,
      mimeType: req.file.mimetype,
      size: req.file.size,
      path: req.file.path,
      text,
    });

    res.status(201).json({ id: doc._id, name: doc.originalName, characters: text.length });
  } catch (err) { next(err); }
});

router.get('/', async (req, res) => {
  const docs = await Document.find({ user: req.user._id })
    .select('originalName size createdAt summary').sort({ createdAt: -1 });
  res.json(docs);
});

router.delete('/:id', async (req, res) => {
  const doc = await Document.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (doc) await fs.unlink(doc.path).catch(() => {});
  res.status(204).end();
});
const { summarizeLong } = require('../services/ai.service');

router.post('/:id/summary', async (req, res, next) => {
  try {
    const doc = await Document.findOne({ _id: req.params.id, user: req.user._id });
    if (!doc) return res.status(404).json({ message: 'Not found' });

    // Cached → no extra cost. Pass ?refresh=true to regenerate.
    if (!doc.summary || req.query.refresh === 'true') {
      doc.summary = await summarizeLong(doc.text);
      await doc.save();
    }
    res.json({ summary: doc.summary });
  } catch (err) { next(err); }
});

module.exports = router;