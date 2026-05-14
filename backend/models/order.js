const { DataTypes } = require("sequelize");

const sequelize = require("../config/db");

const Order = sequelize.define("Order", {

    userId: {
        type: DataTypes.INTEGER
    },

    items: {
        type: DataTypes.TEXT
    },

    total: {
        type: DataTypes.INTEGER
    }
});

module.exports = Order;