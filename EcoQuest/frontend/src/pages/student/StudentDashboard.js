import React, { useEffect, useState } from 'react';
import { Row, Col } from 'react-bootstrap';
import { FaTrophy, FaGamepad, FaLeaf, FaMedal } from 'react-icons/fa';
import DashboardLayout from '../../components/common/DashboardLayout';
import StatCard from '../../components/common/StatCard';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { getMyAttempts } from '../../api/quizApi';
import { getMySubmissions } from '../../api/challengeApi';
import { getMyBadges } from '../../api/badgeApi';
import { useAuth } from '../../context/AuthContext';
import { studentSidebarItems } from './studentSidebarItems';

const StudentDashboard = () => {
  const { user } = useAuth();
  const [attempts, setAttempts] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [badges, setBadges] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getMyAttempts(), getMySubmissions(), getMyBadges()])
      .then(([a, s, b]) => {
        setAttempts(a.data.data);
        setSubmissions(s.data.data);
        setBadges(b.data.data);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <DashboardLayout sidebarItems={studentSidebarItems}><LoadingSpinner /></DashboardLayout>;

  return (
    <DashboardLayout sidebarItems={studentSidebarItems}>
      <h3 className="mb-4">Welcome back, {user?.fullName} 🌱</h3>
      <Row className="g-3 mb-4">
        <Col md={3}><StatCard icon={<FaTrophy />} title="Total Points" value={user?.totalPoints} color="warning" /></Col>
        <Col md={3}><StatCard icon={<FaGamepad />} title="Quizzes Attempted" value={attempts.length} color="primary" /></Col>
        <Col md={3}><StatCard icon={<FaLeaf />} title="Challenges Submitted" value={submissions.length} color="success" /></Col>
        <Col md={3}><StatCard icon={<FaMedal />} title="Badges Earned" value={badges.length} color="secondary" /></Col>
      </Row>

      <Row className="g-3">
        <Col md={6}>
          <h5>Recent Quiz Attempts</h5>
          {attempts.slice(0, 5).map((a) => (
            <div key={a.id} className="card-eco p-3 mb-2 d-flex flex-row justify-content-between">
              <span>{a.quiz?.title}</span>
              <span className="points-pill">{a.correctAnswers}/{a.totalQuestions} correct</span>
            </div>
          ))}
          {attempts.length === 0 && <p className="text-muted">No quiz attempts yet. Go take one!</p>}
        </Col>
        <Col md={6}>
          <h5>Challenge Submissions</h5>
          {submissions.slice(0, 5).map((s) => (
            <div key={s.id} className="card-eco p-3 mb-2 d-flex flex-row justify-content-between">
              <span>{s.challenge?.title}</span>
              <span className={`badge bg-${s.status === 'APPROVED' ? 'success' : s.status === 'REJECTED' ? 'danger' : 'secondary'}`}>
                {s.status}
              </span>
            </div>
          ))}
          {submissions.length === 0 && <p className="text-muted">No challenge submissions yet.</p>}
        </Col>
      </Row>
    </DashboardLayout>
  );
};

export default StudentDashboard;
