import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  category: {
    type: String,
    required: true,
    trim: true,
  },
  name: {
    type: String,
    required: true,
    trim: true,
  },
  price: {
    type: Number,
    required: true,
  },
  rating: {
    type: Number,
    default: 4.5,
  },
  isNew: {
    type: Boolean,
    default: false,
  },
  image: {
    type: String,
    required: true,
  },
  image2: {
    type: String,
    default: '',
  },
  image3: {
    type: String,
    default: '',
  },
  video: {
    type: String,
    default: '',
  },
  tags: {
    type: [String],
    default: [],
  },
  description: {
    type: String,
    default: '',
  },
}, {
  timestamps: true,
  suppressReservedKeysWarning: true,
});

export const Product = mongoose.model('Product', productSchema);
export default Product;
