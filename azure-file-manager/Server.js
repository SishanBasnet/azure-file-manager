
const express = require("express");
const dotenv = require("dotenv");
const session = require("express-session");
const pgSession = require("connect-pg-simple")(session);

dotenv.config();

const { pool, connectDB } = require("./config/db");
const app = express();

// Trust Azure App Service reverse proxy
app.set("trust proxy", 1);

const PORT = process.env.PORT || 5000;

// Import routes
const indexRoutes = require("./routes/index.routes");
const fileRoutes = require("./routes/file.routes");
const authRoutes = require("./routes/auth.routes");
// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Session configuration
app.use(session({
    store: new pgSession({
        pool: pool,
        createTableIfMissing: true
    }),

    secret: process.env.SESSION_SECRET,

    resave: false,
    saveUninitialized: false,

    cookie: {
    maxAge: 1000 * 60 * 60 * 24,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax"
}
}));


// View engine
app.set("view engine", "ejs");

// Static files
app.use(express.static("public"));

// Routes
app.use("/", indexRoutes);
app.use("/files", fileRoutes);
app.use("/auth", authRoutes);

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
