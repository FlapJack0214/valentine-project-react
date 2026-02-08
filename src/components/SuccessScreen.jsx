import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';

const SuccessScreen = () => {
    useEffect(() => {
        // Start confetti
        const duration = 15 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        const randomInRange = (min, max) => Math.random() * (max - min) + min;

        const interval = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);
            confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
            confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
        }, 250);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="container">
            <h1 className="title">YAY! She said YES! ❤️</h1>
            <div className="photo-frame dramatic">
                <img src="/assets/us2.jpg" alt="Us Happy" className="success-photo" />
            </div>
            <p className="instruction-text">I knew you loved me! 🥰</p>
            <p>See you on Feb 14th! 🌹</p>
        </div>
    );
};

export default SuccessScreen;
