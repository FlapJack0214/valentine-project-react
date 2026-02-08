import React, { useState, useRef } from 'react';

const GameScreen = ({ onYes }) => {
    const [noBtnStyle, setNoBtnStyle] = useState({});
    const noBtnRef = useRef(null);

    const moveNoBtn = (e) => {
        if (e && e.type === 'touchstart') {
            e.preventDefault();
        }

        const min = 20;
        const max = 80;
        const randomX = Math.floor(Math.random() * (max - min)) + min;
        const randomY = Math.floor(Math.random() * (max - min)) + min;
        const randomRotate = (Math.random() * 40) - 20;

        // We apply styles directly to the DOM element to support !important
        // React's inline style object doesn't support !important easily
        if (noBtnRef.current) {
            noBtnRef.current.style.setProperty('position', 'fixed', 'important');
            noBtnRef.current.style.setProperty('left', `${randomX}%`, 'important');
            noBtnRef.current.style.setProperty('top', `${randomY}%`, 'important');
            noBtnRef.current.style.setProperty('transform', `translate(-50%, -50%) rotate(${randomRotate}deg)`, 'important');
        }
    };

    return (
        <div className="container">
            <div className="heart-spinner"></div>
            <h1 className="title">Will you be my Valentine?</h1>
            <div className="photo-frame">
                <img src="/assets/us1.jpg" alt="Us" className="main-photo" />
            </div>
            <p className="instruction-text">Say yes! 🥺</p>
            <div className="buttons">
                <button id="yes-btn" className="btn yes-btn" onClick={onYes}>
                    Yes 💖
                </button>
                <button
                    ref={noBtnRef}
                    id="no-btn"
                    className="btn no-btn"
                    onMouseOver={moveNoBtn}
                    onTouchStart={moveNoBtn}
                    onClick={moveNoBtn} // Fallback
                >
                    No 😢
                </button>
            </div>
        </div>
    );
};

export default GameScreen;
