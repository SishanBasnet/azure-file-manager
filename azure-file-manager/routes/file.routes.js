
const express = require("express");
const router = express.Router();
const multer = require("multer");

const { requireAuth } = require("../middleware/auth.middleware");
const fileController = require("../controllers/file.controller");

// Configure Multer to store files temporarily in memory
const storage = multer.memoryStorage();

// Set upload restrictions
const upload = multer({
    storage: storage,
    limits: {
        fileSize: 10 * 1024 * 1024 // Maximum 10 MB
    }
});

// Display files
router.get("/", requireAuth, fileController.getFiles);

// Upload file
router.post(
    "/upload",
    requireAuth,
    upload.single("file"),
    fileController.upload
);

// Download file
router.get(
    "/download/:filename",
    requireAuth,
    fileController.downloadFile
);

// Delete file
router.post(
    "/delete/:filename",
    requireAuth,
    fileController.deleteFile
);

// Generate temporary sharing link
router.get(
    "/share/:filename",
    requireAuth,
    fileController.shareFile
);

module.exports = router;
