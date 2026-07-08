import React, { useEffect, useState } from 'react';
import { Table, Button, Modal, Form, Row, Col, Badge } from 'react-bootstrap';
import { toast } from 'react-toastify';
import DashboardLayout from '../../components/common/DashboardLayout';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { getTeacherChallenges, createChallenge, deleteChallenge } from '../../api/challengeApi';
import { teacherSidebarItems } from './teacherSidebarItems';

const ManageChallenges = () => {
  const [challenges, setChallenges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', category: '', pointsReward: 50, startDate: '', endDate: '', isActive: true });

  const load = () => {
    setLoading(true);
    getTeacherChallenges().then((res) => setChallenges(res.data.data)).finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleCreate = async () => {
    setSaving(true);
    try {
      await createChallenge(form);
      toast.success('Challenge created!');
      setShowModal(false);
      setForm({ title: '', description: '', category: '', pointsReward: 50, startDate: '', endDate: '', isActive: true });
      load();
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to create challenge');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this challenge?')) return;
    await deleteChallenge(id);
    toast.success('Challenge deleted');
    load();
  };

  return (
    <DashboardLayout sidebarItems={teacherSidebarItems}>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3>Manage Eco Challenges</h3>
        <Button className="btn-eco" onClick={() => setShowModal(true)}>+ Create Challenge</Button>
      </div>
      {loading ? <LoadingSpinner /> : (
        <Table hover responsive className="card-eco">
          <thead><tr><th>Title</th><th>Category</th><th>Points</th><th>Active</th><th>Actions</th></tr></thead>
          <tbody>
            {challenges.map((c) => (
              <tr key={c.id}>
                <td>{c.title}</td>
                <td>{c.category}</td>
                <td>{c.pointsReward}</td>
                <td><Badge bg={c.isActive ? 'success' : 'secondary'}>{c.isActive ? 'Active' : 'Inactive'}</Badge></td>
                <td><Button size="sm" variant="outline-danger" onClick={() => handleDelete(c.id)}>Delete</Button></td>
              </tr>
            ))}
            {challenges.length === 0 && <tr><td colSpan={5} className="text-muted text-center">No challenges created yet.</td></tr>}
          </tbody>
        </Table>
      )}

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton><Modal.Title>Create Eco Challenge</Modal.Title></Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-2"><Form.Label>Title</Form.Label>
              <Form.Control value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></Form.Group>
            <Form.Group className="mb-2"><Form.Label>Description</Form.Label>
              <Form.Control as="textarea" rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></Form.Group>
            <Row>
              <Col md={6}><Form.Group className="mb-2"><Form.Label>Category</Form.Label>
                <Form.Control value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} /></Form.Group></Col>
              <Col md={6}><Form.Group className="mb-2"><Form.Label>Points Reward</Form.Label>
                <Form.Control type="number" value={form.pointsReward} onChange={(e) => setForm({ ...form, pointsReward: +e.target.value })} /></Form.Group></Col>
            </Row>
            <Row>
              <Col md={6}><Form.Group className="mb-2"><Form.Label>Start Date</Form.Label>
                <Form.Control type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} /></Form.Group></Col>
              <Col md={6}><Form.Group className="mb-2"><Form.Label>End Date</Form.Label>
                <Form.Control type="date" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} /></Form.Group></Col>
            </Row>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
          <Button className="btn-eco" onClick={handleCreate} disabled={saving}>{saving ? 'Saving...' : 'Save Challenge'}</Button>
        </Modal.Footer>
      </Modal>
    </DashboardLayout>
  );
};

export default ManageChallenges;
