import { Router } from 'express';
import mongoose from 'mongoose';
import Product from '../models/Product.js';
const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const filter = { active: true };
    if (req.query.q) filter.$or = [
      { name: { $regex: req.query.q, $options: 'i' } },
      { category: { $regex: req.query.q, $options: 'i' } }
    ];
    if (req.query.category) filter.category = req.query.category;
    res.json(await Product.find(filter).sort({ createdAt: -1 }).limit(100));
  } catch (e) { next(e); }
});
router.get('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({message:'Invalid product id'});
    const product = await Product.findById(req.params.id);
    if (!product || !product.active) return res.status(404).json({message:'Product not found'});
    res.json(product);
  } catch (e) { next(e); }
});
// Demo admin endpoints: protect these with authentication before public deployment.
router.post('/', async (req, res, next) => {
  try {
    const { name, description, price, category, imageUrl } = req.body;
    if (!name || !category || !Number.isFinite(Number(price)) || Number(price) <= 0)
      return res.status(400).json({message:'Name, category and a positive price are required'});
    res.status(201).json(await Product.create({name, description, price:Number(price), category, imageUrl}));
  } catch (e) { next(e); }
});
router.put('/:id', async (req, res, next) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {new:true, runValidators:true});
    if (!product) return res.status(404).json({message:'Product not found'});
    res.json(product);
  } catch (e) { next(e); }
});
router.delete('/:id', async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({message:'Product not found'});
    res.json({message:'Product deleted'});
  } catch (e) { next(e); }
});
export default router;
