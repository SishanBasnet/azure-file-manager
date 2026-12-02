
const bcrypt = require("bcryptjs");
const crypto = require("crypto");

const { pool } = require("../config/db");
const { sendOtpEmail } = require("../services/email.service");



// ==========================================
// REGISTER NEW USER
// ==========================================

const register = async (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({
            success: false,
            message: "Name, email and password are required."
        });
    }

    const normalizedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();

    if (
        !normalizedName ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)
    ) {
        return res.status(400).json({
            success: false,
            message: "Please provide a valid name and email address."
        });
    }

    if (password.length < 8) {
        return res.status(400).json({
            success: false,
            message: "Password must contain at least 8 characters."
        });
    }

    let client;

    try {
        client = await pool.connect();

        await client.query("BEGIN");

        // Check existing user
        const existingUser = await client.query(
            "SELECT id, is_verified FROM users WHERE email = $1",
            [normalizedEmail]
        );

        if (
            existingUser.rows.length > 0 &&
            existingUser.rows[0].is_verified
        ) {
            await client.query("ROLLBACK");

            return res.status(409).json({
                success: false,
                message: "This email is already registered."
            });
        }

        // Hash password
        const passwordHash = await bcrypt.hash(password, 12);

        let userId;

        if (existingUser.rows.length > 0) {
            const updatedUser = await client.query(
                `UPDATE users
                 SET name = $1, password_hash = $2
                 WHERE email = $3
                 RETURNING id`,
                [normalizedName, passwordHash, normalizedEmail]
            );

            userId = updatedUser.rows[0].id;

        } else {
            const newUser = await client.query(
                `INSERT INTO users (name, email, password_hash)
                 VALUES ($1, $2, $3)
                 RETURNING id`,
                [normalizedName, normalizedEmail, passwordHash]
            );

            userId = newUser.rows[0].id;
        }

        // Generate six-digit OTP
        const otp = crypto.randomInt(100000, 1000000).toString();

        // Hash OTP
        const otpHash = crypto
            .createHash("sha256")
            .update(otp)
            .digest("hex");

        // Store OTP
        await client.query(
            `INSERT INTO email_otps
                (user_id, otp_hash, expires_at, attempts)
             VALUES ($1, $2, NOW() + INTERVAL '5 minutes', 0)
             ON CONFLICT (user_id)
             DO UPDATE SET
                otp_hash = EXCLUDED.otp_hash,
                expires_at = EXCLUDED.expires_at,
                attempts = 0,
                created_at = CURRENT_TIMESTAMP`,
            [userId, otpHash]
        );

        await client.query("COMMIT");

        // Send OTP email
        await sendOtpEmail(normalizedEmail, otp);

        return res.status(201).render("verify-otp", {
            email: normalizedEmail
        });

    } catch (error) {
        if (client) {
            await client.query("ROLLBACK").catch(() => {});
        }

        console.error("Registration failed:", error.message);

        return res.status(500).json({
            success: false,
            message: "Registration could not be completed. Please try again."
        });

    } finally {
        if (client) {
            client.release();
        }
    }
};


// ==========================================
// VERIFY EMAIL OTP
// ==========================================

const verifyOtp = async (req, res) => {
    const { email, otp } = req.body;

    if (
        !email ||
        !otp ||
        !/^\d{6}$/.test(otp)
    ) {
        return res.status(400).json({
            success: false,
            message: "Please provide a valid email and six-digit OTP."
        });
    }

    const normalizedEmail = email.trim().toLowerCase();

    let client;

    try {
        client = await pool.connect();

        await client.query("BEGIN");

        // Find user and OTP
        const result = await client.query(
            `SELECT
                u.id,
                u.is_verified,
                o.otp_hash,
                o.expires_at,
                o.attempts
             FROM users u
             INNER JOIN email_otps o ON o.user_id = u.id
             WHERE u.email = $1
             FOR UPDATE OF o`,
            [normalizedEmail]
        );

        if (result.rows.length === 0) {
            await client.query("ROLLBACK");

            return res.status(400).json({
                success: false,
                message: "Invalid email or verification code."
            });
        }

        const user = result.rows[0];

        if (user.is_verified) {
            await client.query("ROLLBACK");

            return res.status(400).json({
                success: false,
                message: "This email is already verified."
            });
        }

        // Maximum five attempts
        if (user.attempts >= 5) {
            await client.query(
                "DELETE FROM email_otps WHERE user_id = $1",
                [user.id]
            );

            await client.query("COMMIT");

            return res.status(429).json({
                success: false,
                message: "Too many incorrect attempts. Please register again."
            });
        }

        // Check expiry
        if (new Date(user.expires_at) <= new Date()) {
            await client.query(
                "DELETE FROM email_otps WHERE user_id = $1",
                [user.id]
            );

            await client.query("COMMIT");

            return res.status(400).json({
                success: false,
                message: "Verification code has expired. Please register again."
            });
        }

        // Hash submitted OTP
        const submittedHash = crypto
            .createHash("sha256")
            .update(otp)
            .digest("hex");

        const storedHash = Buffer.from(user.otp_hash, "hex");
        const submittedBuffer = Buffer.from(submittedHash, "hex");

        const isValid = crypto.timingSafeEqual(
            storedHash,
            submittedBuffer
        );

        if (!isValid) {
            await client.query(
                `UPDATE email_otps
                 SET attempts = attempts + 1
                 WHERE user_id = $1`,
                [user.id]
            );

            await client.query("COMMIT");

            return res.status(400).json({
                success: false,
                message: "Incorrect verification code."
            });
        }

        // Verify account
        await client.query(
            `UPDATE users
             SET is_verified = TRUE
             WHERE id = $1`,
            [user.id]
        );

        // Delete used OTP
        await client.query(
            "DELETE FROM email_otps WHERE user_id = $1",
            [user.id]
        );

        await client.query("COMMIT");

        return res.redirect("/auth/login");

    } catch (error) {
        if (client) {
            await client.query("ROLLBACK").catch(() => {});
        }

        console.error("OTP verification failed:", error.message);

        return res.status(500).json({
            success: false,
            message: "Email verification failed. Please try again."
        });

    } finally {
        if (client) {
            client.release();
        }
    }
};


// ==========================================
// USER LOGIN
// ==========================================

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validate input
        if (!email || !password) {
            return res.status(400).send(
                "Email and password are required."
            );
        }

        const normalizedEmail = email.trim().toLowerCase();

        // Find user
        const result = await pool.query(
            "SELECT * FROM users WHERE email = $1",
            [normalizedEmail]
        );

        if (result.rows.length === 0) {
            return res.status(401).send(
                "Invalid email or password."
            );
        }

        const user = result.rows[0];

        // Verify password
        const passwordMatch = await bcrypt.compare(
            password,
            user.password_hash
        );

        if (!passwordMatch) {
            return res.status(401).send(
                "Invalid email or password."
            );
        }

        // Check email verification
        if (!user.is_verified) {
            return res.status(403).send(
                "Please verify your email before logging in."
            );
        }

                // Create a new session after successful login
        return req.session.regenerate((sessionError) => {
            if (sessionError) {
                console.error("Session error:", sessionError.message);
                return res.status(500).send("Unable to create login session.");
            }

            // Store authenticated user information
            req.session.userId = user.id;
            req.session.userName = user.name;
            req.session.userEmail = user.email;

            // Save session before redirecting
            req.session.save((saveError) => {
                if (saveError) {
                    console.error("Session save error:", saveError.message);
                    return res.status(500).send("Unable to save login session.");
                }

                return res.redirect("/files");
            });
        });

    } catch (error) {
        console.error("Login error:", error.message);

        return res.status(500).send(
            "Something went wrong during login."
        );
    }
};

// Logout user
const logout = (req, res) => {
    req.session.destroy((error) => {
        if (error) {
            console.error("Logout error:", error.message);
            return res.status(500).send("Unable to log out.");
        }

        res.clearCookie("connect.sid");

        return res.redirect("/auth/login");
    });
};



// ==========================================
// EXPORT CONTROLLERS
// ==========================================

module.exports = {
    register,
    verifyOtp,
    login,
    logout
};
