const express = require("express");
const cookieParser = require("cookie-parser");
const authRoutes = require("./routes/auth.route");
const courseRoutes = require("./routes/course.route");
const enrollmentRoutes = require("./routes/enrollment.route");
const reviewRoutes = require("./routes/review.route");

const app = express();
app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/enrollments", enrollmentRoutes);
app.use("/api/reviews", reviewRoutes);

module.exports = app;