require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());
const authRoutes = require('./routes/auth');
const bookRoutes = require('./routes/books');
const reviewRoutes = require('./routes/reviews');
app.use('/api/auth', authRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/reviews', reviewRoutes);
const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/book_review',{useNewUrlParser:true,useUnifiedTopology:true})
  .then(()=>{
    console.log('Connected to MongoDB');
    app.listen(PORT, ()=> console.log('Server running on', PORT));
  }).catch(err=>{ console.error(err); process.exit(1); });
