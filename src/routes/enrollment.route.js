const express = require("express");
const enrollmentController = require("../controllers/enrollment.controller");

const router = express.Router();

router.post("/courses/:courseId/enroll", enrollmentController.enrollInCourse);

router.get("/enrollments/my-courses", enrollmentController.getEnrollments);

router.put("/enrollments/:id", enrollmentController.updateEnrollment);

router.patch("/enrollments/:id/progress", enrollmentController.updateProgress);

module.exports = router;