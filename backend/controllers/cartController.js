import { Cart } from "../models/CartModel.js";
import { products } from "../data/products.js";

//GET /api/cart
export const getCart = async (req, res) => {
  try {
    const items = await Cart.find();
    // Attach product details manually
    const detailedItems = items.map((item) => {
      const product = products.find((p) => p.id === item.productId);
      return {
        ...item._doc,
        product: product || null,
      };
    });

    // Calculate total based on product price and quantity
    const total = detailedItems.reduce((acc, item) => {
      if (item.product) return acc + item.product.price * item.qty;
      return acc;
    }, 0);

    res.json({ items: detailedItems, total });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to fetch cart", error: error.message });
  }
};

//POST /api/cart
export const addToCart = async (req, res) => {
  try {
    const { productId, qty } = req.body;
    if (!productId || typeof qty !== "number") {
      return res
        .status(400)
        .json({ message: "productId and qty are required" });
    }

    // Check if the product is already in the cart
    let existingItem = await Cart.findOne({ productId });

    if (existingItem) {
      existingItem.qty += qty;
      await existingItem.save();
      return res.status(200).json(existingItem);
    }

    // If not found, create a new one
    const item = await Cart.create({ productId, qty });
    res.status(201).json(item);
  } catch (error) {
    res.status(500).json({ message: "Failed to add item to cart", error });
  }
};

//Delete /api/cart/:id
export const removeFromCart = async (req, res) => {
  try {
    const { id } = req.params;
    await Cart.findByIdAndDelete(id);
    res.status(204).json({ message: "Item removed from cart" });
  } catch (error) {
    res.status(500).json({ message: "Failed to remove item from cart", error });
  }
};

//POST /api/checkout
export const checkout = async (req, res) => {
  try {
    const { cartItems } = req.body;
    const total = cartItems.reduce(
      (acc, item) => acc + item.price * item.qty,
      0
    );
    const receipt = {
      total,
      timestamp: new Date().toISOString(),
    };

    await Cart.deleteMany({});

    res.status(200).json({ message: "Checkout successfull", receipt });
  } catch (error) {
    res.status(500).json({ message: "Checkout failed", error });
  }
};
