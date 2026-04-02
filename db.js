const mongoose = require("mongoose");

const connectDb = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("db ok");
    } catch (e) {
        console.log("db fail");
    }
};

module.exports = connectDb;
