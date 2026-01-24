import mongoose from "mongoose";


// Define the product schema as per requirements
const productSchema = mongoose.Schema({
    name: {type : String, required: true},
    quntity: {type : Number},
    price: {type : Number}
});

// Create and Product model and store it in a constant variable
const Product = mongoose.model("Product", productSchema);

// Export the model to be imported in other parts of the application
export default Product;