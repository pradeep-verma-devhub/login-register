const mongoose = require("mongoose");

const connection = mongoose.connect(process.env.MONGO_DB, {
})
    .then(() => {
        console.log("MongoDB connected");
    })
    .catch((err) => {
        console.log(err);
    });



module.exports = connection;