import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';

import PrivateRoute from './routes/PrivateRoute';

// Public / common pages
import Home from './pages/common/Home';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Profile from './pages/common/Profile';
import NotificationsPage from './pages/common/NotificationsPage';
import Unauthorized from './pages/common/Unauthorized';
import NotFound from './pages/common/NotFound';

// Student pages
import StudentDashboard from './pages/student/StudentDashboard';
import QuizList from './pages/student/QuizList';
import QuizAttempt from './pages/student/QuizAttempt';
import QuizResult from './pages/student/QuizResult';
import Challenges from './pages/student/Challenges';
import Leaderboard from './pages/student/Leaderboard';
import Badges from './pages/student/Badges';
import Rewards from './pages/student/Rewards';

// Teacher pages
import TeacherDashboard from './pages/teacher/TeacherDashboard';
import ManageQuizzes from './pages/teacher/ManageQuizzes';
import ManageChallenges from './pages/teacher/ManageChallenges';
import ReviewSubmissions from './pages/teacher/ReviewSubmissions';
import MyStudents from './pages/teacher/MyStudents';
import ClassLeaderboard from './pages/teacher/ClassLeaderboard';

// Admin pages
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageUsers from './pages/admin/ManageUsers';
import ManageRewards from './pages/admin/ManageRewards';
import AdminLeaderboard from './pages/admin/AdminLeaderboard';

function App() {
  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />
      <Routes>
        {/* Public */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/unauthorized" element={<Unauthorized />} />

        {/* Shared authenticated */}
        <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />
        <Route path="/notifications" element={<PrivateRoute><NotificationsPage /></PrivateRoute>} />

        {/* Student */}
        <Route path="/student/dashboard" element={<PrivateRoute allowedRoles={['STUDENT','ADMIN']}><StudentDashboard /></PrivateRoute>} />
        <Route path="/student/quizzes" element={<PrivateRoute allowedRoles={['STUDENT','ADMIN']}><QuizList /></PrivateRoute>} />
        <Route path="/student/quizzes/result" element={<PrivateRoute allowedRoles={['STUDENT','ADMIN']}><QuizResult /></PrivateRoute>} />
        <Route path="/student/quizzes/:id" element={<PrivateRoute allowedRoles={['STUDENT','ADMIN']}><QuizAttempt /></PrivateRoute>} />
        <Route path="/student/challenges" element={<PrivateRoute allowedRoles={['STUDENT','ADMIN']}><Challenges /></PrivateRoute>} />
        <Route path="/student/leaderboard" element={<PrivateRoute allowedRoles={['STUDENT','ADMIN']}><Leaderboard /></PrivateRoute>} />
        <Route path="/student/badges" element={<PrivateRoute allowedRoles={['STUDENT','ADMIN']}><Badges /></PrivateRoute>} />
        <Route path="/student/rewards" element={<PrivateRoute allowedRoles={['STUDENT','ADMIN']}><Rewards /></PrivateRoute>} />

        {/* Teacher */}
        <Route path="/teacher/dashboard" element={<PrivateRoute allowedRoles={['TEACHER','ADMIN']}><TeacherDashboard /></PrivateRoute>} />
        <Route path="/teacher/quizzes" element={<PrivateRoute allowedRoles={['TEACHER','ADMIN']}><ManageQuizzes /></PrivateRoute>} />
        <Route path="/teacher/challenges" element={<PrivateRoute allowedRoles={['TEACHER','ADMIN']}><ManageChallenges /></PrivateRoute>} />
        <Route path="/teacher/submissions" element={<PrivateRoute allowedRoles={['TEACHER','ADMIN']}><ReviewSubmissions /></PrivateRoute>} />
        <Route path="/teacher/students" element={<PrivateRoute allowedRoles={['TEACHER','ADMIN']}><MyStudents /></PrivateRoute>} />
        <Route path="/teacher/leaderboard" element={<PrivateRoute allowedRoles={['TEACHER','ADMIN']}><ClassLeaderboard /></PrivateRoute>} />

        {/* Admin */}
        <Route path="/admin/dashboard" element={<PrivateRoute allowedRoles={['ADMIN']}><AdminDashboard /></PrivateRoute>} />
        <Route path="/admin/users" element={<PrivateRoute allowedRoles={['ADMIN']}><ManageUsers /></PrivateRoute>} />
        <Route path="/admin/rewards" element={<PrivateRoute allowedRoles={['ADMIN']}><ManageRewards /></PrivateRoute>} />
        <Route path="/admin/leaderboard" element={<PrivateRoute allowedRoles={['ADMIN']}><AdminLeaderboard /></PrivateRoute>} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
