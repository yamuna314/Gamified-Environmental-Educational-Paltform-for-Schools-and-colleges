import React, { useEffect, useState } from 'react';
import { Row, Col, Card, Button } from 'react-bootstrap';
import { toast } from 'react-toastify';
import DashboardLayout from '../../components/common/DashboardLayout';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { getAvailableRewards, redeemReward } from '../../api/rewardApi';
import { useAuth } from '../../context/AuthContext';
import { studentSidebarItems } from './studentSidebarItems';

const Rewards = () => {
  const { user, setUser } = useAuth();
  const [rewards, setRewards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [redeemingId, setRedeemingId] = useState(null);

  const load = () => {
    setLoading(true);
    getAvailableRewards().then((res) => setRewards(res.data.data)).finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleRedeem = async (reward) => {
    setRedeemingId(reward.id);
    try {
      await redeemReward(reward.id);
      toast.success(`Redeemed: ${reward.title}`);
      const updatedUser = { ...user, totalPoints: user.totalPoints - reward.pointsCost };
      localStorage.setItem('ecoquest_user', JSON.stringify(updatedUser));
      setUser(updatedUser);
      load();
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Redemption failed');
    } finally {
      setRedeemingId(null);
    }
  };

  return (
    <DashboardLayout sidebarItems={studentSidebarItems}>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3>Rewards Store</h3>
        <span className="points-pill">Your balance: {user?.totalPoints} pts</span>
      </div>
      {loading ? <LoadingSpinner /> : (
        <Row className="g-3">
          {rewards.map((r) => (
            <Col md={4} key={r.id}>
              <Card className="card-eco h-100 p-3">
                <Card.Body>
                  <Card.Title>{r.title}</Card.Title>
                  <Card.Text className="text-muted">{r.description}</Card.Text>
                  <p className="points-pill">{r.pointsCost} pts</p>
                  <p className="text-muted small">{r.stockAvailable} left</p>
                  <Button
                    className="btn-eco w-100"
                    disabled={redeemingId === r.id || (user?.totalPoints || 0) < r.pointsCost || r.stockAvailable <= 0}
                    onClick={() => handleRedeem(r)}
                  >
                    {redeemingId === r.id ? 'Redeeming...' : 'Redeem'}
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
          {rewards.length === 0 && <p className="text-muted">No rewards available right now.</p>}
        </Row>
      )}
    </DashboardLayout>
  );
};

export default Rewards;
