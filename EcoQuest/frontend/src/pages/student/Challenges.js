import React, { useEffect, useState } from 'react';
import { Row, Col, Card, Button, Badge, Modal, Form } from 'react-bootstrap';
import { toast } from 'react-toastify';
import DashboardLayout from '../../components/common/DashboardLayout';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { getActiveChallenges, submitChallenge, getMySubmissions } from '../../api/challengeApi';
import { studentSidebarItems } from './studentSidebarItems';

const Challenges = () => {
  const [challenges, setChallenges] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({ submissionText: '', proofImageUrl: '' });
  const [submitting, setSubmitting] = useState(false);

  const load = () => {
    setLoading(true);
    Promise.all([getActiveChallenges(), getMySubmissions()])
      .then(([c, s]) => { setChallenges(c.data.data); setSubmissions(s.data.data); })
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const alreadySubmitted = (challengeId) => submissions.some((s) => s.challenge?.id === challengeId);

  const openModal = (challenge) => {
    setSelected(challenge);
    setForm({ submissionText: '', proofImageUrl: '' });
    setShowModal(true);
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      await submitChallenge(selected.id, form);
      toast.success('Challenge submitted for teacher review!');
      setShowModal(false);
      load();
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Submission failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <DashboardLayout sidebarItems={studentSidebarItems}>
      <h3 className="mb-4">Eco Challenges</h3>
      {loading ? <LoadingSpinner /> : (
        <Row className="g-3">
          {challenges.map((c) => (
            <Col md={4} key={c.id}>
              <Card className="card-eco h-100 p-3">
                <Card.Body>
                  <Badge bg="success" className="mb-2">{c.category}</Badge>
                  <Card.Title>{c.title}</Card.Title>
                  <Card.Text className="text-muted">{c.description}</Card.Text>
                  <p className="points-pill d-inline-block mb-3">+{c.pointsReward} pts</p>
                  <div>
                    <Button
                      className="btn-eco w-100"
                      disabled={alreadySubmitted(c.id)}
                      onClick={() => openModal(c)}
                    >
                      {alreadySubmitted(c.id) ? 'Already Submitted' : 'Submit Proof'}
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
          {challenges.length === 0 && <p className="text-muted">No active challenges right now.</p>}
        </Row>
      )}

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton><Modal.Title>Submit: {selected?.title}</Modal.Title></Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Describe what you did</Form.Label>
              <Form.Control as="textarea" rows={3} value={form.submissionText}
                onChange={(e) => setForm({ ...form, submissionText: e.target.value })} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Proof Image URL</Form.Label>
              <Form.Control value={form.proofImageUrl}
                onChange={(e) => setForm({ ...form, proofImageUrl: e.target.value })}
                placeholder="https://... (upload elsewhere and paste link)" />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
          <Button className="btn-eco" onClick={handleSubmit} disabled={submitting}>
            {submitting ? 'Submitting...' : 'Submit'}
          </Button>
        </Modal.Footer>
      </Modal>
    </DashboardLayout>
  );
};

export default Challenges;
