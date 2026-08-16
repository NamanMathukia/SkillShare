const mongoose = require("mongoose");

const lessonSchema = new mongoose.Schema({
    title : {
        type: String,
        required: true
    },
    description : {
        type: String,
        required: true
    },
    videoUrl : {
        type: String,
        required: true
    },
    duration : {
        type: Number,
        required: true
    },
    order : {
        type : Number,
        required : true
    },
    course : {
        type: mongoose.Schema.Types.ObjectId,
        ref: "courseModel",
        required: true
    }
}, {
    timestamps: true
});

const lessonModel = mongoose.model("lessonModel", lessonSchema);

module.exports = lessonModel;