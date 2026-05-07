const express = require("express");
require("dotenv").config();
const router = require("./routes/user.routes.js");
const connection = require("./db/db.js");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/", router);
app.use("/api", router);

app.listen(process.env.PORT, () => {
    console.log(`Server is running on port http://localhost:${process.env.PORT}`);
});