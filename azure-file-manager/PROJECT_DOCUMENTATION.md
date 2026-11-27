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
