import product from '../models/productModel.js';
const createProduct = async (req, res) => {
   
try {    
     const productData=new product(req.body);
    if(!productData){
     res.status(404).json({ message: 'Product name is required' });
}

await productData.save();

res.status(200).json({ message: 'Product created successfully'});
} catch (error) {
    res.status(500).json({ message: 'Error creating product', error: error.message });
    return;
}



};
export const getAllProducts = async (req, res) => {
    product.find()
    try {
        const productData = await product.find();
        if(!productData){
            res.status(404).json({ message: 'No products found' });
        }
        res.status(200).json(productData);
    } catch (error) {
        res.status(500).json({ error: error});
    }
};

export default createProduct;
 export const updateProduct = async (req, res) => {
    try {
        const  id  = req.params.id;
        const productExits = await product.findById(id);
        if (!productExits) {
             res.status(404).json({ message: 'Product not found' });
        }
        const updateData = await product.findByIdAndUpdate(id, req.body, { new: true });
        res.status(200).json(updateData);
    } catch (error) {
        res.status(500).json({ error: error });
    }
};
 export const deleteProduct = async (req, res) => {
    try {
        const  id  = req.params.id;
        const productExits = await product.findById(id);
        if (!productExits) {
             res.status(404).json({ message: 'Product not found' });
        }
        const deleteData = await product.findByIdAndDelete(id, req.body, { new: true });
        res.status(200).json(deleteData);
    } catch (error) {
        res.status(500).json({ error: error });
    }
};


