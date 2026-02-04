import Product from "../models/prodectModel.js";

export const createProduct = async(req, res) => {
   
   try {
      const productData = new Product(req.body);
         if (!productData) {
              res.status(404).json({ massage: "Product data is missing" });
           }
      
            await productData.save();
         
            res.status(200).json({ message: "Product created successfully"});
      } catch (error) {
         res.status(500).json({ error: error });
      }
};

export const getAll = async(req, res) => {
   try {
      const productData = await Product.find();
      if (!productData) {
         res.status(404).json({ massage: "No product data found" });
      }

      res.status(200).json( {productData} );
   } catch (error) {
      res.status(500).json({ error: error });
   }
};

export const updateProdect = async(req, res) => {
   try {
      const id = req.params.id;
      const productExist = await Product.findById(id);

      if (!productExist) {
         res.status(404).json({massage:"product not found"})
      }

      const updateData = await Product.findByIdAndUpdate(id, req.body, { new: true });
      res.status(200).json(updateData)

   } catch (error) {
      res.status(500).json({error: error})
   }
};

export const deleteProdect = async(req, res) => {
   try {
      const id = req.params.id;
      const productExist = await Product.findById(id);

      if (!productExist) {
         res.status(404).json({massage:"product not found"})
      }

      const deleteData = await Product.findByIdAndDelete(id, req.body, { new: true });
      res.status(200).json({message: "Deleted Successfully..."}, deleteDate)

   } catch (error) {
      res.status(500).json({error: error})
   }
};