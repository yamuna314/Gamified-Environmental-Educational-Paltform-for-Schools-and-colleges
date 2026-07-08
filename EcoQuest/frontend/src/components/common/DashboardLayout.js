import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import AppNavbar from './Navbar';
import Sidebar from './Sidebar';

const DashboardLayout = ({ sidebarItems, children }) => {
  return (
    <>
      <AppNavbar />
      <Container fluid>
        <Row>
          <Col lg={2} className="p-0">
            <Sidebar items={sidebarItems} />
          </Col>
          <Col lg={10} className="py-4">
            {children}
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default DashboardLayout;
