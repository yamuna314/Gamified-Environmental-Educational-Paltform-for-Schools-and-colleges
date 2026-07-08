import React, { useEffect, useState } from 'react';
import { Table, Nav } from 'react-bootstrap';
import DashboardLayout from '../../components/common/DashboardLayout';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { getGlobalLeaderboard } from '../../api/leaderboardApi';
import { useAuth } from '../../context/AuthContext';
import { studentSidebarItems } from './studentSidebarItems';

const rowClass = (rank) => {
  if (rank === 1) return 'leaderboard-row-1';
  if (rank === 2) return 'leaderboard-row-2';
  if (rank === 3) return 'leaderboard-row-3';
  return '';
};

const Leaderboard = () => {
  const { user } = useAuth();
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getGlobalLeaderboard(50).then((res) => setEntries(res.data.data)).finally(() => setLoading(false));
  }, []);

  return (
    <DashboardLayout sidebarItems={studentSidebarItems}>
      <h3 className="mb-4">🏆 Global Leaderboard</h3>
      {loading ? <LoadingSpinner /> : (
        <Table hover responsive className="card-eco">
          <thead>
            <tr><th>Rank</th><th>Student</th><th>Institution</th><th>Level</th><th>Points</th></tr>
          </thead>
          <tbody>
            {entries.map((e) => (
              <tr key={e.userId} className={`${rowClass(e.rank)} ${e.userId === user?.id ? 'table-success' : ''}`}>
                <td>#{e.rank}</td>
                <td>{e.fullName}</td>
                <td>{e.institutionName}</td>
                <td>{e.level}</td>
                <td><span className="points-pill">{e.totalPoints}</span></td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </DashboardLayout>
  );
};

export default Leaderboard;
