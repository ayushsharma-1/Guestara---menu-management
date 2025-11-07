const express = require('express');
const router = express.Router();
const Category = require('../models/Category');

// Create a new category
router.post('/', async (req, res) => {
  const { name, image, description, taxApplicability, tax, taxType } = req.body;

  const category = new Category({
    name,
    image,
    description,
    taxApplicability,
    tax: taxApplicability ? tax : 0,
    taxType
  });

  const savedCategory = await category.save();
  res.status(201).json(savedCategory);
});

// Get all categories
router.get('/', async (req, res) => {
  const categories = await Category.find();
  res.json(categories);
});

// Get category by ID or name
router.get('/:identifier', async (req, res) => {
  const { identifier } = req.params;
  
  // Check if identifier is a valid ObjectId
  let category;
  if (identifier.match(/^[0-9a-fA-F]{24}$/)) {
    category = await Category.findById(identifier);
  } else {
    category = await Category.findOne({ name: identifier });
  }

  if (!category) {
    return res.status(404).json({ message: 'Category not found' });
  }

  res.json(category);
});

// Edit category
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const updates = req.body;

  const category = await Category.findByIdAndUpdate(id, updates, { new: true });

  if (!category) {
    return res.status(404).json({ message: 'Category not found' });
  }

  res.json(category);
});

module.exports = router;
