import mongoose from "mongoose";


const productSchema = new mongoose.Schema({
  name: { type: String, unique: true, required: true },
  description: { type: String },
  quantity: { type: Number, required: true, default: 0 },
  category: [
    {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category", 
        required: true 
    }
  ],
  status: {
    type: String, 
    enum: ["Active", "Inactive"], 
    default: "Active"
  }
}, { timestamps: true });

const Product = mongoose.model('Product', productSchema );

export default Product;