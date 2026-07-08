import React, { useEffect, useState } from 'react';
import { Row, Col, Card } from 'react-bootstrap';
import { FaMedal } from 'react-icons/fa';
import DashboardLayout from '../../components/common/DashboardLayout';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { getMyBadges } from '../../api/badgeApi';
import { studentSidebarItems } from './studentSidebarItems';

const Badges = () => {
  const [badges, setBadges] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyBadges().then((res) => setBadges(res.data.data)).finally(() => setLoading(false));
  }, []);

  return (
    <DashboardLayout sidebarItems={studentSidebarItems}>
      <h3 className="mb-4">My Achievement Badges</h3>
      {loading ? <LoadingSpinner /> : (
        <Row className="g-3">
          {badges.map((ub) => (
            <Col md={3} key={ub.id}>
              <Card className="card-eco text-center p-3">
                <div className={`badge-tier-${ub.badge.tier} rounded-circle mx-auto d-flex align-items-center justify-content-center mb-2`}
                     style={{ width: 70, height: 70, color: '#fff' }}>
                  <FaMedal size={30} />
                </div>
                <Card.Body>
                  <Card.Title>{ub.badge.name}</Card.Title>
                  <Card.Text className="text-muted small">{ub.badge.description}</Card.Text>
                  <small className="text-muted">Earned {new Date(ub.earnedAt).toLocaleDateString()}</small>
                </Card.Body>
              </Card>
            </Col>
          ))}
          {badges.length === 0 && <p className="text-muted">No badges yet — keep earning points!</p>}
        </Row>
      )}
    </DashboardLayout>
  );
};

export default Badges;
