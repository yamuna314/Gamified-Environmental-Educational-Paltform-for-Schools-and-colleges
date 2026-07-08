import React, { useEffect, useState } from 'react';
import { Row, Col } from 'react-bootstrap';
import { FaUsers, FaChalkboardTeacher, FaUserGraduate, FaGamepad, FaLeaf, FaClipboardCheck, FaMedal } from 'react-icons/fa';
import DashboardLayout from '../../components/common/DashboardLayout';
import StatCard from '../../components/common/StatCard';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { getDashboardStats } from '../../api/adminApi';
import { adminSidebarItems } from './adminSidebarItems';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboardStats().then((res) => setStats(res.data.data)).finally(() => setLoading(false));
  }, []);

  if (loading) return <DashboardLayout sidebarItems={adminSidebarItems}><LoadingSpinner /></DashboardLayout>;

  return (
    <DashboardLayout sidebarItems={adminSidebarItems}>
      <h3 className="mb-4">Admin Dashboard</h3>
      <Row className="g-3">
        <Col md={3}><StatCard icon={<FaUsers />} title="Total Users" value={stats.totalUsers} color="primary" /></Col>
        <Col md={3}><StatCard icon={<FaUserGraduate />} title="Students" value={stats.totalStudents} color="success" /></Col>
        <Col md={3}><StatCard icon={<FaChalkboardTeacher />} title="Teachers" value={stats.totalTeachers} color="warning" /></Col>
        <Col md={3}><StatCard icon={<FaGamepad />} title="Quizzes" value={stats.totalQuizzes} color="info" /></Col>
        <Col md={3}><StatCard icon={<FaLeaf />} title="Challenges" value={stats.totalChallenges} color="success" /></Col>
        <Col md={3}><StatCard icon={<FaClipboardCheck />} title="Pending Reviews" value={stats.pendingSubmissions} color="danger" /></Col>
        <Col md={3}><StatCard icon={<FaMedal />} title="Badges Awarded" value={stats.totalBadgesAwarded} color="secondary" /></Col>
      </Row>
    </DashboardLayout>
  );
};

export default AdminDashboard;
