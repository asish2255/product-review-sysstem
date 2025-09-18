// schema.js
const mongoose = require('mongoose');
const { Schema } = mongoose;


const reviewSchema = new Schema({
  reviewerName: {
    type: String,
    required: [true, 'Reviewer name is required']
  },
  rating: {
    type: Number,
    required: [true, 'Rating is required'],
    min: [1, 'Rating must be at least 1'],
    max: [5, 'Rating cannot exceed 5']
  },
  comment: {
    type: String,
    trim: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  product: {
    type: Schema.Types.ObjectId,
    ref: 'Product',
    required: [true, 'Associated product is required']
  }
}, {
  // optional: include timestamps if you want createdAt/updatedAt for review (createdAt already used)
  // timestamps: true
});


const productSchema = new Schema({
  name: {
    type: String,
    required: [true, 'Product name is required'],
    trim: true
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: {
      values: ['electronics', 'fashion', 'home', 'books'],
      message: 'Category must be one of: electronics, fashion, home, books'
    }
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: [1, 'Price must be at least INR 1']
  },
  inStock: {
    type: Boolean,
    default: true
  },
  releaseDate: {
    type: Date
  },
  reviews: [{
    type: Schema.Types.ObjectId,
    ref: 'Review'
  }]
}, {
  timestamps: true // helpful to track createdAt/updatedAt for products
});

/**
 * Models
 */
const Product = mongoose.model('Product', productSchema);
const Review = mongoose.model('Review', reviewSchema);

module.exports = { Product, Review };
