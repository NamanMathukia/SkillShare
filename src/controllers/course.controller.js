const courseModel = require("../models/course.model");
const jwt = require("jsonwebtoken");

async function createCourse(req, res) {
    const { title, description, thumbnail, category, level, price } = req.body;

    const decodedToken = jwt.verify(req.cookies.token, process.env.JWT_SECRET);

    if(decodedToken.role !== "instructor") {
        return res.status(403).json({ message: "Only instructors can create courses" });
    }

    const course = await courseModel.create({
        title,
        description,
        thumbnail,
        instructor: decodedToken.id,
        category,
        level,
        price
    });

    res.status(201).json({
        message: "Course created successfully",
        course: {
            id: course._id,
            title: course.title,
            description: course.description,
            thumbnail: course.thumbnail,
            instructor: course.instructor,
            category: course.category,
            level: course.level,
            price: course.price,
            isPublished: course.isPublished
        }
    });
}

async function getCourses(req, res) {
    const courses = await courseModel.find().populate("instructor");

    res.status(200).json({
        message: "Courses retrieved successfully",
        courses: courses.map(course => ({
            id: course._id,
            title: course.title,
            description: course.description,
            thumbnail: course.thumbnail,
            instructor: course.instructor,
            category: course.category,
            level: course.level,
            price: course.price,
            isPublished: course.isPublished
        }))
    });
}

async function updateCourse(req, res) {

    const decodedToken = jwt.verify(req.cookies.token, process.env.JWT_SECRET);

    if(decodedToken.role !== "instructor") {
        return res.status(403).json({ message: "Only instructors can update courses" });
    }

    const { id } = req.params;
    const { title, description, thumbnail, category, level, price, isPublished } = req.body;
    const course = await courseModel.findByIdAndUpdate(id, { title, description, thumbnail, category, level, price, isPublished }, { new: true });

    res.status(200).json({
        message: "Course updated successfully",
        course: {
            id: course._id,
            title: course.title,
            description: course.description,
            thumbnail: course.thumbnail,
            instructor: course.instructor,
            category: course.category,
            level: course.level,
            price: course.price,
            isPublished: course.isPublished
        }
    });
}

async function getCourseById(req, res) {
    const { id } = req.params;
    const course = await courseModel.findById(id).populate("instructor");

    if (!course) {
        return res.status(404).json({ message: "Course not found" });
    }

    res.status(200).json({
        message: "Course retrieved successfully",
        course: {
            id: course._id,
            title: course.title,
            description: course.description,
            thumbnail: course.thumbnail,
            instructor: course.instructor,
            category: course.category,
            level: course.level,
            price: course.price,
            isPublished: course.isPublished
        }
    });
}

module.exports = {
    createCourse,
    getCourses,
    updateCourse,
    getCourseById
};