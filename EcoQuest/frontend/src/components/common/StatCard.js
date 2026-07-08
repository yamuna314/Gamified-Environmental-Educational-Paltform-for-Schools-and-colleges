import React from 'react';
import { Card } from 'react-bootstrap';

const StatCard = ({ icon, title, value, color = 'success' }) => (
  <Card className="card-eco h-100">
    <Card.Body className="d-flex align-items-center gap-3">
      <div className={`text-${color}`} style={{ fontSize: '2rem' }}>{icon}</div>
      <div>
        <div className="text-muted small">{title}</div>
        <h4 className="mb-0">{value}</h4>
      </div>
    </Card.Body>
  </Card>
);

export default StatCard;
