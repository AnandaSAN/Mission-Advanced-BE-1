const db = require("../config/database");
const bcrypt = require("bcrypt");
const { v4: uuidv4 } = require("uuid");
const sendMail = require("./mailController");

const register = (data) => {
  return new Promise(async (resolve, reject) => {
    const { fullname, username, email, password } = data;

    const hashPassword = await bcrypt.hash(password, 10);

    const token = uuidv4();

    const query = `INSERT INTO users (fullname, username, email, password, token) VALUES (?, ?, ?, ?, ?)`;

    db.query(
      query,
      [fullname, username, email, hashPassword, token],
      async (err, result) => {
        if (err) return reject(err);
        await sendMail(email, fullname, token);
        resolve({ id: result.insertId, fullname, username, email, token });
      },
    );
  });
};

const login = (data) => {
  return new Promise(async (resolve, reject) => {
    const { email, password } = data;

    const query = `SELECT * FROM users WHERE email = ?`;
    db.query(query, [email], async (err, results) => {
      if (err) return reject(err);

      if (results.length === 0) {
        return reject({
          statusCode: 400,
          message: "Email atau password salah",
        });
      }

      const user = results[0];

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return reject({
          statusCode: 400,
          message: "Email atau password salah",
        });
      }

      resolve(user);
    });
  });
};

const verifyEmail = (token) => {
  return new Promise((resolve, reject) => {
    const query = "SELECT * FROM users WHERE token = ?";
    db.query(query, [token], (err, results) => {
      if (err) return reject(err);

      if (results.length === 0) {
        return reject({
          statusCode: 400,
          message: "Invalid Verification Token",
        });
      }

      const updateQuery = "UPDATE users SET token = NULL WHERE token = ?";
      db.query(updateQuery, [token], (updateErr) => {
        if (updateErr) return reject(updateErr);
        resolve({ message: "Email Verified Successfully" });
      });
    });
  });
};

module.exports = { register, login, verifyEmail };
