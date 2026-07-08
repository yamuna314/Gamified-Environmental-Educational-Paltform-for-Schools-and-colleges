import React, { useEffect, useState } from 'react';
import { Table, Button, Modal, Form, Badge } from 'react-bootstrap';
import { toast } from 'react-toastify';
import DashboardLayout from '../../components/common/DashboardLayout';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { getAvailableRewards, createReward, updateReward, deleteReward } from '../../api/rewardApi';
import { adminSidebarItems } from './adminSidebarItems';

const emptyForm = { title: '', description: '', pointsCost: 100, stockAvailable: 50, imageUrl: '', isActive: true };

const ManageRewards = () => {
  const [rewards, setRewards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const load = () => {
    setLoading(true);
    getAvailableRewards().then((res) => setRewards(res.data.data)).finally(() => setLoading(false));
  };

  useEffect(load, []);

  const openCreate = () => { setForm(emptyForm); setEditingId(null); setShowModal(true); };
  const openEdit = (r) => { setForm(r); setEditingId(r.id); setShowModal(true); };

  const handleSave = async () => {
    try {
      if (editingId) {
        await updateReward(editingId, form);
        toast.success('Reward updated');
      } else {
        await createReward(form);
        toast.success('Reward created');
      }
      setShowModal(false);
      load();
    } catch (err) {
      toast.error('Failed to save reward');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this reward?')) return;
    await deleteReward(id);
    toast.success('Reward deleted');
    load();
  };

  return (
    <DashboardLayout sidebarItems={adminSidebarItems}>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3>Manage Rewards</h3>
        <Button className="btn-eco" onClick={openCreate}>+ Add Reward</Button>
      </div>
      {loading ? <LoadingSpinner /> : (
        <Table hover responsive className="card-eco">
          <thead><tr><th>Title</th><th>Points Cost</th><th>Stock</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {rewards.map((r) => (
              <tr key={r.id}>
                <td>{r.title}</td><td>{r.pointsCost}</td><td>{r.stockAvailable}</td>
                <td><Badge bg={r.isActive ? 'success' : 'secondary'}>{r.isActive ? 'Active' : 'Inactive'}</Badge></td>
                <td>
                  <Button size="sm" variant="outline-primary" className="me-2" onClick={() => openEdit(r)}>Edit</Button>
                  <Button size="sm" variant="outline-danger" onClick={() => handleDelete(r.id)}>Delete</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton><Modal.Title>{editingId ? 'Edit' : 'Add'} Reward</Modal.Title></Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-2"><Form.Label>Title</Form.Label>
              <Form.Control value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></Form.Group>
            <Form.Group className="mb-2"><Form.Label>Description</Form.Label>
              <Form.Control as="textarea" rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></Form.Group>
            <Form.Group className="mb-2"><Form.Label>Points Cost</Form.Label>
              <Form.Control type="number" value={form.pointsCost} onChange={(e) => setForm({ ...form, pointsCost: +e.target.value })} /></Form.Group>
            <Form.Group className="mb-2"><Form.Label>Stock Available</Form.Label>
              <Form.Control type="number" value={form.stockAvailable} onChange={(e) => setForm({ ...form, stockAvailable: +e.target.value })} /></Form.Group>
            <Form.Group className="mb-2"><Form.Label>Image URL</Form.Label>
              <Form.Control value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} /></Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
          <Button className="btn-eco" onClick={handleSave}>Save</Button>
        </Modal.Footer>
      </Modal>
    </DashboardLayout>
  );
};

export default ManageRewards;
