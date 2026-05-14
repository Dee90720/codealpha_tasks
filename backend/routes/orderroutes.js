const express = require("express");

const Order = require("../models/Order");

const auth = require("../middleware/auth");

const router = express.Router();


// PLACE ORDER

router.post("/", auth, async (req, res) => {

    try {

        const order = await Order.create({

            userId: req.user.id,

            items: req.body.items,

            total: req.body.total
        });

        res.json({
            message: "Order Placed",
            order
        });

    } catch(error){

        console.log(error);

        res.status(500).json({
            message: "Server Error"
        });
    }
});

module.exports = router;