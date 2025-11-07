const express = require('express');
const router = express.Router();
const SubCategory = require('../models/SubCategory');
const Category = require('../models/Category');

// Create a new subcategory
router.post('/', async (req, res) => {
  const { name, image, description, taxApplicability, tax, categoryId } = req.body;

  // Get parent category to inherit tax details if not provided
  const category = await Category.findById(categoryId);
  if (!category) {
    return res.status(404).json({ message: 'Category not found' });
  }

  const subCategory = new SubCategory({
    name,
    image,
    description,
    taxApplicability: taxApplicability !== undefined ? taxApplicability : category.taxApplicability,
    tax: tax !== undefined ? tax : category.tax,
    categoryId
  });

  const savedSubCategory = await subCategory.save();
  res.status(201).json(savedSubCategory);
});

// Get all subcategories
router.get('/', async (req, res) => {
  const subCategories = await SubCategory.find().populate('categoryId');
  res.json(subCategories);
});

// Get all subcategories under a specific category
router.get('/category/:categoryId', async (req, res) => {
  const { categoryId } = req.params;
  const subCategories = await SubCategory.find({ categoryId }).populate('categoryId');
  res.json(subCategories);
});

// Get subcategory by ID or name
router.get('/:identifier', async (req, res) => {
  const { identifier } = req.params;
  
  let subCategory;
  if (identifier.match(/^[0-9a-fA-F]{24}$/)) {
    subCategory = await SubCategory.findById(identifier).populate('categoryId');
  } else {
    subCategory = await SubCategory.findOne({ name: identifier }).populate('categoryId');
  }

  if (!subCategory) {
    return res.status(404).json({ message: 'SubCategory not found' });
  }

  res.json(subCategory);
});

// Edit subcategory
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const updates = req.body;

  const subCategory = await SubCategory.findByIdAndUpdate(id, updates, { new: true });

  if (!subCategory) {
    return res.status(404).json({ message: 'SubCategory not found' });
  }

  res.json(subCategory);
});

module.exports = router;
