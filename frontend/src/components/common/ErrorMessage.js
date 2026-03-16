import React from 'react';
import { Alert } from 'react-bootstrap';

const ErrorMessage = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <Alert variant="danger" onClose={onClose} dismissible>
      <strong>Error!</strong> {message}
    </Alert>
  );
};

export default ErrorMessage;
