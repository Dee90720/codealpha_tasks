const express = require("express");

const Product = require("../models/Product");

const router = express.Router();


// GET ALL PRODUCTS

router.get("/", async (req, res) => {

    try {

        const products = await Product.findAll();

        res.json(products);

    } catch(error){

        console.log(error);

        res.status(500).json({
            message: "Server Error"
        });
    }
});


// GET SINGLE PRODUCT

router.get("/:id", async (req, res) => {

    try {

        const product = await Product.findByPk(req.params.id);

        res.json(product);

    } catch(error){

        console.log(error);

        res.status(500).json({
            message: "Server Error"
        });
    }
});


// ADD PRODUCT

router.post("/", async (req, res) => {

    try {

        const product = await Product.create(req.body);

        res.json(product);

    } catch(error){

        console.log(error);

        res.status(500).json({
            message: "Server Error"
        });
    }
});

module.exports = router;