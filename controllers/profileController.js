const profileModel = require("../models/profileModel");

async function getAllProfiles(req, res){
    const title = req.query.title;
    const profiles = await profileModel.getAllProfiles(title);
    res.status(200).json(profiles);
}

async function getProfileById(req, res, next){
    const id = Number(req.params.id);

    if(!Number.isInteger(id) || id <= 0){
        const error = new Error("Invalid profile ID");
        error.status = 400;
        return next(error);
    }

    const profile = await profileModel.getProfileById(id);

    if(!profile){
        const error = new Error("Profile not found");
        error.status = 404;
        return next(error);
    }

    res.status(200).json(profile);
}

async function createProfile(req, res){
    const newProfile = await profileModel.createProfile(req.body);
    res.status(201).json(newProfile);
}

async function updateProfile(req, res, next){
    const id = Number(req.params.id);

    if(!Number.isInteger(id) || id <= 0){
        const error = new Error("Invalid profile ID");
        error.status = 400;
        return next(error);
    }

    const updatedProfile = await profileModel.updateProfile(id, req.body);

    if(!updatedProfile){
        const error = new Error("Profile not found");
        error.status = 404;
        return next(error);
    }

    res.status(200).json(updatedProfile);
}

async function deleteProfile(req, res, next){
    const id = Number(req.params.id);

    if(!Number.isInteger(id) || id <= 0){
        const error = new Error("Invalid profile ID");
        error.status = 400;
        return next(error);
    }

    const deletedProfile = await profileModel.deleteProfile(id);

    if(!deletedProfile){
        const error = new Error("Profile not found");
        error.status = 404;
        return next(error);
    }

    res.status(204).end();
}

module.exports = {
    getAllProfiles,
    getProfileById,
    createProfile,
    updateProfile,
    deleteProfile
};