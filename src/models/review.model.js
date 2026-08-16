const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema({
    student : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "userModel",
        required : true
    },
    course : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "courseModel",
        required : true
    },
    rating : {
        type : Number,
        enum : [1,2,3,4,5],
        required : true
    }, 
    comment : {
        type : String
    },
}, {
    timestamps : true
});

const reviewModel = mongoose.model("reviewModel", reviewSchema);

module.exports = reviewModel;