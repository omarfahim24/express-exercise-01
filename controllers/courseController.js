import pool from "../db/dbConnection.js";

export const createCourse = async (req, res) => {

    try {
        const {title, userid} = req.body;
        const result = await pool.query(`INSERT INTO courses (title, userid) VALUES ($1, $2) RETURNING *`, [title, userid]);
        res.status(201).json(result.rows[0]);
        
    } catch (error) {
        res.status(500).json({"Database error": error, message: error.message});
    }
}

export const getCourses = async (req, res) => {
    
    try {
        const result = await pool.query(`SELECT courses.title, students.name, students.email FROM courses INNER JOIN students ON courses.userid = students.userid`);
        if(result.rows.length === 0) {
            res.status(404).json({error: "No course found!"});
        }
        res.status(200).json(result.rows);
        
    } catch (error) {
        res.status(500).json({"Database error": error, message: error.message});
    }
};

export const getAllCoursesById = async (req, res) => {
    try {
        const id = req.params.id;
        const result = await pool.query(`SELECT courses.title FROM courses INNER JOIN students ON courses.userid = students.userid WHERE students.userid = $1`, [id]);
        res.status(200).json({"Id": id, "courses": result.rows});
    } catch (error) {
        console.log(error);
        res.status(500).json({"Database error": error, message: error.message});
    }
}