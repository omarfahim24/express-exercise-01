import pool from "../db/dbConnection.js";

export async function createStudentsTable () {
    const studentTable = `
        CREATE TABLE IF NOT EXISTS "students" (
        "userid" SERIAL PRIMARY KEY,
        "name" VARCHAR(50) NOT NULL,
        "email" VARCHAR(50) NOT NULL,
        "enrolled_date" DATE DEFAULT CURRENT_DATE
        );
    `;
    await pool.query(studentTable);
};


createStudentsTable();