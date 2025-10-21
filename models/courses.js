import pool from "../db/dbConnection.js";

export async function createCoursetable () {
    const courseTable = `
        CREATE TABLE IF NOT EXISTS "courses" (
        "course_id" SERIAL PRIMARY KEY,
        "title" VARCHAR(50) NOT NULL,
        "userid" INT,
        FOREIGN KEY ("userid") REFERENCES "students"("userid") ON DELETE CASCADE
        )
    `;
    console.log(courseTable);
    await pool.query(courseTable);
}

createCoursetable();