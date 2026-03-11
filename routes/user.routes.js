const express = require("express");
const router = express.Router();
const User = require("../models/User");


// CREATE
router.post("/", async (req, res) => {
    const user = new User(req.body);
    await user.save();
    res.json(user);
});


// GET ALL (query username includes)
router.get("/", async (req, res) => {

    let filter = { isDeleted: false };

    if (req.query.username) {
        filter.username = {
            $regex: req.query.username,
            $options: "i"
        }
    }

    const users = await User.find(filter).populate("role");
    res.json(users);
});


// GET BY ID
router.get("/:id", async (req, res) => {

    const user = await User.findById(req.params.id)
        .populate("role");

    res.json(user);
});


// UPDATE
router.put("/:id", async (req, res) => {

    const user = await User.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    res.json(user);
});


// DELETE SOFT
router.delete("/:id", async (req, res) => {

    const user = await User.findByIdAndUpdate(
        req.params.id,
        { isDeleted: true },
        { new: true }
    );

    res.json(user);
});
router.post("/enable", async (req, res) => {

    const { email, username } = req.body;

    const user = await User.findOne({
        email: email,
        username: username
    });

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    user.status = true;
    await user.save();

    res.json(user);
});
router.post("/disable", async (req, res) => {

    const { email, username } = req.body;

    const user = await User.findOne({
        email: email,
        username: username
    });

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    user.status = false;
    await user.save();

    res.json(user);
}); router.post("/disable", async (req, res) => {

    const { email, username } = req.body;

    const user = await User.findOne({
        email: email,
        username: username
    });

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    user.status = false;
    await user.save();

    res.json(user);
});
router.get("/roles/:id/users", async (req, res) => {

    const users = await User.find({
        role: req.params.id,
        isDeleted: false
    }).populate("role");

    res.json(users);
});
module.exports = router;