import axios from "axios";

// Create an Axios instance
const axiosInstance = axios.create({
    baseURL: "https://fakestoreapi.com",
});

// Add a request interceptor to include Content-Type in POST requests
axiosInstance.interceptors.request.use(
    (config) => {
        // Add Content-Type for POST requests to the cart
        if (config.method === "post" || config.method === "put") {
            config.headers["Content-Type"] = "application/json";
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Add a response interceptor to handle errors globally
axiosInstance.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        // Log any error globally (could be expanded with more specific logic)
        if (!error.response) {
            alert("Network error. Please check your internet connection.");
        }
        return Promise.reject(error);
    }
);

export default axiosInstance;
