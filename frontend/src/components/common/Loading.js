import React from 'react';
import { Spinner } from 'react-bootstrap';
import './Loading.css';

const Loading = ({ fullScreen = false }) => {
  if (fullScreen) {
    return (
      <div className="loading-fullscreen">
        <div className="loading-content">
          <Spinner animation="grow" variant="success" className="spinner" />
          <p className="loading-text">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="loading-container">
      <Spinner animation="grow" variant="success" className="spinner" />
      <p className="loading-text">Loading...</p>
    </div>
  );
};

export default Loading;
