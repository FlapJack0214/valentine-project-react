/* Modal Component */
import React from 'react';

const Modal = ({ title, message, buttons, isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className={`modal-overlay ${!isOpen ? 'hidden' : ''}`}>
            <div className="modal-card">
                <h2 className="title" style={{ fontSize: '2rem', marginBottom: '1rem' }}>{title}</h2>
                <p className="instruction-text" style={{ fontSize: '1.2rem', color: '#555', marginBottom: '2rem' }}>{message}</p>
                <div className="buttons" style={{ marginTop: '0' }}>
                    {buttons.map((btn, index) => (
                        <button
                            key={index}
                            id={btn.id}
                            className={`btn modal-btn ${btn.className || 'yes-btn'}`}
                            onClick={() => {
                                if (btn.onClick) btn.onClick();
                                // We rely on the parent to close the modal usually, but if provided a simple close mechanism:
                                // onClose(); 
                            }}
                        >
                            {btn.text}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Modal;
