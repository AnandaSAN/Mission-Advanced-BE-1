const db = require("../config/database");

const getAllProduk = ({ topic, sortBy, search } = {}) => {
  return new Promise((resolve, reject) => {
    let query = `
      SELECT p.*, k.nama_kategori, t.nama_tutor
      FROM produk p
      LEFT JOIN kategori k ON p.kategori_id = k.id
      LEFT JOIN tutor t    ON p.tutor_id    = t.id
    `;
    const params = [];
    const conditions = [];

    if (topic) {
      conditions.push("k.nama_kategori = ?");
      params.push(topic);
    }

    if (search) {
      conditions.push("p.judul LIKE ?");
      params.push(`%${search}%`);
    }

    if (conditions.length > 0) {
      query += " WHERE " + conditions.join(" AND ");
    }

    const allowedSort = ["harga", "judul", "created_at"];
    if (sortBy && allowedSort.includes(sortBy)) {
      query += ` ORDER BY p.${sortBy} ASC`;
    } else {
      query += " ORDER BY p.created_at DESC";
    }

    db.query(query, params, (err, results) => {
      if (err) return reject(err);
      resolve(results);
    });
  });
};

// GET BY ID
const getProdukById = (id) => {
  return new Promise((resolve, reject) => {
    const query = `
      SELECT p.*, k.nama_kategori, t.nama_tutor
      FROM produk p
      LEFT JOIN kategori k ON p.kategori_id = k.id
      LEFT JOIN tutor t    ON p.tutor_id    = t.id
      WHERE p.id = ?
    `;
    db.query(query, [id], (err, results) => {
      if (err) return reject(err);
      resolve(results[0]);
    });
  });
};

// UPDATE
const updateProduk = (id, data) => {
  return new Promise((resolve, reject) => {
    const { judul, deskripsi, harga, foto, tutor_id, kategori_id } = data;
    const query = `
      UPDATE produk
      SET judul=?, deskripsi=?, harga=?, foto=?, tutor_id=?, kategori_id=?, updated_at=NOW()
      WHERE id=?
    `;
    db.query(
      query,
      [judul, deskripsi, harga, foto, tutor_id, kategori_id, id],
      (err, result) => {
        if (err) return reject(err);
        resolve(result);
      },
    );
  });
};

// DELETE
const deleteProduk = (id) => {
  return new Promise((resolve, reject) => {
    db.query("DELETE FROM produk WHERE id=?", [id], (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
  });
};

// INSERT
const addProduk = (data) => {
  return new Promise((resolve, reject) => {
    const { judul, deskripsi, harga, foto, tutor_id, kategori_id } = data;
    const query = `
      INSERT INTO produk (judul, deskripsi, harga, foto, tutor_id, kategori_id, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, NOW(), NOW())
    `;
    db.query(
      query,
      [judul, deskripsi, harga, foto, tutor_id, kategori_id],
      (err, result) => {
        if (err) return reject(err);
        resolve(result);
      },
    );
  });
};

module.exports = {
  getAllProduk,
  getProdukById,
  updateProduk,
  deleteProduk,
  addProduk,
};
