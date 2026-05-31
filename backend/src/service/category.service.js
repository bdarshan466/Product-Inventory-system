import Category from "../model/category.model.js";

const getCategories = async () => {
  try {
    const categories = await Category.find({}).sort({ name: 1 });
    return categories;
  } catch (error) {
    throw new Error("Error fetching categories: " + error.message);
  }
};

export default {
  getCategories,
};
