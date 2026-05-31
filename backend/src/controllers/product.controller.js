import productService from "../service/product.service.js";


const createProduct = async (req, res) => {
    try{
        const product = await productService.createProduct(req.body);
        return res.status(201).json(product);
    }catch(error){
        res.status(400).json({message: error.message});
    }
}

const getProducts = async (req, res) => {
  try {
    const result = await productService.getProducts(req.query);
    if (result.results.length === 0) {
      return res.status(404).json({message: "No products found"});
    }
    res.status(200).send(result)
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const product = await productService.deleteProduct(req.params.id);
    res.status(200).json({ message: "Product deleted successfully", product });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


export default {
    createProduct, 
    getProducts,
    deleteProduct
};