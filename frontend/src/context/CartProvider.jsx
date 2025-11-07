import { useState, useEffect} from "react";
import API from "../api/api";
import { CartContext } from "./CartContext";


export const CartProvider = ({children}) =>{
    const [cart, setCart] = useState([]);
    const [total, setTotal] = useState(0);

    //Load cart from server
    const fetchCart = async() => {
        const res = await API.get("/cart");
        setCart(res.data.items);
        setTotal(res.data.total);
    };

    const addToCart = async(productId, qty = 1)=>{
        console.log("Adding to cart:", {productId, qty});
        await API.post("/cart", {productId, qty});
        fetchCart();
    };

    const removeFromCart = async(id) => {
        await API.delete(`/cart/${id}`);
        fetchCart();
    };

    const checkout = async(cartItems)=> {try {
        const res = await API.post("/cart/checkout", {cartItems});
        clearCart(); // Ensure cart is emptied on frontend
        return res.data;
    } catch (error) {
        console.error("Checkout failed:", error);
        throw error;
    }
    };

    const clearCart = () => {
        setCart([]);
        setTotal(0);
    }

    useEffect(()=>{
        fetchCart();
    }, []);

    return (
        <CartContext.Provider value={{cart, total, addToCart, removeFromCart, checkout, clearCart}}>
            {children}
        </CartContext.Provider>
    )
};