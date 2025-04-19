import React from "react";

const ErrorMessage = ({ message }) => {
    return (
        <div>
            <strong>Error: </strong>{message}
        </div>
    );
};

export default ErrorMessage;
