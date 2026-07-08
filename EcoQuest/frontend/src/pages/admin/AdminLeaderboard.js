import React, { useEffect, useState } from 'react';
import { Table } from 'react-bootstrap';
import DashboardLayout from '../../components/common/DashboardLayout';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { getGlobalLeaderboard } from '../../api/leaderboardApi';
import { adminSidebarItems } from './adminSidebarItems';

const AdminLeaderboard = () => {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getGlobalLeaderboard(100).then((res) => setEntries(res.data.data)).finally(() => setLoading(false));
  }, []);

  return (
    <DashboardLayout sidebarItems={adminSidebarItems}>
      <h3 className="mb-4">Global Leaderboard (All Institutions)</h3>
      {loading ? <LoadingSpinner /> : (
        <Table hover responsive className="card-eco">
          <thead><tr><th>Rank</th><th>Student</th><th>Institution</th><th>Level</th><th>Points</th></tr></thead>
          <tbody>
            {entries.map((e) => (
              <tr key={e.userId}>
                <td>#{e.rank}</td><td>{e.fullName}</td><td>{e.institutionName}</td><td>{e.level}</td>
                <td><span className="points-pill">{e.totalPoints}</span></td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </DashboardLayout>
  );
};

export default AdminLeaderboard;
