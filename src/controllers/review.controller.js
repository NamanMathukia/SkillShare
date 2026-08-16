const reviewModel = require("../models/review.model");
const jwt = require("jsonwebtoken");

async function createReview(req, res) {
    const { courseId, rating, comment } = req.body;
    const token = req.headers.authorization.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const studentId = decoded.id;

    const review = await reviewModel.create({
        student: studentId,
        course: courseId,
        rating,
        comment
    });

    await review.populate(["student", "course"]);

    res.status(201).json({
        message: "Review created successfully",
        review: {
            id: review._id,
            student: review.student,
            course: review.course,
            rating: review.rating,
            comment: review.comment,
            createdAt: review.createdAt,
            updatedAt: review.updatedAt
        }
    });
}

async function getReviews(req, res) {
    const reviews = await reviewModel.find().populate(["student", "course"]);

    res.status(200).json({
        message: "Reviews retrieved successfully",
        reviews: reviews.map(review => ({
            id: review._id,
            student: review.student,
            course: review.course,
            rating: review.rating,
            comment: review.comment,
            createdAt: review.createdAt,
            updatedAt: review.updatedAt
        }))
    });
}

async function getReviewById(req, res) {
    const { id } = req.params;
    const review = await reviewModel.findById(id).populate(["student", "course"]);

    if (!review) {
        return res.status(404).json({ message: "Review not found" });
    }

    res.status(200).json({
        message: "Review retrieved successfully",
        review: {
            id: review._id,
            student: review.student,
            course: review.course,
            rating: review.rating,
            comment: review.comment,
            createdAt: review.createdAt,
            updatedAt: review.updatedAt
        }
    });
}

async function updateReview(req, res) {
    const { id } = req.params;
    const { rating, comment } = req.body;
    
    const review = await reviewModel.findByIdAndUpdate(
        id,
        { rating, comment },
        { new: true }
    ).populate(["student", "course"]);

    res.status(200).json({
        message: "Review updated successfully",
        review: {
            id: review._id,
            student: review.student,
            course: review.course,
            rating: review.rating,
            comment: review.comment,
            createdAt: review.createdAt,
            updatedAt: review.updatedAt
        }
    });
}

async function deleteReview(req, res) {
    const { id } = req.params;
    await reviewModel.findByIdAndDelete(id);

    res.status(200).json({
        message: "Review deleted successfully"
    });
}

module.exports = {
    createReview,
    getReviews,
    getReviewById,
    updateReview,
    deleteReview
};