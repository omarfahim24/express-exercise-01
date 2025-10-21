import pool from "../db/dbConnection.js";

export const createStudent = async (req, res) => {

    try {
        const {name, email} = req.body;
        const student = await pool.query(`INSERT INTO students (name, email) VALUES ($1, $2) RETURNING *`, [name, email]);
        res.status(201).json(student.rows[0]);
        
    } catch (error) {
        res.status(500).json({"Database-Error": error, message: error.message});
    }
};

export const getStudents = async (req, res) => {
    try {
        const result = await pool.query(`SELECT * FROM students`);
        res.status(200).json(result.rows);
    } catch (error) {
        res.status(500).json({"Database-Error": error, message: error.message});
    }
};

export const getStudentById = async (req, res) => {
    try {
        const id = req.params.id;
        const result = await pool.query(`SELECT * FROM students WHERE userid = $1`, [id]);
        if(result.rows.length === 0) {res.status(404).json({error: "student not found!"})};
        res.status(200).json(result.rows);
    } catch (error) {
        console.log(error);
        res.status(500).json({"Database-Error": error, message: error.message});
    }
};

export const updateStudentById = async (req, res) => {
    try {
        const id = req.params.id;
        const {name, email} = req.body;
        const result = await pool.query(`UPDATE students SET name = $1, email = $2 WHERE userid = $3 RETURNING *`, [name, email, id]);
        res.status(200).json(result.rows[0], {message: "Updated Successfully"});
    } catch (error) {
        res.status(500).json({"Database-Error": error, message: error.message});
       
    }
};

export const deleteStudentById = async (req, res) => {
    try {
        const id = req.params.id;
        const result = await pool.query (`DELETE FROM students WHERE userid = $1 RETURNING *`, [id]);
        if(result.rows.length === 0) {res.json({error: "Already-Deleted"})};
        res.status(200).json({message: "Deleted Successfully"});
    } catch (error) {
        res.status(500).json({"Database-Error": error, message: error.message});

    }
}