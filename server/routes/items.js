const express = require('express');
const router = express.Router();
const itemController = require('../controllers/itemController');

// POST /api/items - Create new item
router.post('/', itemController.createItem);

// GET /api/items - Get all available items
router.get('/', itemController.getItems);

// PATCH /api/items/:id/sold - Mark item as sold
router.patch('/:id/sold', itemController.markItemAsSold);

module.exports = router;
