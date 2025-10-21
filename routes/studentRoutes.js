import express from "express";
import {
    createStudent,
    getStudents,
    getStudentById,
    updateStudentById,
    deleteStudentById
} from "../controllers/studentController.js";

const router = express.Router();

router.post("/students", createStudent);
router.get("/students", getStudents);
router.get("/students/:id", getStudentById);
router.put("/students/:id", updateStudentById);
router.delete("/students/:id", deleteStudentById);

export default router;