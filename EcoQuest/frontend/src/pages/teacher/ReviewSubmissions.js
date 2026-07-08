import React, { useEffect, useState } from 'react';
import { Table, Button, Badge, Modal, Form } from 'react-bootstrap';
import { toast } from 'react-toastify';
import DashboardLayout from '../../components/common/DashboardLayout';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { getPendingSubmissions, reviewSubmission } from '../../api/challengeApi';
import { teacherSidebarItems } from './teacherSidebarItems';

const ReviewSubmissions = () => {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [comment, setComment] = useState('');
  const [decision, setDecision] = useState('APPROVED');

  const load = () => {
    setLoading(true);
    getPendingSubmissions().then((res) => setSubmissions(res.data.data)).finally(() => setLoading(false));
  };

  useEffect(load, []);

  const openReview = (submission, status) => {
    setSelected(submission);
    setDecision(status);
    setComment('');
  };

  const handleReview = async () => {
    try {
      await reviewSubmission(selected.id, { status: decision, reviewerComment: comment });
      toast.success(`Submission ${decision.toLowerCase()}`);
      setSelected(null);
      load();
    } catch (err) {
      toast.error('Failed to review submission');
    }
  };

  return (
    <DashboardLayout sidebarItems={teacherSidebarItems}>
      <h3 className="mb-4">Pending Challenge Submissions</h3>
      {loading ? <LoadingSpinner /> : (
        <Table hover responsive className="card-eco">
          <thead><tr><th>Student</th><th>Challenge</th><th>Description</th><th>Proof</th><th>Actions</th></tr></thead>
          <tbody>
            {submissions.map((s) => (
              <tr key={s.id}>
                <td>{s.user?.fullName}</td>
                <td>{s.challenge?.title}</td>
                <td>{s.submissionText}</td>
                <td>{s.proofImageUrl ? <a href={s.proofImageUrl} target="_blank" rel="noreferrer">View</a> : '-'}</td>
                <td>
                  <Button size="sm" variant="success" className="me-2" onClick={() => openReview(s, 'APPROVED')}>Approve</Button>
                  <Button size="sm" variant="danger" onClick={() => openReview(s, 'REJECTED')}>Reject</Button>
                </td>
              </tr>
            ))}
            {submissions.length === 0 && <tr><td colSpan={5} className="text-muted text-center">No pending submissions 🎉</td></tr>}
          </tbody>
        </Table>
      )}

      <Modal show={!!selected} onHide={() => setSelected(null)}>
        <Modal.Header closeButton><Modal.Title>{decision === 'APPROVED' ? 'Approve' : 'Reject'} Submission</Modal.Title></Modal.Header>
        <Modal.Body>
          <Form.Group>
            <Form.Label>Comment (optional)</Form.Label>
            <Form.Control as="textarea" rows={3} value={comment} onChange={(e) => setComment(e.target.value)} />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setSelected(null)}>Cancel</Button>
          <Button variant={decision === 'APPROVED' ? 'success' : 'danger'} onClick={handleReview}>Confirm</Button>
        </Modal.Footer>
      </Modal>
    </DashboardLayout>
  );
};

export default ReviewSubmissions;
