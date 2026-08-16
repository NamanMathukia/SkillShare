const express = require("express");
const reviewController = require("../controllers/review.controller");

const router = express.Router();

router.post("/reviews", reviewController.createReview);

router.get("/reviews", reviewController.getReviews);

router.get("/reviews/:id", reviewController.getReviewById);

router.put("/reviews/:id", reviewController.updateReview);

router.delete("/reviews/:id", reviewController.deleteReview);

module.exports = router;