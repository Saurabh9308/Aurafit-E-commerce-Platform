// product.controller.js
import { Product } from "../models/productModel.js"; // Ensure this import is correct

export const createProduct = async (req, res) => {
  const body = req.body;

  const requiredFields = [
    "title",
    "description",
    "brand",
    "price",
    "discountedPrice",
    "category",
    "type",
    "stock",
    "size",
    "image",
  ];

  for (const field of requiredFields) {
    if (!body[field] && body[field] !== 0) {
      return res.status(400).json({
        success: false,

        message: `Missing required field: ${field}`,
      });
    }
  }

  try {
    const product = await Product.create({
      ...body,
    });

    return res.status(201).json({
      success: true,
      message: "Product created successfully.",

      product: product,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Product creation failed.",
      error: error.message,
    });
  }
};

// product.controller.js (Continuation)

export const updateProduct = async (req, res) => {
  try {
    const productId = req.params.id;
    const updates = req.body;

    let product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found for update.",
      });
    }

    product = await Product.findByIdAndUpdate(productId, updates, {
      new: true,
      runValidators: true,
      useFindAndModify: false,
    });

    return res.status(200).json({
      success: true,
      message: "Product updated successfully.",
      product: product,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Product update failed.",
      error: error.message,
    });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const productId = req.params.id;

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found for deletion.",
      });
    }

    await Product.deleteOne({ _id: productId });

    return res.status(200).json({
      success: true,
      message: "Product deleted successfully.",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Product deletion failed.",
      error: error.message,
    });
  }
};

// product.controller.js

// ... (keep createProduct, updateProduct, deleteProduct, getProductDetails as they are)

export const getAllProducts = async (req, res) => {
  try {
    // Destructure query parameters with sensible defaults
    const {
      keyword,
      category,
      minPrice,
      maxPrice,
      page = 1,
      limit = 10,
      sort,
    } = req.query;

    let query = {}; // Base MongoDB query object
    const productsPerPage = parseInt(limit);
    const currentPage = parseInt(page);
    const skip = (currentPage - 1) * productsPerPage;
    let sortOptions = {};

    // 1. Searching by keyword (e.g., product title or brand)
    if (keyword) {
      // Use $or to search in multiple fields, case-insensitive ($options: 'i')
      query.$or = [
        { title: { $regex: keyword, $options: "i" } },
        { brand: { $regex: keyword, $options: "i" } },
      ];
    }

    // 2. Filtering by Category
    if (category) {
      // Ensure the category value is one of the allowed enums (optional but good)
      const validCategories = ["men", "women", "kids"];
      if (validCategories.includes(category.toLowerCase())) {
        query.category = category.toLowerCase();
      }
    }

    // 3. Filtering by Price Range (using discountedPrice for user display)
    if (minPrice || maxPrice) {
      query.discountedPrice = {};
      // $gte: greater than or equal to
      if (minPrice) query.discountedPrice.$gte = parseFloat(minPrice);
      // $lte: less than or equal to
      if (maxPrice) query.discountedPrice.$lte = parseFloat(maxPrice);
    }

    // 4. Sorting
    if (sort) {
      if (sort === "price_asc") {
        sortOptions.discountedPrice = 1; // 1 for ascending
      } else if (sort === "price_desc") {
        sortOptions.discountedPrice = -1; // -1 for descending
      } else if (sort === "newest") {
        sortOptions.createdAt = -1; // Newest first
      }
      // Add more sort options (e.g., 'rating') as needed
    }

    // Count the total number of products matching the current filter (for pagination metadata)
    const totalProducts = await Product.countDocuments(query);

    // Fetch products: apply filter, sorting, limit, and skip for pagination
    const products = await Product.find(query)
      .sort(sortOptions)
      .limit(productsPerPage)
      .skip(skip);

    res.status(200).json({
      success: true,
      products,
      productsCount: products.length, // Count of products returned in this response
      totalProducts, // Total count matching the filters
      pages: Math.ceil(totalProducts / productsPerPage),
      currentPage,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch products with filters.",
      error: error.message,
    });
  }
};

export const getProductDetails = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found.",
      });
    }

    res.status(200).json({
      success: true,
      product,
    });
  } catch (error) {
    // Handle invalid MongoDB ID format error specifically
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: `Resource not found. Invalid ID: ${req.params.id}`,
        error: error.message,
      });
    }

    res.status(500).json({
      success: false,
      message: "Failed to fetch product details.",
      error: error.message,
    });
  }
};
