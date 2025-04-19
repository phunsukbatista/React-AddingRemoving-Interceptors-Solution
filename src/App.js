import React, { useState } from "react";
import useFetchProducts from "./hooks/useFetchProducts";
import useCart from "./hooks/useCart";
import ProductList from "./components/ProductList";
import LoadingSpinner from "./components/LoadingSpinner";
import Cart from "./components/Cart";
import ErrorMessage from "./components/ErrorMessage";

const App = () => {
  const { products, loading, error: fetchError } = useFetchProducts();
  const { cart, addToCart, removeFromCart, updateQuantity, error: cartError } = useCart();

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div>
      <h1>Product Inventory</h1>

      {/* Display global error message if fetching products fails */}
      {fetchError && <ErrorMessage message={fetchError} />}

      <ProductList products={products} addToCart={addToCart} />

      {/* Display global error message if cart actions fail */}
      {(cartError || fetchError) && <ErrorMessage message={cartError || fetchError} />}

      <Cart cart={cart} removeFromCart={removeFromCart} updateQuantity={updateQuantity} />
    </div>
  );
};

export default App;
