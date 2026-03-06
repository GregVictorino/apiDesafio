const express = require("express");
const morgan = require("morgan");
const orderRoutes = require("./routes/orderRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(morgan("dev"));
app.use(express.json());
app.use(orderRoutes);
app.use(errorHandler);

module.exports = app;
