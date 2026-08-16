const reviewModel = require("../models/review.model");

async function createReview(req, res) {
    const { courseId, userId, rating, comment } = req.body;

    const review = new reviewModel({
        courseId,
        userId,
        rating,
        comment
    });

    await review.save();

    res.status(201).json({
        message: "Review created successfully",
        review
    });
}

async function getReviews(req, res) {
    const reviews = await reviewModel.find();

    res.status(200).json({
        message: "Reviews retrieved successfully",
        reviews
    });
}

async function getReviewById(req, res) {
    const { id } = req.params;
    const review = await reviewModel.findById(id);

    if (!review) {
        return res.status(404).json({ message: "Review not found" });
    }

    res.status(200).json({
        message: "Review retrieved successfully",
        review
    });
}

async function updateReview(req, res) {
    const { id } = req.params;
    const { rating, comment } = req.body;
    const review = await reviewModel.findByIdAndUpdate(id, { rating, comment }, { new: true });

    res.status(200).json({
        message: "Review updated successfully",
        review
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