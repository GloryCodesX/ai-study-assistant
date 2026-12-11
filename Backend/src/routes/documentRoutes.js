const express = require("express");
const multer = require("multer");

const {
  uploadDocument
} = require("../controllers/document_controller");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({
  storage: storage
});

router.post( "/upload", authMiddleware, upload.single("file"), uploadDocument);

module.exports = router;