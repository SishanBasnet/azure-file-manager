const {
    uploadFile: uploadToAzure,
    listFiles: getAzureFiles,
    downloadFile: downloadFromAzure,
    deleteFile: deleteFromAzure,
    generateShareLink: createShareLink
} = require("../services/azureBlob.service");


class FileController {

    
// Display files stored in Azure
// Display files stored in Azure
getFiles = async (req, res) => {
    try {
        const files = await getAzureFiles();

        res.render("files", {
            files: files,
            totalFiles: files.length
        });

    } catch (error) {
        console.error("File listing error:", error);

        res.status(500).send(
            "Unable to retrieve files from Azure Blob Storage."
        );
    }
};


    // Handle file upload
    upload = async (req, res) => {
        try {
            if (!req.file) {
                return res.status(400).json({
                    success: false,
                    message: "Please select a file."
                });
            }

            const result = await uploadToAzure(req.file);

            return res.status(201).json({
                success: true,
                message: "File uploaded successfully!",
                data: result
            });

        } catch (error) {
            console.error("File upload error:", error);

            return res.status(500).json({
                success: false,
                message: "Unable to upload file."
            });
        }
    };

    // Download a file from Azure Blob Storage
downloadFile = async (req, res) => {
    try {
        // Get the filename from the URL
        const filename = req.params.filename;

        // Retrieve the file from Azure
        const file = await downloadFromAzure(filename);

        // Set response headers
        res.setHeader(
            "Content-Type",
            file.contentType
        );

        res.setHeader(
            "Content-Disposition",
            `attachment; filename="${filename.replace(/["\\]/g, "_")}"`
        );

        // Send the file to the browser
        res.send(file.buffer);

    } catch (error) {
        console.error("File download error:", error);

        if (error.statusCode === 404) {
            return res.status(404).send("File not found.");
        }

        res.status(500).send("Unable to download file.");
    }
};

    // Delete a file from Azure Blob Storage
deleteFile = async (req, res) => {
    try {
        // Get the filename from the URL
        const filename = req.params.filename;

        // Delete the file from Azure
        const result = await deleteFromAzure(filename);

        // Redirect back to the files dashboard
        return res.redirect("/files");

    } catch (error) {
        console.error("File deletion error:", error);

        if (error.statusCode === 404) {
            return res.status(404).send("File not found.");
        }

        return res.status(500).send(
            "Unable to delete file from Azure Blob Storage."
        );
    }
};

// Generate a temporary sharing link
shareFile = async (req, res) => {
    try {
        // Get the filename from the URL
        const filename = req.params.filename;

        // Generate the temporary SAS link
        const result = await createShareLink(filename);

        // Return the sharing link
        return res.json({
            success: true,
            message: "Temporary sharing link generated successfully!",
            data: result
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
