import connectDB from "../db/conn.js";
import Category from "../model/category.model.js";

const categories = [
  { name: "Electronics" },
  { name: "Clothing" },
  { name: "Books" },
  { name: "Home Appliances" },
];

const seedCategories = async () => {
  await connectDB();
  try {
    await Category.deleteMany();
    await Category.insertMany(categories);
    console.log("Categories inserted successfully");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedCategories();
