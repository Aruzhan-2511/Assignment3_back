function validateProfile(req, res, next){
    const { name, email, professional_title, bio } = req.body || {};

    if(
        typeof name !== "string" || !name.trim() ||
        typeof email !== "string" || !email.trim() ||
        typeof professional_title !== "string" || !professional_title.trim()
    ){
        const error = new Error("Name, email and professional_title are required");
        error.status = 400;
        return next(error);
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailRegex.test(email)){
        const error = new Error("Invalid email format");
        error.status = 400;
        return next(error);
    }

    if(bio !== undefined && bio !== null && typeof bio !== "string"){
        const error = new Error("Bio must be a string");
        error.status = 400;
        return next(error);
    }

    next();
}

module.exports = validateProfile;