const { DataTypes } = require("sequelize");

const sequelize = require("../config/db");

const Product = sequelize.define("Product", {

    name: {
        type: DataTypes.STRING
    },

    price: {
        type: DataTypes.INTEGER
    },

    image: {
        type: DataTypes.STRING
    },

    description: {
        type: DataTypes.TEXT
    }
});

module.exports = Product;