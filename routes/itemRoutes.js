const express = require('express');
const router = express.Router();
const Item = require('../models/Item');

// Create a new item
router.post('/', async (req, res) => {
  const { name, image, description, taxApplicability, tax, baseAmount, discount, categoryId, subCategoryId } = req.body;

  // Calculate total amount
  const totalAmount = baseAmount - (discount || 0);

  const item = new Item({
    name,
    image,
    description,
    taxApplicability,
    tax: taxApplicability ? tax : 0,
    baseAmount,
    discount: discount || 0,
    totalAmount,
    categoryId,
    subCategoryId
  });

  const savedItem = await item.save();
  res.status(201).json(savedItem);
});

// Get all items
router.get('/', async (req, res) => {
  const items = await Item.find().populate('categoryId').populate('subCategoryId');
  res.json(items);
});

// Get all items under a category
router.get('/category/:categoryId', async (req, res) => {
  const { categoryId } = req.params;
  const items = await Item.find({ categoryId }).populate('categoryId').populate('subCategoryId');
  res.json(items);
});

// Get all items under a subcategory
router.get('/subcategory/:subCategoryId', async (req, res) => {
  const { subCategoryId } = req.params;
  const items = await Item.find({ subCategoryId }).populate('categoryId').populate('subCategoryId');
  res.json(items);
});

// Search items by name
router.get('/search/:name', async (req, res) => {
  const { name } = req.params;
  const items = await Item.find({ 
    name: { $regex: name, $options: 'i' } 
  }).populate('categoryId').populate('subCategoryId');
  res.json(items);
});

// Get item by ID or name
router.get('/:identifier', async (req, res) => {
  const { identifier } = req.params;
  
  let item;
  if (identifier.match(/^[0-9a-fA-F]{24}$/)) {
    item = await Item.findById(identifier).populate('categoryId').populate('subCategoryId');
  } else {
    item = await Item.findOne({ name: identifier }).populate('categoryId').populate('subCategoryId');
  }

  if (!item) {
    return res.status(404).json({ message: 'Item not found' });
  }

  res.json(item);
});

// Edit item
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const updates = req.body;

  // Recalculate total amount if baseAmount or discount is updated
  if (updates.baseAmount !== undefined || updates.discount !== undefined) {
    const item = await Item.findById(id);
    const baseAmount = updates.baseAmount !== undefined ? updates.baseAmount : item.baseAmount;
    const discount = updates.discount !== undefined ? updates.discount : item.discount;
    updates.totalAmount = baseAmount - discount;
  }

  const item = await Item.findByIdAndUpdate(id, updates, { new: true });

  if (!item) {
    return res.status(404).json({ message: 'Item not found' });
  }

  res.json(item);
});

module.exports = router;
