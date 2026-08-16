const jwt = require("jsonwebtoken");

async function authStudent(req, res, next) {
    const token = req.cookies.token;
    
    if(!token){
        return res.status(401).json({
            message : "Unauthorized"
        });
    }

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        if(decoded.role !== "student"){
            res.status(403).json({message : "You don't have access"});
        }

        req.user = decoded;

        next()
    }
    catch(error){
        console.log(error);

        res.status(401).json({
            message : "Unauthorized"
        });
    }
}

async function authInstructor(req, res, next){

    const token = req.cookies.token;

    if(!token){
        res.status(401).json({
            message : "Unauthorized"
        });
    }

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        if(decoded.role !== "instructor"){
            return res.status(403).json({
                message : "You don't have access"
            });
        }

        req.user = decoded;

        next();
    }
    catch(err){

        console.log(err);
        res.status(401).json({
            message : "Unauthorized"
        });

    }
}
module.exports = {authStudent, authInstructor};