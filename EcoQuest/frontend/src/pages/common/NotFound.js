import React from 'react';
import { Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const NotFound = () => (
  <Container className="text-center py-5">
    <h2>404 — Page Not Found</h2>
    <Link to="/">Go back home</Link>
  </Container>
);

export default NotFound;
