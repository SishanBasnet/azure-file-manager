
const {
    testAzureConnection
} = require("../services/azureBlob.service");

class AzureController {

    status = async (req, res) => {
        try {
            const result = await testAzureConnection();

            res.status(200).json({
                success: true,
                message: "Azure Blob Storage connected successfully!",
                data: result
            });

        } catch (error) {
            console.error("Azure connection error:", error.message);

            res.status(500).json({
                success: false,
                message: "Unable to connect to Azure Blob Storage."
            });
        }
    };

}

module.exports = new AzureController();
