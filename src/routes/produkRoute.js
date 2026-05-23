const express        = require('express');
const router         = express.Router();
const produkController  = require('../controllers/produkController');
const authMiddleware = require('../middleware/authMiddleware');

router.get('/', authMiddleware.verifyToken, async (req, res) => {
  try {
    const { topic, sortBy, search } = req.query;
    const data = await produkController.getAllProduk({ topic, sortBy, search });
    res.status(200).json({
      status: 'success',
      message: 'Berhasil mengambil data produk',
      total: data.length,
      data
    });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
});

router.get('/:id', authMiddleware.verifyToken, async (req, res) => {
  try {
    const data = await produkController.getProdukById(req.params.id);
    if (!data) {
      return res.status(404).json({ status: 'error', message: 'Produk tidak ditemukan' });
    }
    res.status(200).json({ status: 'success', data });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
});

router.patch('/:id', authMiddleware.verifyToken, async (req, res) => {
  try {
    const result = await produkController.updateProduk(req.params.id, req.body);
    if (result.affectedRows === 0) {
      return res.status(404).json({ status: 'error', message: 'Produk tidak ditemukan' });
    }
    res.status(200).json({ status: 'success', message: 'Berhasil mengubah produk' });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
});

router.delete('/:id', authMiddleware.verifyToken, async (req, res) => {
  try {
    const result = await produkController.deleteProduk(req.params.id);
    if (result.affectedRows === 0) {
      return res.status(404).json({ status: 'error', message: 'Produk tidak ditemukan' });
    }
    res.status(200).json({ status: 'success', message: 'Berhasil menghapus produk' });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
});

router.post('/', authMiddleware.verifyToken, async (req, res) => {
  try {
    const result = await produkController.addProduk(req.body);
    res.status(201).json({
      status: 'success',
      message: 'Berhasil menambahkan produk',
      data: { id: result.insertId }
    });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
});

module.exports = router;