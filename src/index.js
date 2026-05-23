const express = require("express");
const path = require("path");
const app = express();

const authRoute = require("./routes/authRoute");
const produkRoute = require("./routes/produkRoute");
const uploadRoute = require('./routes/uploadRoute');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/uploads", express.static(path.join(__dirname, "../uploads")));
app.use("/", authRoute);
app.use("/course", produkRoute);
app.use('/upload', uploadRoute);

app.get("/", (req, res) => {
  res.json({
    status: "success",
    message: "Edu Course API Berjalan :)",
  });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
});
