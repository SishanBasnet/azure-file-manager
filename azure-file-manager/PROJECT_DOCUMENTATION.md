# Azure Cloud File Manager
## Project Documentation & Learning Progress

**Technology:** Node.js, Express.js, Azure Blob Storage  
**Development Environment:** Windows 11, Visual Studio Code  
**Project Level:** Beginner  
**Project Status:** In Progress

---

## 1. Project Overview

The objective of this project is to develop a cloud-based file management application using Node.js and Microsoft Azure Blob Storage.

The application will allow users to upload, view, download, delete, and securely share files stored in Azure Blob Storage.

The project is also intended as a practical learning exercise to understand backend development, cloud storage, application architecture, and secure cloud integration.

## 2. Assignment Requirements

### Mandatory Features
- Upload files to Azure Blob Storage.
- View uploaded files.
- Download files.
- Delete files.
- Generate secure temporary sharing links using Azure SAS (Shared Access Signature).

### Azure Services
- Azure Resource Group.
- Azure Storage Account.
- Azure Blob Container.

### Optional Features
- File metadata.
- File search.
- Upload progress bar.
- Authentication and login.
- Blob storage tiers.

## 3. Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime for backend development |
| Express.js | Web application framework |
| EJS | Dynamic HTML rendering |
| Multer | File upload handling |
| dotenv | Environment variable management |
| @azure/storage-blob | Azure Blob Storage integration |
| HTML | Application structure |
| CSS | Application styling |
| Microsoft Azure | Cloud infrastructure |

## 4. Azure Infrastructure Status

The following Azure resources were previously created:

| Resource | Name | Status |
|---|---|---|
| Resource Group | rg-cloud-file-manager | Created |
| Storage Account | sishancloudfile2026 | Created |
| Blob Container | user-files | Created |

**Important:** The Blob Container is configured as private.

We will use the existing Azure resources rather than creating duplicates.

## 5. Local Project Configuration

**Project directory:**

`D:\mern\azure-file-manager`

### Current Folder Structure

```text
azure-file-manager/
│
├── controllers/
├── routes/
├── services/
│
├── views/
│
├── public/
│   └── css/
│
├── node_modules/
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
│
└── server.js
```

### Installed Dependencies

```bash
npm install express ejs multer dotenv @azure/storage-blob
```

Purpose of each dependency:

- **express:** Handles HTTP requests and server routing.
- **ejs:** Generates dynamic HTML pages.
- **multer:** Processes uploaded files.
- **dotenv:** Loads configuration from the `.env` file.
- **@azure/storage-blob:** Communicates with Azure Blob Storage.

## 6. Environment Configuration

The `.env` file currently contains:

```env
PORT=5000

AZURE_STORAGE_CONNECTION_STRING=
AZURE_STORAGE_CONTAINER_NAME=user-files
```

The Azure connection string will be configured when we implement Azure connectivity.

**Security:** Never upload `.env` to GitHub or expose the Azure connection string.

### .gitignore

```text
node_modules/
.env
uploads/
```

## 7. Development Progress

### Lesson 1 — Project Setup and Express Server

**Status: Completed**

Topics covered:

1. Understanding Node.js and NPM.
2. Installing project dependencies.
3. Creating the project folder structure.
4. Understanding the responsibilities of different folders.
5. Creating `.gitignore`.
6. Creating `.env`.
7. Importing Express and dotenv.
8. Initializing the Express application.
9. Understanding Express middleware.
10. Configuring EJS as the template engine.
11. Configuring static files.
12. Creating the first GET route.
13. Starting the Express server.

### Current server.js

```javascript
const express = require("express");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");

app.use(express.static("public"));

app.get("/", (req, res) => {
    res.send("Azure Cloud File Manager is running!");
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
```

### Expected Application Output

Terminal:

```text
Server running at http://localhost:5000
```

Browser:

```text
http://localhost:5000
```

Expected response:

```text
Azure Cloud File Manager is running!
```

### Concepts Learned

- `require()` imports modules in CommonJS.
- `dotenv.config()` loads environment variables.
- `express()` creates an Express application.
- `app.use()` registers middleware.
- `app.get()` handles HTTP GET requests.
- `req` represents the incoming request.
- `res` represents the response.
- `app.listen()` starts the server.

## 8. Application Architecture (Planned)

The application will eventually follow this architecture:

```text
             USER / BROWSER
                   |
                   |
             HTTP Requests
                   |
                   v
           NODE.JS + EXPRESS
                   |
                   v
                ROUTES
                   |
                   v
              CONTROLLERS
                   |
                   v
               SERVICES
                   |
                   v
          AZURE BLOB STORAGE
                   |
                   v
             BLOB CONTAINER
                   |
          -------------------
          |        |        |
        Upload   Download  Delete
```

The application will use a modular structure to separate routing, business logic, and Azure communication.

## 9. Upcoming Development Lessons

| Lesson | Topic | Status |
|---|---|---|
| 1 | Project Setup and Express Server | Completed |
| 2 | MVC Architecture and Express Routing | Pending |
| 3 | Controllers and Services | Pending |
| 4 | Azure Storage SDK Fundamentals | Pending |
| 5 | Connecting Node.js to Azure | Pending |
| 6 | Upload Files to Azure | Pending |
| 7 | View/List Uploaded Files | Pending |
| 8 | Download Files | Pending |
| 9 | Delete Files | Pending |
| 10 | Generate Secure SAS Links | Pending |
| 11 | Build Frontend Using EJS and CSS | Pending |
| 12 | Add Search and File Metadata | Pending |
| 13 | Testing and Error Handling | Pending |
| 14 | Security Improvements | Pending |
| 15 | Final Testing and Viva Preparation | Pending |
| 16 | Screenshots and PDF Report | Pending |

## 10. Final Submission Requirements

The final submission will contain:

1. Complete Node.js source code.
2. Azure Portal screenshots.
3. Resource Group screenshot.
4. Storage Account screenshot.
5. Blob Container screenshot.
6. Application screenshots.
7. Upload, download, delete and SAS demonstrations.
8. Architecture diagram.
9. Final PDF report.

### PDF Report Sections

- Objective
- Tools and Technologies
- Architecture / Workflow
- Implementation Steps
- Screenshots
- Learning Outcomes
- Conclusion

## 11. Learning Guidelines

Throughout this project:

- Understand concepts before implementing them.
- Write code step by step.
- Maintain a clean folder structure.
- Use environment variables for secrets.
- Test each feature before moving forward.
- Understand how Node.js communicates with Azure.
- Prepare to explain every major component during the viva.

## 12. Current Checkpoint

**Completed:** Lesson 1 — Project Setup and Express Server.

The local Express application has been set up, and the initial server is configured to run on port 5000.

**Next lesson: Lesson 2 — MVC Architecture and Express Routing.**

We will learn how to separate routes, controllers, and services and create our first modular Express route.

### Instructions for Continuing This Project

When continuing this project in another conversation, use this documentation as the source of truth.

Continue from the last completed lesson. Do not repeat completed lessons unless debugging or revision is required.

Maintain a beginner-friendly teaching approach. Explain the purpose of every important code block, demonstrate implementation, test the result, and update this documentation after each completed lesson.



## Lesson 3 — Azure Blob Storage Integration

Status: Completed

Topics covered:
1. Understanding Azure SDK.
2. Understanding BlobServiceClient.
3. Understanding ContainerClient.
4. Understanding BlockBlobClient.
5. Understanding Azure connection strings.
6. Configuring Azure credentials using dotenv.
7. Creating azureBlob.service.js.
8. Creating azure.controller.js.
9. Registering the Azure status route.
10. Testing Azure connectivity.

Files created:
- services/azureBlob.service.js
- controllers/azure.controller.js

Files updated:
- routes/index.routes.js
- .env

Test endpoint:
GET /azure/status

Expected result:
Azure Blob Storage connected successfully.

Next lesson:
Lesson 4 — Uploading Files to Azure Blob Storage.


## Lesson 4 — Uploading Files to Azure Blob Storage

Status: Completed

Topics covered:
1. Understanding Multer middleware.
2. Receiving files using multipart/form-data.
3. Using Multer memoryStorage().
4. Understanding req.file.
5. Creating a unique blob filename.
6. Uploading files using Azure BlockBlobClient.
7. Handling upload success and errors.

Files created:
- controllers/file.controller.js
- routes/file.routes.js
- views/files.ejs

Files updated:
- services/azureBlob.service.js

Test endpoint:
POST /files/upload

Test result:
Successfully uploaded a PNG image to Azure Blob Storage.

Next lesson:
Lesson 5 — Displaying Uploaded Files.


# Project Progress Documentation

## Lesson 5: Displaying Files from Azure Blob Storage

### Objective
Retrieve all uploaded files from Azure Blob Storage and display them dynamically on the CloudVault dashboard.

### Implementation
- Used Azure Blob SDK's `listBlobsFlat()` method to retrieve stored files.
- Created the `listFiles()` function in `azureBlob.service.js`.
- Retrieved file information, including:
  - Blob name
  - File size
  - Content type
  - Last modified date
- Updated `getFiles()` in `file.controller.js` to retrieve the files and pass them to the EJS view.
- Updated `files.ejs` to dynamically display uploaded files.
- Added a total file counter.

### Learning Outcomes
- Understood how to retrieve blobs from Azure.
- Learned how asynchronous functions work with `async` and `await`.
- Learned how Express controllers pass data to EJS templates.
- Understood how to dynamically render data using EJS loops and conditional statements.

**Status: Completed**

---

## Lesson 6: Downloading Files from Azure Blob Storage

### Objective
Allow users to download files stored in the private Azure Blob Container through the CloudVault application.

### Implementation
- Created a `downloadFile()` function in `azureBlob.service.js`.
- Used `getBlobClient()` to identify the requested blob.
- Retrieved file properties using `getProperties()`.
- Retrieved file contents using `downloadToBuffer()`.
- Updated the file controller to retrieve files from Azure.
- Configured HTTP response headers for file downloads:
  - Content-Type
  - Content-Disposition
- Added a Download link to each file displayed on the dashboard.

### Learning Outcomes
- Understood how to retrieve individual blobs from Azure.
- Learned how to transfer file data through an Express response.
- Understood HTTP response headers used for file downloads.
- Learned why private Azure containers should not be made publicly accessible just to enable downloads.

**Status: Implementation completed; download testing pending.**

---

## Upcoming Lessons

### Lesson 7: Deleting Files
Implement the ability to delete selected files from Azure Blob Storage.

### Lesson 8: Secure Temporary Links
Implement Shared Access Signature (SAS) URLs to provide temporary and controlled access to private files.

### Lesson 9: Application Testing
Test all required features and handle possible errors.

### Lesson 10: Final Documentation and Submission
Prepare project screenshots, source code and the final PDF report.


## Lesson 7: Delete Files from Azure Blob Storage

### Objective
To implement the file deletion functionality, allowing users to remove uploaded files from Azure Blob Storage through the CloudVault dashboard.

### Implementation

1. Created a `deleteFile()` function in `azureBlob.service.js`.
2. Used `containerClient.getBlobClient()` to access the selected blob.
3. Used Azure Blob Storage's `delete()` method to remove the file.
4. Exported the deletion function from the Azure service.
5. Connected the service function to the `file.controller.js` controller.
6. Implemented a POST route `/files/delete/:filename`.
7. Added a Delete button to the CloudVault dashboard.
8. Added a confirmation prompt to prevent accidental deletion.
9. Styled the Download and Delete buttons consistently.

### Workflow

1. User clicks the Delete button.
2. Browser displays a confirmation message.
3. Express receives the POST request.
4. Controller retrieves the filename.
5. Azure service deletes the selected blob.
6. Application redirects the user to the files dashboard.
7. Dashboard displays the updated file list.

### Learning Outcomes

- Understood how to delete blobs using the Azure Blob Storage SDK.
- Learned how controllers communicate with service functions.
- Practiced handling POST requests in Express.
- Implemented browser confirmation before destructive actions.
- Improved the user interface with consistent button styling.

### Status
Completed and tested successfully.

# CloudVault – Development Progress Tracker

**Project:** Azure Cloud File Manager  
**Technology:** Node.js, Express.js, EJS, Azure Blob Storage  
**Project Location:** `D:\mern file manager\azure-file-manager`

## Completed Lessons

| Lesson | Topic | Status |
|---|---|---|
| 1 | Node.js and Express Setup | Complete |
| 2 | MVC Architecture and Routing | Complete |
| 3 | Azure Blob Storage Connection | Complete |
| 4 | File Upload to Azure | Complete |
| 5 | Display Files from Azure | Complete |
| 6 | Download Files | Implemented; final test confirmation pending |
| 7 | Delete Files from Azure | Complete and tested |
| 8 | Generate Temporary SAS Sharing Links | Partially complete |

## Lesson 8 – Secure Temporary Sharing Links (SAS)

**Status: COMPLETED AND TESTED**

### Implementation
- Configured Azure Storage Shared Key authentication.
- Implemented `generateShareLink()` in `azureBlob.service.js`.
- Configured read-only SAS permissions.
- Set temporary link expiration to 15 minutes.
- Restricted SAS links to HTTPS.
- Implemented the `shareFile` controller.
- Created the `/files/share/:filename` route.
- Added a Share button to the CloudVault dashboard.
- Implemented JavaScript clipboard functionality.

### Testing
- Successfully generated SAS URLs.
- Opened shared files in an incognito browser.
- Confirmed access without Azure login.
- Confirmed the Share button copies the generated link successfully.

**Result:** Secure temporary file sharing is implemented and working.

**Next Lesson:** Final feature verification and project security review.

## Lesson 9 – Final Feature Verification

**Status: COMPLETED**

### Download Testing
- Uploaded a sample file.
- Downloaded the file through the CloudVault dashboard.
- Confirmed the downloaded file works correctly.

### Core Feature Verification
- Azure connection: Successful.
- Upload: Successful.
- File listing: Successful.
- Download: Successful.
- Delete: Successful.
- SAS sharing: Successful.
- Clipboard copying: Successful.

**Result:** All six required core file-management features have been implemented and tested.


---

# Lesson 11: User Authentication and Account Management

## 1. Objective

The objective of this lesson was to implement a secure user authentication system for CloudVault using Azure Database for PostgreSQL.

The authentication system allows users to register, verify their email addresses, log in, manage authenticated sessions, and securely log out.

## 2. Tools and Technologies

- Node.js
- Express.js
- PostgreSQL
- Azure Database for PostgreSQL Flexible Server
- bcryptjs
- Nodemailer
- Gmail SMTP
- express-session
- connect-pg-simple
- EJS
- HTML and CSS

## 3. Database Implementation

Created an Azure PostgreSQL database named `cloudvault`.

Two main tables were created:

### Users Table

Stores registered user information.

Fields:
- id: Unique user identifier
- name: User's full name
- email: Unique email address
- password_hash: Hashed password
- is_verified: Email verification status
- created_at: Account creation timestamp

### Email OTP Table

Stores temporary email verification information.

Fields:
- id: Unique OTP record identifier
- user_id: Associated user identifier
- otp_hash: Hashed verification code
- expires_at: OTP expiration time
- attempts: Number of verification attempts
- created_at: Record creation timestamp

## 4. Registration and Email Verification

Implemented a registration system that:

1. Accepts the user's name, email, and password.
2. Validates the registration information.
3. Hashes the password using bcrypt.
4. Generates a six-digit OTP.
5. Stores the hashed OTP in PostgreSQL.
6. Sends the OTP through Gmail SMTP.
7. Verifies the OTP entered by the user.
8. Activates the account after successful verification.

OTP expiration and verification attempt restrictions were implemented.

## 5. Login and Session Management

Implemented login functionality using bcrypt password comparison.

After successful authentication:
- A new user session is generated.
- User ID, name, and email are stored in the session.
- Session data is stored in PostgreSQL.
- The user is redirected to the file dashboard.

The application uses Express Session and connect-pg-simple for PostgreSQL-backed session storage.

## 6. Protected Routes

Created authentication middleware to protect file management routes.

The middleware checks whether a valid authenticated session exists.

Unauthenticated users are redirected to the login page.

Protected operations include:
- Viewing uploaded files
- Uploading files
- Downloading files
- Deleting files
- Generating temporary sharing links

## 7. Logout Functionality

Implemented logout functionality that:

1. Destroys the user's server-side session.
2. Clears the session cookie.
3. Redirects the user to the login page.

## 8. Testing

The following tests were performed:

| Test | Expected Result | Status |
|---|---|---|
| User registration | Account created | Passed |
| Email OTP delivery | OTP received by email | Passed |
| OTP verification | Account activated | Passed |
| User login | Successful login | Passed |
| Session creation | Session stored in PostgreSQL | Passed |
| Protected dashboard | Unauthenticated access blocked | Passed |
| Logout | Session destroyed | Passed |
| Access after logout | Redirected to login | Passed |

## 9. Learning Outcomes

Through this lesson, the following concepts were learned:

- Connecting Node.js applications to Azure PostgreSQL.
- Designing relational database tables.
- Password hashing and verification.
- Email-based OTP authentication.
- Managing user sessions.
- Protecting Express routes using middleware.
- Implementing secure logout functionality.

## 10. Current Project Status

The authentication and session management system has been implemented and tested.

**Next Development Phase:** Implement user-specific file ownership and access control to ensure that each user can only access and manage their own files.

---
## Lesson 12: Multi-User File Management and Security

### Objective
Implement user-specific file management so that each registered CloudVault user can access and manage only their own files.

### Implementation
- Created a `files` table in Azure Database for PostgreSQL.
- Linked each file record to its owner using `user_id`.
- Saved uploaded file metadata in PostgreSQL.
- Stored actual files in Azure Blob Storage.
- Updated file listing to retrieve records belonging only to the logged-in user.
- Added ownership verification before downloading, deleting, or generating sharing links.
- Implemented automatic redirection to the dashboard after successful uploads.

### Security Testing

| Test | Result |
|---|---|
| User-specific file listing | Passed |
| Unauthorized file download | Passed |
| Unauthorized file deletion | Passed |
| Unauthorized sharing-link generation | Passed |

### Learning Outcomes
- Understood relationships between users and files in PostgreSQL.
- Learned how to enforce file ownership using SQL queries.
- Understood how authentication and authorization protect cloud resources.
- Learned how PostgreSQL metadata and Azure Blob Storage work together.
- Implemented multi-user file isolation.

### Conclusion
CloudVault now supports multiple users with separate file collections. Each user can manage their own files without accessing another user's files through the application's protected operations.