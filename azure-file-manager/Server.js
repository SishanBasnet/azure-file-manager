
const express = require("express");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = require("./config/db");

const app = express();
const PORT = process.env.PORT || 5000;

// Import routes
const indexRoutes = require("./routes/index.routes");
const fileRoutes = require("./routes/file.routes");

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// View engine
app.set("view engine", "ejs");

// Static files
app.use(express.static("public"));

// Routes
app.use("/", indexRoutes);
app.use("/files", fileRoutes);

// Start application after database connection
const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(
                `Server running at http://localhost:${PORT}`
            );
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();
