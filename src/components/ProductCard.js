import React from "react";
import PropTypes from "prop-types";

const ProductCard = ({ title, price, image, addToCart, productId, error }) => {
    return (
        <div key={productId}>
            <h3>{title}</h3>
            <p>${price}</p>
            <button onClick={() => addToCart({ title, price, image, id: productId })}>Add to Cart</button>
            {error && <p>{error}</p>}
        </div>
    );
};

ProductCard.propTypes = {
    title: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    image: PropTypes.string.isRequired,
    addToCart: PropTypes.func.isRequired,
    productId: PropTypes.number.isRequired,
    error: PropTypes.string,
};

export default ProductCard;
