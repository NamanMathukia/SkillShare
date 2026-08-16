const enrollmentModel = require("../models/enrollment.model");
const jwt = require("jsonwebtoken");

async function enrollInCourse(req, res) {
    const { courseId } = req.params;
    const token = req.headers.authorization.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const studentId = decoded.id;
    
    const enrollment = await enrollmentModel.create({
        student: studentId,
        course: courseId,
        progress: 0,
        completionStatus: "in-progress"
    });
    
    await enrollment.populate(["student", "course"]);
    
    res.status(201).json({
        message: "Enrollment created successfully",
        enrollment: {
            id: enrollment._id,
            student: enrollment.student,
            course: enrollment.course,
            enrollmentDate: enrollment.enrollmentDate,
            progress: enrollment.progress,
            completionStatus: enrollment.completionStatus,
            completionDate: enrollment.completionDate
        }
    });
}

async function getEnrollments(req, res) {
    const token = req.headers.authorization.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const studentId = decoded.id;
    
    const enrollments = await enrollmentModel.find({ student: studentId }).populate(["student", "course"]);
    
    res.status(200).json({
        message: "Enrollments retrieved successfully",
        enrollments: enrollments.map(enrollment => ({
            id: enrollment._id,
            student: enrollment.student,
            course: enrollment.course,
            enrollmentDate: enrollment.enrollmentDate,
            progress: enrollment.progress,
            completionStatus: enrollment.completionStatus,
            completionDate: enrollment.completionDate
        }))
    });
}

async function updateEnrollment(req, res) {
    const { id } = req.params;
    const { progress, completionStatus, completionDate } = req.body;
    
    const enrollment = await enrollmentModel.findByIdAndUpdate(
        id,
        { progress, completionStatus, completionDate },
        { new: true }
    ).populate(["student", "course"]);
    
    res.status(200).json({
        message: "Enrollment updated successfully",
        enrollment: {
            id: enrollment._id,
            student: enrollment.student,
            course: enrollment.course,
            enrollmentDate: enrollment.enrollmentDate,
            progress: enrollment.progress,
            completionStatus: enrollment.completionStatus,
            completionDate: enrollment.completionDate
        }
    });
}

async function updateProgress(req, res) {
    const { id } = req.params;
    const { progress } = req.body;
    
    const enrollment = await enrollmentModel.findByIdAndUpdate(
        id,
        { progress },
        { new: true }
    ).populate(["student", "course"]);
    
    res.status(200).json({
        message: "Progress updated successfully",
        enrollment: {
            id: enrollment._id,
            student: enrollment.student,
            course: enrollment.course,
            enrollmentDate: enrollment.enrollmentDate,
            progress: enrollment.progress,
            completionStatus: enrollment.completionStatus,
            completionDate: enrollment.completionDate
        }
    });
}

module.exports = {
    enrollInCourse,
    getEnrollments,
    updateEnrollment,
    updateProgress
};