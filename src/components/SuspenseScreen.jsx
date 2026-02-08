import React from 'react';

const SuspenseScreen = () => {
    return (
        <div className="container">
            <div className="simple-spinner"></div>
            <h2 className="loading-text">Wait...</h2>
            <p>Consulting the stars... ✨</p>
        </div>
    );
};

export default SuspenseScreen;
