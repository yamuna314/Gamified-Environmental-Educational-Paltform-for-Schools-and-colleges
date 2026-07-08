import React, { useEffect, useState } from 'react';
import { Table, Button, Modal, Form } from 'react-bootstrap';
import { toast } from 'react-toastify';
import DashboardLayout from '../../components/common/DashboardLayout';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { getMyStudents, createClass, getMyClasses } from '../../api/teacherApi';
import { teacherSidebarItems } from './teacherSidebarItems';

const MyStudents = () => {
  const [students, setStudents] = useState([]);
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [className, setClassName] = useState('');

  const load = () => {
    setLoading(true);
    Promise.all([getMyStudents(), getMyClasses()])
      .then(([s, c]) => { setStudents(s.data.data); setClasses(c.data.data); })
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleCreateClass = async () => {
    try {
      await createClass({ className });
      toast.success('Class created! Share the join code with students.');
      setShowModal(false);
      setClassName('');
      load();
    } catch (err) {
      toast.error('Failed to create class');
    }
  };

  return (
    <DashboardLayout sidebarItems={teacherSidebarItems}>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3>My Classes & Students</h3>
        <Button className="btn-eco" onClick={() => setShowModal(true)}>+ Create Class</Button>
      </div>

      {loading ? <LoadingSpinner /> : (
        <>
          <h5>Classes</h5>
          <Table responsive className="card-eco mb-4">
            <thead><tr><th>Class Name</th><th>Join Code</th></tr></thead>
            <tbody>
              {classes.map((c) => (
                <tr key={c.id}><td>{c.className}</td><td><code>{c.classCode}</code></td></tr>
              ))}
              {classes.length === 0 && <tr><td colSpan={2} className="text-muted text-center">No classes yet.</td></tr>}
            </tbody>
          </Table>

          <h5>Students</h5>
          <Table hover responsive className="card-eco">
            <thead><tr><th>Name</th><th>Email</th><th>Grade/Class</th><th>Points</th><th>Level</th></tr></thead>
            <tbody>
              {students.map((s) => (
                <tr key={s.id}>
                  <td>{s.fullName}</td><td>{s.email}</td><td>{s.gradeOrClass}</td>
                  <td>{s.totalPoints}</td><td>{s.level}</td>
                </tr>
              ))}
              {students.length === 0 && <tr><td colSpan={5} className="text-muted text-center">No students linked yet.</td></tr>}
            </tbody>
          </Table>
        </>
      )}

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton><Modal.Title>Create a Class</Modal.Title></Modal.Header>
        <Modal.Body>
          <Form.Group>
            <Form.Label>Class Name</Form.Label>
            <Form.Control value={className} onChange={(e) => setClassName(e.target.value)} placeholder="e.g. Grade 10 - Section A" />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
          <Button className="btn-eco" onClick={handleCreateClass}>Create</Button>
        </Modal.Footer>
      </Modal>
    </DashboardLayout>
  );
};

export default MyStudents;
