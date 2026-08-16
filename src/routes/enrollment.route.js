const express = require("express");
const enrollmentController = require("../controllers/enrollment.controller");

const router = express.Router();

router.post("/courses/:courseId/enroll", enrollmentController.enrollInCourse);

router.get("/enrollments/my-courses", enrollmentController.getMyCourses);

router.put("/enrollments/:courseId", enrollmentController.updateEnrollment);

router.patch("/enrollments/:courseId/progress", enrollmentController.updateProgress);

module.exports = router;