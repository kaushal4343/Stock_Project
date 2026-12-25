const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

const authRoutes = require("./routes/auth");
const stockRoutes = require("./routes/stock");

dotenv.config();

const app = express();


// ================= MIDDLEWARE =================

app.use(cors());
app.use(express.json());


// ================= MONGODB =================

mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected");
    })
    .catch((error) => {
        console.log("MongoDB Error:", error.message);
    });


// ================= ROUTES =================

app.use("/api/auth", authRoutes);
app.use("/api/stock", stockRoutes);


// ================= TEST =================

app.get("/", (req, res) => {
    res.send("Stock Manager Backend Running");
});


// ================= SERVER =================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});