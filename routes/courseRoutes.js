import express from "express";
import {
    createCourse,
    getCourses,
    getAllCoursesById
} from "../controllers/courseController.js";


const router = express.Router();

router.post("/courses", createCourse);
router.get("/courses", getCourses);
router.get("/students/:id/courses", getAllCoursesById);

export default router;