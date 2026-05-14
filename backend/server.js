const express = require("express");
const cors = require("cors");

const sequelize = require("./config/db");

const User = require("./models/User");
const Product = require("./models/Product");
const Order = require("./models/Order");

const app = express();

app.use(cors());
app.use(express.json());

sequelize.authenticate()
.then(() => {
    console.log("MySQL Connected");
})
.catch((err) => {
    console.log(err);
});

sequelize.sync({ alter: true })
.then(() => {
    console.log("Tables Created");
});

app.get("/", (req, res) => {
    res.send("Server Running");
});

app.use("/api/users", require("./routes/userRoutes"));

app.use("/api/products", require("./routes/productRoutes"));

app.use("/api/orders", require("./routes/orderRoutes"));

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});