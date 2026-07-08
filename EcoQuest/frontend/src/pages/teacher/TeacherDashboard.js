import React, { useEffect, useState } from 'react';
import { Row, Col } from 'react-bootstrap';
import { FaUsers, FaGamepad, FaLeaf, FaClipboardCheck } from 'react-icons/fa';
import DashboardLayout from '../../components/common/DashboardLayout';
import StatCard from '../../components/common/StatCard';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { getMyStudents } from '../../api/teacherApi';
import { getTeacherQuizzes } from '../../api/quizApi';
import { getTeacherChallenges, getPendingSubmissions } from '../../api/challengeApi';
import { useAuth } from '../../context/AuthContext';
import { teacherSidebarItems } from './teacherSidebarItems';

const TeacherDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({ students: 0, quizzes: 0, challenges: 0, pending: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getMyStudents(), getTeacherQuizzes(), getTeacherChallenges(), getPendingSubmissions()])
      .then(([s, q, c, p]) => {
        setStats({ students: s.data.data.length, quizzes: q.data.data.length, challenges: c.data.data.length, pending: p.data.data.length });
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <DashboardLayout sidebarItems={teacherSidebarItems}><LoadingSpinner /></DashboardLayout>;

  return (
    <DashboardLayout sidebarItems={teacherSidebarItems}>
      <h3 className="mb-4">Welcome, {user?.fullName} 👩‍🏫</h3>
      <Row className="g-3">
        <Col md={3}><StatCard icon={<FaUsers />} title="My Students" value={stats.students} color="primary" /></Col>
        <Col md={3}><StatCard icon={<FaGamepad />} title="Quizzes Created" value={stats.quizzes} color="success" /></Col>
        <Col md={3}><StatCard icon={<FaLeaf />} title="Challenges Created" value={stats.challenges} color="warning" /></Col>
        <Col md={3}><StatCard icon={<FaClipboardCheck />} title="Pending Reviews" value={stats.pending} color="danger" /></Col>
      </Row>
    </DashboardLayout>
  );
};

export default TeacherDashboard;
