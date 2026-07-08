import React, { useEffect, useState } from 'react';
import { Container, ListGroup, Button, Badge } from 'react-bootstrap';
import AppNavbar from '../../components/common/Navbar';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { getMyNotifications, markAsRead, markAllAsRead } from '../../api/notificationApi';

const typeColor = { QUIZ: 'primary', CHALLENGE: 'success', BADGE: 'warning', REWARD: 'info', SYSTEM: 'secondary' };

const NotificationsPage = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    getMyNotifications().then((res) => setNotifications(res.data.data)).finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleRead = async (id) => {
    await markAsRead(id);
    load();
  };

  const handleReadAll = async () => {
    await markAllAsRead();
    load();
  };

  if (loading) return <LoadingSpinner />;

  return (
    <>
      <AppNavbar />
      <Container className="py-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h4>Notifications</h4>
          <Button size="sm" variant="outline-success" onClick={handleReadAll}>Mark all as read</Button>
        </div>
        <ListGroup>
          {notifications.length === 0 && <p className="text-muted">No notifications yet.</p>}
          {notifications.map((n) => (
            <ListGroup.Item key={n.id} className={`d-flex justify-content-between align-items-start ${!n.isRead ? 'bg-light' : ''}`}>
              <div>
                <Badge bg={typeColor[n.type] || 'secondary'} className="me-2">{n.type}</Badge>
                <strong>{n.title}</strong>
                <div className="text-muted small">{n.message}</div>
                <div className="text-muted" style={{ fontSize: '0.75rem' }}>{new Date(n.createdAt).toLocaleString()}</div>
              </div>
              {!n.isRead && (
                <Button size="sm" variant="link" onClick={() => handleRead(n.id)}>Mark read</Button>
              )}
            </ListGroup.Item>
          ))}
        </ListGroup>
      </Container>
    </>
  );
};

export default NotificationsPage;
