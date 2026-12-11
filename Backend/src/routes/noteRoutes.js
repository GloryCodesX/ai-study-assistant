const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const validate = require("../middleware/validate");
const { createNoteSchema, updateNoteSchema } = require("../validators/noteValidators");
const {
  getNotes, createNote, getNote, updateNote, deleteNote,
} = require("../controllers/noteController");

router.use(protect); // every notes route requires a valid token

router.route("/").get(getNotes).post(validate(createNoteSchema), createNote);
router
  .route("/:id")
  .get(getNote)
  .patch(validate(updateNoteSchema), updateNote)
  .delete(deleteNote);

module.exports = router;