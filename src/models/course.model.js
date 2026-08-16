const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
    title : {
        type : String, 
        required : true
    }, 
    description : {
        type : String,
        required : true
    },
    thumbnail : {
        type : String,
        required : true
    },
    instructor : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "userModel",
        required : true
    }, 
    category : {
        type : String,
        required : true
    }, 
    level : {
        type : String,
        enum : ["Beginner","Intermediate","Advanced"],
        default : "Beginner"
    },
    price : {
        type : Number,
        required : true
    },
    isPublished : {
        type : Boolean,
        default : false
    }
}, {
    timestamps : true
});

const courseModel = mongoose.model("courseModel", courseSchema);

module.exports = courseModel;