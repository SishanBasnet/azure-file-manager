
require("dotenv").config();

const { pool } = require("../config/db");

const createFilesTable = async () => {
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS files (
                id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

                user_id BIGINT NOT NULL,

                blob_name VARCHAR(500) NOT NULL UNIQUE,

                original_name VARCHAR(255) NOT NULL,

                size BIGINT NOT NULL,

                content_type VARCHAR(150),

                created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,

                CONSTRAINT fk_file_user
                    FOREIGN KEY (user_id)
                    REFERENCES users(id)
                    ON DELETE CASCADE
            );
        `);

        console.log("Files table created successfully!");

    } catch (error) {
        console.error("Files table creation failed:", error.message);

    } finally {
        await pool.end();
    }
};

createFilesTable();
