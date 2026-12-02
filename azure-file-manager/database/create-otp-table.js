
require("dotenv").config();

const { pool } = require("../config/db");

const createOtpTable = async () => {
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS email_otps (
                id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
                user_id BIGINT NOT NULL UNIQUE,
                otp_hash TEXT NOT NULL,
                expires_at TIMESTAMPTZ NOT NULL,
                attempts INTEGER DEFAULT 0,
                created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,

                CONSTRAINT fk_user
                    FOREIGN KEY (user_id)
                    REFERENCES users(id)
                    ON DELETE CASCADE
            );
        `);

        console.log("Email OTP table created successfully!");

    } catch (error) {
        console.error("OTP table creation failed:", error.message);

    } finally {
        await pool.end();
    }
};

createOtpTable();
