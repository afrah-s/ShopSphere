import { Router } from 'express';
import mongoose from 'mongoose';
import Product from '../models/Product.js';
import Order from '../models/Order.js';
const router = Router();

router.post('/', async (req, res, next) => {
  try {
    const { customerName, email, address, items } = req.body;
    if (!customerName?.trim() || !email?.trim() || !address?.trim() || !Array.isArray(items) || !items.length)
      return res.status(400).json({message:'Name, email, address and at least one cart item are required'});
    const orderItems = [];
    let total = 0;
    for (const item of items) {
      if (!mongoose.isValidObjectId(item.productId) || !Number.isInteger(Number(item.quantity)) || Number(item.quantity) < 1)
        return res.status(400).json({message:'Invalid cart item'});
      const product = await Product.findOne({_id:item.productId, active:true});
      if (!product) return res.status(400).json({message:'A product in your cart is unavailable'});
      const quantity = Number(item.quantity);
      orderItems.push({productId:product._id, productName:product.name, unitPrice:product.price, quantity});
      total += product.price * quantity;
    }
    const order = await Order.create({customerName,email,address,items:orderItems,total:Number(total.toFixed(2))});
    res.status(201).json(order);
  } catch (e) { next(e); }
});
router.get('/', async (_req, res, next) => {
  try { res.json(await Order.find().sort({createdAt:-1}).limit(200)); } catch(e) { next(e); }
});
router.patch('/:id/status', async (req, res, next) => {
  try {
    const allowed = ['PLACED','PROCESSING','SHIPPED','DELIVERED','CANCELLED'];
    if (!allowed.includes(req.body.status)) return res.status(400).json({message:'Invalid order status'});
    const order = await Order.findByIdAndUpdate(req.params.id,{status:req.body.status},{new:true,runValidators:true});
    if (!order) return res.status(404).json({message:'Order not found'});
    res.json(order);
  } catch(e) { next(e); }
});
export default router;
