import dotenv from "dotenv";
dotenv.config();
import pg from "pg";

const {Pool} = pg;

const {DB_USER, DB_PASS, DB_HOST, DB_PORT, DB_NAME} = process.env;

const pool = new Pool ({
    user: DB_USER,
    password: DB_PASS,
    host: DB_HOST,
    port: DB_PORT,
    database: DB_NAME
});

export default pool;