import { useState } from "react";

const useCart = () => {
    const [cart, setCart] = useState([]);
    const [error, setError] = useState(null);

    // Add product to cart (POST)
    const addToCart = (product) => {
        try {
            const existingProduct = cart.find((item) => item.id === product.id);

            if (existingProduct) {
                updateQuantity(product.id, existingProduct.quantity + 1);
            } else {
                setCart((prevCart) => [...prevCart, { ...product, quantity: 1 }]);
            }
        } catch (err) {
            setError("Failed to add product to cart. Please try again.");
        }
    };

    // Update product quantity in cart (PUT)
    const updateQuantity = (productId, newQuantity) => {
        try {
            setCart(
                cart.map((item) =>
                    item.id === productId ? { ...item, quantity: newQuantity } : item
                )
            );
        } catch (err) {
            setError("Failed to update product quantity. Please try again.");
        }
    };

    // Remove product from cart (DELETE)
    const removeFromCart = (productId) => {
        try {
            setCart(cart.filter((item) => item.id !== productId));
        } catch (err) {
            setError("Failed to remove product from cart. Please try again.");
        }
    };

    return { cart, addToCart, removeFromCart, updateQuantity, error };
};

export default useCart;
