import mongoose from "mongoose";

const productSchema = mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number },
  quantity: { type: Number }

});

const Product = mongoose.model('Product', productSchema);

export default Product;
