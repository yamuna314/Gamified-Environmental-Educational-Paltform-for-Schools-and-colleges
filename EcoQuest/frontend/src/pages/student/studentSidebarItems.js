import React from 'react';
import { FaHome, FaGamepad, FaLeaf, FaTrophy, FaMedal, FaGift } from 'react-icons/fa';

export const studentSidebarItems = [
  { to: '/student/dashboard', icon: <FaHome />, label: 'Dashboard' },
  { to: '/student/quizzes', icon: <FaGamepad />, label: 'Quizzes' },
  { to: '/student/challenges', icon: <FaLeaf />, label: 'Eco Challenges' },
  { to: '/student/leaderboard', icon: <FaTrophy />, label: 'Leaderboard' },
  { to: '/student/badges', icon: <FaMedal />, label: 'Achievements' },
  { to: '/student/rewards', icon: <FaGift />, label: 'Rewards' },
];
