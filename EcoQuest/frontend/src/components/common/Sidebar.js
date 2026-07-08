import React from 'react';
import { NavLink } from 'react-router-dom';
import { Nav } from 'react-bootstrap';

/**
 * Generic sidebar. `items` = [{ to, icon, label }]
 */
const Sidebar = ({ items }) => {
  return (
    <div className="sidebar p-3">
      <Nav className="flex-column">
        {items.map((item) => (
          <Nav.Link as={NavLink} to={item.to} key={item.to} className="d-flex align-items-center gap-2">
            {item.icon} <span>{item.label}</span>
          </Nav.Link>
        ))}
      </Nav>
    </div>
  );
};

export default Sidebar;
