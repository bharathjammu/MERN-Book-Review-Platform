const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Book = require('../models/Book');
const Review = require('../models/Review');
// Create book
router.post('/', auth, async (req,res)=>{
  try{
    const {title,author,description,genre,year} = req.body;
    const book = new Book({title,author,description,genre,year,addedBy:req.user.id});
    await book.save();
    res.status(201).json(book);
  }catch(err){ console.error(err); res.status(500).json({message:'Server error'}); }
});
// Get books with pagination (5 per page)
router.get('/', async (req,res)=>{
  try{
    const page = parseInt(req.query.page) || 1;
    const limit = 5;
    const skip = (page-1)*limit;
    const total = await Book.countDocuments();
    const books = await Book.find().sort({createdAt:-1}).skip(skip).limit(limit).populate('addedBy','name');
    res.json({books, total, page, pages: Math.ceil(total/limit)});
  }catch(err){ console.error(err); res.status(500).json({message:'Server error'}); }
});
// Get book by id with reviews and average rating
router.get('/:id', async (req,res)=>{
  try{
    const book = await Book.findById(req.params.id).populate('addedBy','name');
    if(!book) return res.status(404).json({message:'Book not found'});
    const reviews = await Review.find({bookId:book.id}).populate('userId','name');
    const avg = reviews.length? (reviews.reduce((s,r)=>s+r.rating,0)/reviews.length).toFixed(2) : null;
    res.json({book, reviews, averageRating: avg});
  }catch(err){ console.error(err); res.status(500).json({message:'Server error'}); }
});
// Edit book (only creator)
router.put('/:id', auth, async (req,res)=>{
  try{
    const book = await Book.findById(req.params.id);
    if(!book) return res.status(404).json({message:'Book not found'});
    if(book.addedBy.toString() !== req.user.id) return res.status(403).json({message:'Unauthorized'});
    Object.assign(book, req.body);
    await book.save();
    res.json(book);
  }catch(err){ console.error(err); res.status(500).json({message:'Server error'}); }
});
// Delete book (only creator)
router.delete('/:id', auth, async (req,res)=>{
  try{
    const book = await Book.findById(req.params.id);
    if(!book) return res.status(404).json({message:'Book not found'});
    if(book.addedBy.toString() !== req.user.id) return res.status(403).json({message:'Unauthorized'});
    await book.remove();
    res.json({message:'Book deleted'});
  }catch(err){ console.error(err); res.status(500).json({message:'Server error'}); }
});
module.exports = router;
