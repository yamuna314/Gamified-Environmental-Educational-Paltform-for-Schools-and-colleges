import React, { useEffect, useState } from 'react';
import { Table } from 'react-bootstrap';
import DashboardLayout from '../../components/common/DashboardLayout';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { getClassLeaderboard } from '../../api/leaderboardApi';
import { teacherSidebarItems } from './teacherSidebarItems';

const ClassLeaderboard = () => {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getClassLeaderboard(50).then((res) => setEntries(res.data.data)).finally(() => setLoading(false));
  }, []);

  return (
    <DashboardLayout sidebarItems={teacherSidebarItems}>
      <h3 className="mb-4">Class Leaderboard</h3>
      {loading ? <LoadingSpinner /> : (
        <Table hover responsive className="card-eco">
          <thead><tr><th>Rank</th><th>Student</th><th>Level</th><th>Points</th></tr></thead>
          <tbody>
            {entries.map((e) => (
              <tr key={e.userId}>
                <td>#{e.rank}</td><td>{e.fullName}</td><td>{e.level}</td>
                <td><span className="points-pill">{e.totalPoints}</span></td>
              </tr>
            ))}
            {entries.length === 0 && <tr><td colSpan={4} className="text-muted text-center">No students yet.</td></tr>}
          </tbody>
        </Table>
      )}
    </DashboardLayout>
  );
};

export default ClassLeaderboard;
