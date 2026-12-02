
require("dotenv").config();

const { pool } = require("../config/db");

const checkFiles = async () => {
    try {
        const result = await pool.query(`
            SELECT
                id,
                user_id,
                original_name,
                size,
                content_type,
                created_at
            FROM files
            ORDER BY id DESC
            LIMIT 10;
        `);

        console.table(result.rows);

    } catch (error) {
        console.error("Database check failed:", error.message);

    } finally {
        await pool.end();
    }
};

checkFiles();
