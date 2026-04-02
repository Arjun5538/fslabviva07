const express = require("express");
const connectDb = require("./config/db");
const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(express.json());

connectDb();

app.use("/api/users", userRoutes);

// basic error middleware
app.use((err, req, res, next) => {
    res.status(500).json({ msg: "something broke", err: err.message });
});

app.listen(5000, () => console.log("running on 5000"));
