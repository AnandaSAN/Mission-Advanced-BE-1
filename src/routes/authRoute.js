const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const jwt = require("jsonwebtoken");
const SECRET_KEY = "educourse_secret_key_2026";

router.post("/register", async (req, res) => {
  try {
    const { fullname, username, email, password } = req.body;

    if (!fullname || !username || !email || !password) {
      return res.status(400).json({
        status: "error",
        message: "Semua field wajib diisi",
      });
    }

    const newUser = await userController.register({
      fullname,
      username,
      email,
      password,
    });

    res.status(201).json({
      status: "success",
      message: "Registrasi berhasil!",
      data: newUser,
    });
  } catch (err) {
    if (err.code === "ER_DUP_ENTRY") {
      return res.status(400).json({
        status: "error",
        message: "Email atau username sudah digunakan",
      });
    }
    res.status(500).json({ status: "error", message: err.message });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        status: "error",
        message: "Email dan password wajib diisi",
      });
    }

    const user = await userController.login({ email, password });

    const token = jwt.sign(
      { id: user.id, email: user.email, username: user.username },
      SECRET_KEY,
      {
        expiresIn: "24h",
      },
    );

    res.status(200).json({
      status: "success",
      message: "Login berhasil",
      data: {
        id: user.id,
        fullname: user.fullname,
        username: user.username,
        email: user.email,
        token,
      },
    });
  } catch (err) {
    const statusCode = err.statusCode || 500;
    res.status(statusCode).json({ status: "error", message: err.message });
  }
});

router.get("/verify-email", async (req, res) => {
  try {
    const { token } = req.query;

    if (!token) {
      return res.status(400).json({
        status: "error",
        message: "Token tidak ditemukan",
      });
    }

    const result = await userController.verifyEmail(token);
    res.status(200).json({ status: "success", message: result.message });
  } catch (err) {
    const statusCode = err.statusCode || 500;
    res.status(statusCode).json({ status: "error", message: err.message });
  }
});

module.exports = router;
