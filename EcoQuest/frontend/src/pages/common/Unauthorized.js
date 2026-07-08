import React from 'react';
import { Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Unauthorized = () => (
  <Container className="text-center py-5">
    <h2>🚫 Access Denied</h2>
    <p className="text-muted">You do not have permission to view this page.</p>
    <Link to="/">Go back home</Link>
  </Container>
);

export default Unauthorized;
