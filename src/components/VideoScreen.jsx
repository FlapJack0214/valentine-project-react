import React, { useState, useRef, useEffect } from 'react';
import Modal from './Modal';

const VideoScreen = ({ onNext }) => {
    const [yesLocked, setYesLocked] = useState(true);
    const [modalConfig, setModalConfig] = useState({ isOpen: false });
    const videoRef = useRef(null);

    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.play().catch(e => console.log("Autoplay prevented", e));
        }
    }, []);

    const handleNoClick = () => {
        setModalConfig({
            isOpen: true,
            title: "Warning!",
            message: "Sorry, it's part of the package 😅",
            buttons: [
                {
                    text: "Ok then 😮‍💨",
                    id: "modal-package-ok-btn",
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
        onNext();
    };

    return (
        <div className="container">
            <h1 className="title">One last thing...</h1>
            <div className={`video-frame ${!yesLocked ? 'frame-pink' : ''}`}>
                <video
                    ref={videoRef}
                    id="couple-video"
                    className="main-video"
                    src="/assets/video.mp4"
                    controls
                    playsInline
                />
            </div>

            <div className="buttons">
                <div style={{ position: 'relative' }}>
                    <button
                        id="video-yes-btn"
                        className={`btn yes-btn ${yesLocked ? 'locked' : ''}`}
                        onClick={handleYesClick}
                    >
                        Yes 💖
                    </button>
                    {yesLocked && <div id="video-lock-icon" className="lock-icon-small" style={{ position: 'absolute', top: '-10px', right: '-10px' }}></div>}
                </div>

                <button id="video-no-btn" className="btn no-btn" onClick={handleNoClick}>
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

export default VideoScreen;
