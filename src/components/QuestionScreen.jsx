import React, { useState } from 'react';
import Modal from './Modal';

const QuestionScreen = ({ onNext }) => {
    const [yesLocked, setYesLocked] = useState(true);
    const [modalConfig, setModalConfig] = useState({ isOpen: false });

    const handleNoClick = () => {
        setModalConfig({
            isOpen: true,
            title: "Error ⚠️",
            message: "Error: I love you ❤️. Please be my Valentine 🥺",
            buttons: [
                {
                    text: "Okay 🥺",
                    id: "modal-error-ok-btn",
                    onClick: () => {
                        setYesLocked(false);
                        setModalConfig({ isOpen: false });
                    }
                }
            ]
        });
    };

    const handleYesClick = () => {
        if (yesLocked) return;

        setModalConfig({
            isOpen: true,
            title: "Warning! 📃",
            message: "Are you aware that by accepting you sign a compromise term with me that last for 90 years?",
            buttons: [
                {
                    text: "Yes, I agree",
                    id: "modal-term-agree-btn",
                    onClick: () => {
                        setModalConfig({ isOpen: false });
                        onNext();
                    }
                },
                {
                    text: "No, wait",
                    id: "modal-term-wait-btn",
                    className: "no-btn",
                    onClick: () => {
                        // Nested modal logic handled by updating state
                        setModalConfig({
                            isOpen: true,
                            title: "Wait... 🥺",
                            message: "Don't you love me? 🥺",
                            buttons: [
                                {
                                    text: "I do! ❤️",
                                    id: "modal-wait-ido-btn",
                                    onClick: () => {
                                        setModalConfig({ isOpen: false });
                                        onNext();
                                    }
                                }
                            ]
                        });
                    }
                }
            ]
        });
    };

    return (
        <div className="container">
            <h1 className="title">Are you sure?</h1>
            <div className={`photo-frame ${!yesLocked ? 'frame-pink' : ''}`}>
                <img src="/assets/us1.jpg" alt="Us Question" className="main-photo" />
            </div>

            <div className="buttons">
                <div style={{ position: 'relative' }}>
                    <button
                        id="question-yes-btn"
                        className={`btn yes-btn ${yesLocked ? 'locked' : ''}`}
                        onClick={handleYesClick}
                    >
                        Yes 💖
                    </button>
                    {yesLocked && <div className="lock-icon-small" style={{ position: 'absolute', top: '-10px', right: '-10px' }}></div>}
                </div>

                <button id="question-no-btn" className="btn no-btn" onClick={handleNoClick}>
                    No 😢
                </button>
            </div>

            <Modal
                isOpen={modalConfig.isOpen}
                title={modalConfig.title}
                message={modalConfig.message}
                buttons={modalConfig.buttons || []}
            />
        </div>
    );
};

export default QuestionScreen;
