import { products } from '../data/products.js';
import {Product} from '../models/ProductModel.js';

export const getProducts = async (req, res) => {
    try{
        const allProducts = await Product.find();
        if(allProducts.length === 0) return res.json(products);

        res.json(allProducts);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
}