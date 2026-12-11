const uploadDocument = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "No file uploaded"
      });
    }

    res.status(200).json({
      message: "PDF uploaded successfully",
      file: {
        filename: req.file.filename,
        originalName: req.file.originalname,
        path: req.file.path,
        size: req.file.size
      }
    });

  } catch (error) {
    console.error("Upload error:", error);

    res.status(500).json({
      message: "Error uploading document"
    });
  }
};

module.exports = {
  uploadDocument
};