import React, { useEffect, useState } from 'react';
import { Row, Col, Card, Button, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import DashboardLayout from '../../components/common/DashboardLayout';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { getPublishedQuizzes } from '../../api/quizApi';
import { studentSidebarItems } from './studentSidebarItems';

const QuizList = () => {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPublishedQuizzes().then((res) => setQuizzes(res.data.data)).finally(() => setLoading(false));
  }, []);

  return (
    <DashboardLayout sidebarItems={studentSidebarItems}>
      <h3 className="mb-4">Available Quizzes</h3>
      {loading ? <LoadingSpinner /> : (
        <Row className="g-3">
          {quizzes.map((q) => (
            <Col md={4} key={q.id}>
              <Card className="card-eco h-100 p-3">
                <Card.Body>
                  <Badge bg="success" className="mb-2">{q.category}</Badge>
                  <Card.Title>{q.title}</Card.Title>
                  <Card.Text className="text-muted">{q.description}</Card.Text>
                  <div className="d-flex justify-content-between text-muted small mb-3">
                    <span>{q.questions?.length || 0} Questions</span>
                    <span>{q.timeLimitMinutes} min</span>
                    <span>{q.difficulty}</span>
                  </div>
                  <Link to={`/student/quizzes/${q.id}`}>
                    <Button className="btn-eco w-100">Start Quiz</Button>
                  </Link>
                </Card.Body>
              </Card>
            </Col>
          ))}
          {quizzes.length === 0 && <p className="text-muted">No quizzes published yet.</p>}
        </Row>
      )}
    </DashboardLayout>
  );
};

export default QuizList;
