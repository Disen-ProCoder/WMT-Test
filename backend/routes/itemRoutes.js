const express = require('express');
const {
  createItem,
  deleteItem,
  getItemById,
  getItems,
  updateItem,
} = require('../controllers/itemController');

const router = express.Router();

router.get('/', getItems);
router.get('/:id', getItemById);
router.post('/', createItem);
router.put('/:id', updateItem);
router.delete('/:id', deleteItem);

module.exports = router;
