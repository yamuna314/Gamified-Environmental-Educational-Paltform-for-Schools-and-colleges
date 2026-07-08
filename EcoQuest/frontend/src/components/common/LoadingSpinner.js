import React from 'react';
import { Spinner } from 'react-bootstrap';

const LoadingSpinner = ({ text = 'Loading...' }) => (
  <div className="text-center my-5">
    <Spinner animation="border" variant="success" />
    <p className="mt-2 text-muted">{text}</p>
  </div>
);

export default LoadingSpinner;
