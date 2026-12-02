
const { pool } = require("../config/db");

const {
    uploadFile: uploadToAzure,
    downloadFile: downloadFromAzure,
    deleteFile: deleteFromAzure,
    generateShareLink: createShareLink
} = require("../services/azureBlob.service");

class FileController {

    // Display only the logged-in user's files
    getFiles = async (req, res) => {
        try {
            const userId = req.session.userId;

            const result = await pool.query(
                `SELECT
                    blob_name AS name,
                    original_name,
                    size,
                    content_type AS "contentType",
                    created_at AS "lastModified"
                 FROM files
                 WHERE user_id = $1
                 ORDER BY created_at DESC`,
                [userId]
            );

            return res.render("files", {
                files: result.rows,
                totalFiles: result.rows.length,
                userName: req.session.userName
            });

        } catch (error) {
            console.error("File listing error:", error);
            return res.status(500).send(
                "Unable to retrieve your files."
            );
        }
    };

    // Upload a file to Azure and save its ownership in PostgreSQL
    upload = async (req, res) => {
        try {

            if (!req.file) {
                return res.redirect("/files");
            }

            const userId = req.session.userId;

            const result = await uploadToAzure(req.file);

            await pool.query(
                `INSERT INTO files
                    (user_id, blob_name, original_name, size, content_type)
                 VALUES ($1, $2, $3, $4, $5)`,
                [
                    userId,
                    result.blobName,
                    result.originalName,
                    result.size,
                    result.contentType
                ]
            );

            return res.redirect(303, "/files");

        } catch (error) {
            console.error("File upload error:", error);

            return res.status(500).send(
                "Unable to upload file. Please try again."
            );
        }
    };

    // Download a file after checking ownership
    downloadFile = async (req, res) => {
        try {
            const filename = req.params.filename;
            const userId = req.session.userId;

            const result = await pool.query(
                `SELECT blob_name, original_name
                 FROM files
                 WHERE blob_name = $1 AND user_id = $2`,
                [filename, userId]
            );

            if (result.rows.length === 0) {
                return res.status(404).send("File not found.");
            }

            const fileRecord = result.rows[0];
            const file = await downloadFromAzure(fileRecord.blob_name);

            res.setHeader("Content-Type", file.contentType);

            res.setHeader(
                "Content-Disposition",
                `attachment; filename="${fileRecord.original_name.replace(/["\\]/g, "_")}"`
            );

            return res.send(file.buffer);

        } catch (error) {
            console.error("File download error:", error);

            if (error.statusCode === 404) {
                return res.status(404).send("File not found.");
            }

            return res.status(500).send(
                "Unable to download file."
            );
        }
    };

    // Delete a file after checking ownership
    deleteFile = async (req, res) => {
        try {
            const filename = req.params.filename;
            const userId = req.session.userId;

            const result = await pool.query(
                `SELECT blob_name
                 FROM files
                 WHERE blob_name = $1 AND user_id = $2`,
                [filename, userId]
            );

            if (result.rows.length === 0) {
                return res.status(404).send("File not found.");
            }

            await deleteFromAzure(result.rows[0].blob_name);

            await pool.query(
                `DELETE FROM files
                 WHERE blob_name = $1 AND user_id = $2`,
                [filename, userId]
            );

            return res.redirect("/files");

        } catch (error) {
            console.error("File deletion error:", error);

            if (error.statusCode === 404) {
                return res.status(404).send("File not found.");
            }

            return res.status(500).send(
                "Unable to delete file."
            );
        }
    };

    // Generate a temporary sharing link after checking ownership
    shareFile = async (req, res) => {
        try {
            const filename = req.params.filename;
            const userId = req.session.userId;

            const result = await pool.query(
                `SELECT blob_name
                 FROM files
                 WHERE blob_name = $1 AND user_id = $2`,
                [filename, userId]
            );

            if (result.rows.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: "File not found."
                });
            }

            const shareLink = await createShareLink(
                result.rows[0].blob_name
            );

            return res.json({
                success: true,
                message: "Temporary sharing link generated successfully!",
                data: shareLink
            });

        } catch (error) {
            console.error("File sharing error:", error);

            return res.status(500).json({
                success: false,
                message: "Unable to generate sharing link."
            });
        }
    };
}

module.exports = new FileController();
