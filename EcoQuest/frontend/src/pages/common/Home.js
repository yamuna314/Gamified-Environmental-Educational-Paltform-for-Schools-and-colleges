import React from 'react';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaLeaf, FaTrophy, FaGamepad, FaMedal, FaBell, FaGift } from 'react-icons/fa';
import AppNavbar from '../../components/common/Navbar';

const features = [
  { icon: <FaGamepad size={28} />, title: 'Interactive Quizzes', text: 'Test your environmental knowledge with fun, timed quizzes.' },
  { icon: <FaLeaf size={28} />, title: 'Eco Challenges', text: 'Take real-world action — plant trees, save water, cut plastic.' },
  { icon: <FaTrophy size={28} />, title: 'Leaderboard', text: 'Compete with classmates and schools across the platform.' },
  { icon: <FaMedal size={28} />, title: 'Achievement Badges', text: 'Unlock badges as you earn points and level up.' },
  { icon: <FaGift size={28} />, title: 'Rewards Store', text: 'Redeem your points for eco-friendly rewards.' },
  { icon: <FaBell size={28} />, title: 'Smart Notifications', text: 'Stay updated on new challenges, badges, and results.' },
];

const Home = () => {
  return (
    <>
      <AppNavbar />
      <div className="text-white text-center py-5" style={{ background: 'linear-gradient(135deg,#1b8a4c,#146639)' }}>
        <Container>
          <h1 className="display-5 fw-bold">EcoQuest</h1>
          <p className="lead">Gamified Environmental Education Platform for Schools & Colleges</p>
          <Link to="/register"><Button variant="warning" size="lg" className="me-2">Get Started</Button></Link>
          <Link to="/login"><Button variant="outline-light" size="lg">Login</Button></Link>
        </Container>
      </div>
      <Container className="py-5">
        <h2 className="text-center mb-4">Why EcoQuest?</h2>
        <Row className="g-4">
          {features.map((f, idx) => (
            <Col md={4} key={idx}>
              <Card className="card-eco h-100 text-center p-3">
                <div className="text-success mb-2">{f.icon}</div>
                <Card.Body>
                  <Card.Title>{f.title}</Card.Title>
                  <Card.Text className="text-muted">{f.text}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
      <footer className="text-center py-3 bg-light border-top">
        <small className="text-muted">&copy; {new Date().getFullYear()} EcoQuest — Built for Smart India Hackathon (SIH)</small>
      </footer>
    </>
  );
};

export default Home;
