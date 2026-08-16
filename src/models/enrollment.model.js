const mongoose = require("mongoose");

const lessonSchema = new mongoose.Schema({
    student : {
        type: mongoose.Schema.Types.ObjectId,
        ref: "userModel",
        required: true
    },
    course : {
        type: mongoose.Schema.Types.ObjectId,   
        ref: "courseModel",
        required: true
    }, 
    enrollmentDate : {
        type: Date,
        default: Date.now
    },
    progress : {
        type: Number,
        default: 0
    }, 
    completionStatus : {
        type: String,
        enum: ["in-progress", "completed"],
        default: "in-progress"
    },
    completionDate : {
        type: Date
    }
}, {
    timestamps: true
});

const lessonModel = mongoose.model("lessonModel", lessonSchema);

module.exports = lessonModel;