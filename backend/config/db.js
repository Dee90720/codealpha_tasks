const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
    "ecommerce",     // database name
    "root",          // mysql username
    "Narayanareddy@12345678",       // mysql password
    {
        host: "localhost",
        dialect: "mysql"
    }
);

module.exports = sequelize;