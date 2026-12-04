import Product from '../models/Product.js';
export async function seedProducts() {
  if (await Product.countDocuments() > 0) return;
  await Product.insertMany([
    {name:'Wireless Headphones',description:'Comfortable wireless headphones with clear sound and a long-lasting battery.',price:2499,category:'Electronics',imageUrl:'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900'},
    {name:'Everyday Backpack',description:'A durable backpack for work, college and travel.',price:1599,category:'Accessories',imageUrl:'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900'},
    {name:'Classic Wristwatch',description:'A minimal everyday watch with a timeless design.',price:3299,category:'Accessories',imageUrl:'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900'},
    {name:'Running Shoes',description:'Lightweight shoes for daily training and weekend walks.',price:2799,category:'Fashion',imageUrl:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900'},
    {name:'Desk Lamp',description:'An adjustable lamp for a comfortable study or work setup.',price:999,category:'Home',imageUrl:'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900'},
    {name:'Ceramic Coffee Mug',description:'A simple ceramic mug for your daily coffee or tea.',price:499,category:'Home',imageUrl:'https://images.unsplash.com/photo-1514228742587-6b1558f0034d?w=900'}
  ]);
  console.log('Sample products added');
}
