import Category from "../model/category.model.js";
import Product from "../model/product.model.js"; 

const createProduct = async (productData) => {
    try{
        const category = productData?.category; 
        if(!Array.isArray(category) || category.length === 0){
            throw new Error('Invalid category ID');    
        }

        // Validate product name uniqueness explicitly for friendly error response
        const existingProduct = await Product.findOne({ name: productData.name });
        if (existingProduct) {
            throw new Error('Product name already exists');
        }

        // Validate all category IDs actually exist in the Category collection
        const categoryCount = await Category.countDocuments({ _id: { $in: category } });
        if (categoryCount !== category.length) {
            throw new Error('One or more category IDs are invalid or do not exist');
        }

        const product = await Product.create(productData);
        return product;
    }catch(error){
        throw new Error(error.message.startsWith('Error creating product') ? error.message : 'Error creating product: ' + error.message);
    }
}

const getProducts = async (filter) => {
  try {
    const { keyword, limit = 10, categories } = filter;
    const page = filter.page ? filter.page : 1;
    const order = filter.sortOrder === 'asc' ? 1 : -1;
    const sortBy = filter.sortBy ? filter.sortBy : 'createdAt';

    const query = {status: 'Active'};

    if (keyword) {
      query.name = { $regex: keyword, $options: "i" };
    }

    if (categories) {
      query.category = { $in: categories.split(",") };
    }

    const products = await Product.find(query).populate("category")
                           .sort({ [sortBy]: order })
                           .skip((page - 1) * limit).limit(limit * 1);  

    const total = await Product.countDocuments(query);

    return {
      results: products,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.ceil(total / limit),
      totalResults: total,
    };
  } catch (error) {
    throw new Error("Error fetching products: " + error.message);
  }
};

const deleteProduct = async (productId) => {
  try {
    const product = await Product.findById(productId);
    if (!product) {
      throw new Error("Product not found");
    }
    if (product.status === "Inactive") {
      throw new Error("Product is already deleted");
    }
    product.status = "Inactive";
    await product.save();
    return product;
  } catch (error) {
    throw new Error("Error deleting product: " + error.message);
  }
};

export default {
    createProduct, 
    getProducts,
    deleteProduct
}
