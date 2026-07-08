import React from 'react';
import { FaHome, FaGamepad, FaLeaf, FaUsers, FaClipboardCheck, FaTrophy } from 'react-icons/fa';

export const teacherSidebarItems = [
  { to: '/teacher/dashboard', icon: <FaHome />, label: 'Dashboard' },
  { to: '/teacher/quizzes', icon: <FaGamepad />, label: 'Manage Quizzes' },
  { to: '/teacher/challenges', icon: <FaLeaf />, label: 'Manage Challenges' },
  { to: '/teacher/submissions', icon: <FaClipboardCheck />, label: 'Review Submissions' },
  { to: '/teacher/students', icon: <FaUsers />, label: 'My Students' },
  { to: '/teacher/leaderboard', icon: <FaTrophy />, label: 'Class Leaderboard' },
];
