const Note = require("../models/note");
const AppError = require("../utils/AppError");
const asyncHandler = require("../utils/asyncHandler");

const getNotes = asyncHandler(async (req, res) => {
  const page = Math.max(parseInt(req.query.page) || 1, 1);
  const limit = Math.min(parseInt(req.query.limit) || 20, 100);
  const filter = { user: req.user.id };

  const [notes, total] = await Promise.all([
    Note.find(filter)
      .sort({ pinned: -1, createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit),
    Note.countDocuments(filter),
  ]);

  res.json({ notes, page, limit, total, pages: Math.ceil(total / limit) });
});

const createNote = asyncHandler(async (req, res) => {
  // req.body was cleaned by zod, so a client can't smuggle in a "user" field
  const note = await Note.create({ ...req.body, user: req.user.id });
  res.status(201).json({ note });
});

const getNote = asyncHandler(async (req, res) => {
  const note = await Note.findOne({ _id: req.params.id, user: req.user.id });
  if (!note) throw new AppError("Note not found", 404);
  res.json({ note });
});

const updateNote = asyncHandler(async (req, res) => {
  const note = await Note.findOneAndUpdate(
    { _id: req.params.id, user: req.user.id },
    req.body,
    { new: true, runValidators: true }
  );
  if (!note) throw new AppError("Note not found", 404);
  res.json({ note });
});

const deleteNote = asyncHandler(async (req, res) => {
  const note = await Note.findOneAndDelete({
    _id: req.params.id,
    user: req.user.id,
  });
  if (!note) throw new AppError("Note not found", 404);
  res.json({ message: "Note deleted" });
});

module.exports = { getNotes, createNote, getNote, updateNote, deleteNote };