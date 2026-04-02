const User = require("../models/User");

// create
const makeUser = async (req, res, next) => {
    try {
        const data = await User.create(req.body);
        res.json(data);
    } catch (e) {
        next(e);
    }
};

// get all
const grabUsers = async (req, res) => {
    const data = await User.find();
    res.json(data);
};

// get one
const oneUser = async (req, res) => {
    const data = await User.findById(req.params.id);
    res.json(data);
};

// update
const changeUser = async (req, res) => {
    const data = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(data);
};

// delete
const killUser = async (req, res) => {
    await User.findByIdAndDelete(req.params.id);
    res.json({ msg: "gone" });
};

module.exports = { makeUser, grabUsers, oneUser, changeUser, killUser };
