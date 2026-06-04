import express from 'express';
import { Product } from '../models/Product.js';

const router = express.Router();

// @route   GET api/products
// @desc    Get all products
router.get('/', async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    console.error('Fetch products error:', error);
    res.status(500).json({ message: 'Server error retrieving products.' });
  }
});

// @route   GET api/products/:id
// @desc    Get single product by custom id field (e.g. 'f1') or mongoId
router.get('/:id', async (req, res) => {
  try {
    let product = await Product.findOne({ id: req.params.id });
    if (!product) {
      // Fallback to checking Mongo Object ID
      if (req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
        product = await Product.findById(req.params.id);
      }
    }

    if (!product) {
      return res.status(404).json({ message: 'Product not found.' });
    }

    res.json(product);
  } catch (error) {
    console.error('Fetch product error:', error);
    res.status(500).json({ message: 'Server error retrieving product.' });
  }
});

// @route   POST api/products
// @desc    Create a new product
router.post('/', async (req, res) => {
  try {
    const { id, category, name, price, rating, isNew, image, image2, image3, video, tags, description } = req.body;

    if (!id || !category || !name || !price || !image) {
      return res.status(400).json({ message: 'Please provide id, category, name, price, and image.' });
    }

    // Check if ID is unique
    const existing = await Product.findOne({ id });
    if (existing) {
      return res.status(400).json({ message: `Product with custom ID '${id}' already exists.` });
    }

    const newProduct = new Product({
      id,
      category,
      name,
      price,
      rating: rating || 4.5,
      isNew: isNew || false,
      image,
      image2: image2 || '',
      image3: image3 || '',
      video: video || '',
      tags: tags || [],
      description: description || '',
    });

    const savedProduct = await newProduct.save();
    res.status(201).json(savedProduct);
  } catch (error) {
    console.error('Create product error:', error);
    res.status(500).json({ message: 'Server error creating product.' });
  }
});

// @route   PUT api/products/:id
// @desc    Update an existing product
router.put('/:id', async (req, res) => {
  try {
    const { category, name, price, rating, isNew, image, image2, image3, video, tags, description } = req.body;

    let product = await Product.findOne({ id: req.params.id });
    if (!product && req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
      product = await Product.findById(req.params.id);
    }

    if (!product) {
      return res.status(404).json({ message: 'Product not found.' });
    }

    if (category) product.category = category;
    if (name) product.name = name;
    if (price !== undefined) product.price = Number(price);
    if (rating !== undefined) product.rating = Number(rating);
    if (isNew !== undefined) product.isNew = isNew;
    if (image) product.image = image;
    if (image2 !== undefined) product.image2 = image2;
    if (image3 !== undefined) product.image3 = image3;
    if (video !== undefined) product.video = video;
    if (tags) product.tags = tags;
    if (description !== undefined) product.description = description;

    const updatedProduct = await product.save();
    res.json(updatedProduct);
  } catch (error) {
    console.error('Update product error:', error);
    res.status(500).json({ message: 'Server error updating product.' });
  }
});

// @route   DELETE api/products/:id
// @desc    Delete a product
router.delete('/:id', async (req, res) => {
  try {
    let product = await Product.findOneAndDelete({ id: req.params.id });
    if (!product && req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
      product = await Product.findByIdAndDelete(req.params.id);
    }

    if (!product) {
      return res.status(404).json({ message: 'Product not found.' });
    }

    res.json({ message: 'Product deleted successfully.' });
  } catch (error) {
    console.error('Delete product error:', error);
    res.status(500).json({ message: 'Server error deleting product.' });
  }
});

export default router;
