import React from 'react';
import { useLocation, Link, Navigate } from 'react-router-dom';
import { Card, Button } from 'react-bootstrap';
import { FaTrophy } from 'react-icons/fa';
import DashboardLayout from '../../components/common/DashboardLayout';
import { studentSidebarItems } from './studentSidebarItems';

const QuizResult = () => {
  const { state } = useLocation();
  if (!state) return <Navigate to="/student/quizzes" replace />;

  return (
    <DashboardLayout sidebarItems={studentSidebarItems}>
      <Card className="card-eco p-5 text-center mx-auto" style={{ maxWidth: 500 }}>
        <FaTrophy size={50} className="text-warning mx-auto mb-3" />
        <h3>{state.quizTitle}</h3>
        <p className="text-muted">You scored</p>
        <h1 className="text-success">{state.correctAnswers}/{state.totalQuestions}</h1>
        <p>({state.percentage.toFixed(1)}%)</p>
        <p>Points earned: <strong>{state.scorePoints}</strong></p>
        <p>Total points now: <strong>{state.totalPointsAfter}</strong></p>
        <Link to="/student/quizzes"><Button className="btn-eco mt-3">Back to Quizzes</Button></Link>
      </Card>
    </DashboardLayout>
  );
};

export default QuizResult;
