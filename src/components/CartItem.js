import React from "react";
import PropTypes from "prop-types";

const CartItem = ({ product, removeFromCart, updateQuantity, error }) => {
    return (
        <div key={product.id}>
            <div>
                <h3>{product.title}</h3>
                <p>${product.price}</p>
                <p>Quantity: {product.quantity}</p>
                <button onClick={() => updateQuantity(product.id, product.quantity + 1)}>Increase Quantity</button>
                <button
                    onClick={() =>
                        updateQuantity(product.id, product.quantity > 1 ? product.quantity - 1 : 1)
                    }
                >
                    Decrease Quantity
                </button>
                <button onClick={() => removeFromCart(product.id)}>Remove from Cart</button>
            </div>
            {error && <p className="error">{error}</p>} {/* Show error message */}
        </div>
    );
};

CartItem.propTypes = {
    product: PropTypes.object.isRequired,
    removeFromCart: PropTypes.func.isRequired,
    updateQuantity: PropTypes.func.isRequired,
    error: PropTypes.string, // Error message if an action fails
};

export default CartItem;
