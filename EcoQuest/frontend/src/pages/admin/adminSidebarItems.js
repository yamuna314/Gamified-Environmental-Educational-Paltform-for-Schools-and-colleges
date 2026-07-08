import React from 'react';
import { FaHome, FaUsers, FaGift, FaTrophy } from 'react-icons/fa';

export const adminSidebarItems = [
  { to: '/admin/dashboard', icon: <FaHome />, label: 'Dashboard' },
  { to: '/admin/users', icon: <FaUsers />, label: 'Manage Users' },
  { to: '/admin/rewards', icon: <FaGift />, label: 'Manage Rewards' },
  { to: '/admin/leaderboard', icon: <FaTrophy />, label: 'Global Leaderboard' },
];
