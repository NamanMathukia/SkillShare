const enrollmentModel = require("../models/enrollment.model");
const jwt = require("jsonwebtoken");

async function enrollInCourse(req, res) {
    const { courseId } = req.params;
    const token = req.headers.authorization.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const userId = decoded.id;
    const enrollment = new enrollmentModel({ courseId, userId });
    await enrollment.save();
    res.status(201).json({ message: "Enrollment created successfully", enrollment });
}

async function getEnrollments(req, res) {
    const token = req.headers.authorization.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const userId = decoded.id;
    const enrollments = await enrollmentModel.find({ userId });
    res.status(200).json({ message: "Enrollments retrieved successfully", enrollments });
}

async function updateEnrollment(req, res) {
    const { id } = req.params;
    const { courseId } = req.body;
    const enrollment = await enrollmentModel.findByIdAndUpdate(id, { courseId }, { new: true });
    res.status(200).json({ message: "Enrollment updated successfully", enrollment });
}

async function updateProgress(req, res) {
    const { id } = req.params;
    const { progress } = req.body;
    const enrollment = await enrollmentModel.findByIdAndUpdate(id, { progress }, { new: true });
    res.status(200).json({ message: "Progress updated successfully", enrollment });
}

module.exports = {
    enrollInCourse,
    getEnrollments,
    updateEnrollment,
    updateProgress
};