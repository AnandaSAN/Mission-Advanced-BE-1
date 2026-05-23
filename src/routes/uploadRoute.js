const express = require("express");
const router = express.Router();
const upload = require("../controllers/uploadController");
const authMiddleware = require("../middleware/authMiddleware");

// POST
router.post(
  "/",
  authMiddleware.verifyToken,
  upload.single("file"),
  (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({
          status: "error",
          message: "Tidak ada file yang diupload",
        });
      }

      res.status(200).json({
        status: "success",
        message: "Upload gambar berhasil",
        data: {
          filename: req.file.filename,
          originalname: req.file.originalname,
          size: req.file.size,
          url: `http://localhost:3000/uploads/${req.file.filename}`,
        },
      });
    } catch (err) {
      res.status(500).json({ status: "error", message: err.message });
    }
  },
);

module.exports = router;
