import express from "express";
import studentRoutes from "./routes/studentRoutes.js"
import courseRoutes from "./routes/courseRoutes.js";
import pool from "./db/dbConnection.js";

const port = process.env.SERVER_PORT || 3000;

const app = express();

app.use(express.json());

app.use("/student", studentRoutes);
app.use("/course", courseRoutes);

const appStart = async () => {
    try {
        const result = await pool.query(`SELECT NOW()`);
        console.log("Database-Connected Successfully! Current Time: ", result.rows);

        app.listen(port, ()=> {
            console.log("app is listening on port ", port);
        })
    } catch (error) {
        console.log("Error: ", error);
    }
}

appStart();