import React, { useRef, useState, useCallback } from 'react';
import Webcam from 'react-webcam';
import { Camera, RefreshCw } from 'lucide-react';

const WebcamCapture = ({ onCapture }) => {
  const webcamRef = useRef(null);
  const [imgSrc, setImgSrc] = useState(null);

  const capture = useCallback(() => {
    const imageSrc = webcamRef.current.getScreenshot();
    setImgSrc(imageSrc);
    // Convert base64 to File object
    fetch(imageSrc)
      .then(res => res.blob())
      .then(blob => {
        const file = new File([blob], "biometric.jpg", { type: "image/jpeg" });
        onCapture(file);
      });
  }, [webcamRef, onCapture]);

  const retake = () => {
    setImgSrc(null);
    onCapture(null);
  };

  return (
    <div className="webcam-container">
      {imgSrc ? (
        <div className="webcam-view">
          <img src={imgSrc} alt="webcam screenshot" />
        </div>
      ) : (
        <div className="webcam-view">
          <Webcam
            audio={false}
            ref={webcamRef}
            screenshotFormat="image/jpeg"
            videoConstraints={{ width: 400, height: 300, facingMode: "user" }}
          />
        </div>
      )}
      
      <div className="webcam-controls">
        {imgSrc ? (
          <button type="button" className="btn btn-secondary" onClick={retake}>
            <RefreshCw size={18} /> Retake Photo
          </button>
        ) : (
          <button type="button" className="btn btn-primary" onClick={capture}>
            <Camera size={18} /> Capture Photo
          </button>
        )}
      </div>
    </div>
  );
};

export default WebcamCapture;
