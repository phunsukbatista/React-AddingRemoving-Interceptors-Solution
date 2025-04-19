import { useState, useEffect } from "react";
import axios from "../services/axiosInstance";

const useFetchProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        axios
            .get("/products")
            .then((response) => {
                setProducts(response.data);
                setLoading(false);
            })
            .catch((err) => {
                setError("Failed to fetch product data. Please try again later.");
                setLoading(false);
            });
    }, []);

    return { products, loading, error };
};

export default useFetchProducts;
