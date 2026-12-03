const express = require("express");
const router = express.Router();

const User = require("../models/User");

// GET USER DATA
router.get("/:id", async (req, res) => {

    try {

        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json(user);

    } catch (error) {

        res.status(400).json({
            message: "Invalid User ID"
        });

    }

});


// UPDATE USER NAME
router.put("/:id", async (req, res) => {

    try {

        const { name } = req.body;

        if (!name || !name.trim()) {
            return res.status(400).json({
                message: "Name is required"
            });
        }

        const user = await User.findByIdAndUpdate(
            req.params.id,
            { name: name.trim() },
            {
                returnDocument: "after",
                runValidators: true
            }
        );

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "User name updated successfully.",
            user: user
        });

    } catch (error) {

        res.status(400).json({
            message: "Unable to update user"
        });

    }

});

module.exports = router;