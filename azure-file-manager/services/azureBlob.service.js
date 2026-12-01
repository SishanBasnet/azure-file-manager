
const {
    BlobServiceClient,
    StorageSharedKeyCredential,
    BlobSASPermissions,
    SASProtocol,
    generateBlobSASQueryParameters
} = require("@azure/storage-blob");
// Read Azure configuration
const connectionString =
    process.env.AZURE_STORAGE_CONNECTION_STRING;

const containerName =
    process.env.AZURE_STORAGE_CONTAINER_NAME;

// Validate configuration
if (!connectionString) {
    throw new Error("Azure connection string is missing!");
}

if (!containerName) {
    throw new Error("Azure container name is missing!");
}

// Extract account credentials from the connection string
const accountName =
    connectionString.match(/(?:^|;)AccountName=([^;]+)/)?.[1];

const accountKey =
    connectionString.match(/(?:^|;)AccountKey=([^;]+)/)?.[1];

// Validate account credentials
if (!accountName || !accountKey) {
    throw new Error("Azure account credentials are missing!");
}

// Create shared key credentials for SAS generation
const sharedKeyCredential =
    new StorageSharedKeyCredential(accountName, accountKey);

// Create a separate client for generating SAS links
const sasBlobServiceClient = new BlobServiceClient(
    `https://${accountName}.blob.core.windows.net`,
    sharedKeyCredential
);

const sasContainerClient =
    sasBlobServiceClient.getContainerClient(containerName);

// Create Azure Blob Service Client
const blobServiceClient =
    BlobServiceClient.fromConnectionString(connectionString);

// Get the container client
const containerClient =
    blobServiceClient.getContainerClient(containerName);

// Test Azure connection
const testAzureConnection = async () => {
    const exists = await containerClient.exists();

    if (!exists) {
        throw new Error(
            `Container '${containerName}' does not exist!`
        );
    }

    return {
        connected: true,
        container: containerName
    };
};

// Upload a file to Azure Blob Storage
const uploadFile = async (file) => {
    // Generate a unique name to avoid overwriting files
    const blobName = `${Date.now()}-${file.originalname}`;

    // Get a client for this individual file
    const blockBlobClient =
        containerClient.getBlockBlobClient(blobName);

    // Upload the file's data
    await blockBlobClient.uploadData(file.buffer, {
        blobHTTPHeaders: {
            blobContentType: file.mimetype
        }
    });

    return {
        blobName,
        originalName: file.originalname,
        size: file.size,
        contentType: file.mimetype
    };
};


// Get all files from Azure Blob Storage
const listFiles = async () => {
    const files = [];

    // Retrieve blobs one by one
    for await (const blob of containerClient.listBlobsFlat()) {

        files.push({
            name: blob.name,
            size: blob.properties.contentLength || 0,
            contentType: blob.properties.contentType || "Unknown",
            lastModified: blob.properties.lastModified
        });

    }

    return files;
};

// Download a file from Azure Blob Storage
const downloadFile = async (blobName) => {

    // Get the client for the requested blob
    const blobClient =
        containerClient.getBlobClient(blobName);

    // Get file properties
    const properties = await blobClient.getProperties();

    // Download file data into a buffer
    const buffer = await blobClient.downloadToBuffer();

    return {
        buffer,
        contentType: properties.contentType || "application/octet-stream"
    };
};

// Delete a file from Azure Blob Storage
const deleteFile = async (blobName) => {

    // Get the client for the requested blob
    const blobClient =
        containerClient.getBlobClient(blobName);

    // Delete the blob from Azure
    await blobClient.delete();

    return {
        deleted: true,
        blobName: blobName
    };
};

// Generate a secure temporary sharing link
const generateShareLink = async (blobName) => {

    // Get the client for the selected blob
    const blobClient =
        sasContainerClient.getBlobClient(blobName);

    // Check whether the file exists
    const exists = await blobClient.exists();

    if (!exists) {
        throw new Error("File not found in Azure Blob Storage.");
    }

    // Set the link expiry time to 15 minutes
    const startsOn = new Date(Date.now() - 5 * 60 * 1000);

    const expiresOn = new Date(
        Date.now() + 15 * 60 * 1000
    );

    // Generate SAS permissions (read only)
    const permissions = BlobSASPermissions.parse("r");

    // Generate SAS token
    const sasToken = generateBlobSASQueryParameters(
        {
            containerName,
            blobName,
            permissions,
            startsOn,
            expiresOn,
            protocol: SASProtocol.Https
        },
        sharedKeyCredential
    ).toString();

    // Create the complete temporary URL
    const sasUrl = `${blobClient.url}?${sasToken}`;

    return {
        blobName,
        sasUrl,
        expiresOn
    };
};

// Export functions
module.exports = {
    containerClient,
    testAzureConnection,
    uploadFile,
    listFiles,
    downloadFile,
    deleteFile,
    generateShareLink
};
