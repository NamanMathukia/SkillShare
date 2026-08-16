const express = require("express");
const courseController = require("../controllers/course.controller");

const router = express.Router();

router.post("/courses", courseController.createCourse);

router.put("/courses/:id", courseController.updateCourse);

router.get("/courses", courseController.getCourses);

router.get("/courses/:id", courseController.getCourseById);

module.exports = router;