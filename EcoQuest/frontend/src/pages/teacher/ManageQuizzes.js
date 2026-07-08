import React, { useEffect, useState } from 'react';
import { Table, Button, Modal, Form, Row, Col, Badge } from 'react-bootstrap';
import { toast } from 'react-toastify';
import DashboardLayout from '../../components/common/DashboardLayout';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { getTeacherQuizzes, createQuiz, deleteQuiz } from '../../api/quizApi';
import { teacherSidebarItems } from './teacherSidebarItems';

const emptyQuestion = () => ({ questionText: '', optionA: '', optionB: '', optionC: '', optionD: '', correctOption: 'A', points: 10 });

const ManageQuizzes = () => {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    title: '', description: '', category: '', difficulty: 'EASY',
    timeLimitMinutes: 10, isPublished: true, questions: [emptyQuestion()],
  });

  const load = () => {
    setLoading(true);
    getTeacherQuizzes().then((res) => setQuizzes(res.data.data)).finally(() => setLoading(false));
  };

  useEffect(load, []);

  const updateQuestion = (idx, field, value) => {
    const questions = [...form.questions];
    questions[idx][field] = value;
    setForm({ ...form, questions });
  };

  const addQuestion = () => setForm({ ...form, questions: [...form.questions, emptyQuestion()] });
  const removeQuestion = (idx) => setForm({ ...form, questions: form.questions.filter((_, i) => i !== idx) });

  const handleCreate = async () => {
    setSaving(true);
    try {
      await createQuiz(form);
      toast.success('Quiz created successfully!');
      setShowModal(false);
      setForm({ title: '', description: '', category: '', difficulty: 'EASY', timeLimitMinutes: 10, isPublished: true, questions: [emptyQuestion()] });
      load();
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to create quiz');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this quiz?')) return;
    await deleteQuiz(id);
    toast.success('Quiz deleted');
    load();
  };

  return (
    <DashboardLayout sidebarItems={teacherSidebarItems}>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3>Manage Quizzes</h3>
        <Button className="btn-eco" onClick={() => setShowModal(true)}>+ Create Quiz</Button>
      </div>
      {loading ? <LoadingSpinner /> : (
        <Table hover responsive className="card-eco">
          <thead><tr><th>Title</th><th>Category</th><th>Questions</th><th>Published</th><th>Actions</th></tr></thead>
          <tbody>
            {quizzes.map((q) => (
              <tr key={q.id}>
                <td>{q.title}</td>
                <td>{q.category}</td>
                <td>{q.questions?.length || 0}</td>
                <td><Badge bg={q.isPublished ? 'success' : 'secondary'}>{q.isPublished ? 'Published' : 'Draft'}</Badge></td>
                <td><Button size="sm" variant="outline-danger" onClick={() => handleDelete(q.id)}>Delete</Button></td>
              </tr>
            ))}
            {quizzes.length === 0 && <tr><td colSpan={5} className="text-muted text-center">No quizzes created yet.</td></tr>}
          </tbody>
        </Table>
      )}

      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
        <Modal.Header closeButton><Modal.Title>Create New Quiz</Modal.Title></Modal.Header>
        <Modal.Body>
          <Form>
            <Row>
              <Col md={6}><Form.Group className="mb-2"><Form.Label>Title</Form.Label>
                <Form.Control value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></Form.Group></Col>
              <Col md={6}><Form.Group className="mb-2"><Form.Label>Category</Form.Label>
                <Form.Control value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder="e.g. Recycling" /></Form.Group></Col>
            </Row>
            <Form.Group className="mb-2"><Form.Label>Description</Form.Label>
              <Form.Control as="textarea" rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></Form.Group>
            <Row>
              <Col md={4}><Form.Group className="mb-3"><Form.Label>Difficulty</Form.Label>
                <Form.Select value={form.difficulty} onChange={(e) => setForm({ ...form, difficulty: e.target.value })}>
                  <option>EASY</option><option>MEDIUM</option><option>HARD</option>
                </Form.Select></Form.Group></Col>
              <Col md={4}><Form.Group className="mb-3"><Form.Label>Time Limit (min)</Form.Label>
                <Form.Control type="number" value={form.timeLimitMinutes} onChange={(e) => setForm({ ...form, timeLimitMinutes: +e.target.value })} /></Form.Group></Col>
              <Col md={4}><Form.Group className="mb-3"><Form.Label>Publish?</Form.Label>
                <Form.Select value={form.isPublished} onChange={(e) => setForm({ ...form, isPublished: e.target.value === 'true' })}>
                  <option value="true">Yes</option><option value="false">No (Draft)</option>
                </Form.Select></Form.Group></Col>
            </Row>

            <h6>Questions</h6>
            {form.questions.map((q, idx) => (
              <div key={idx} className="border rounded p-3 mb-2">
                <Form.Group className="mb-2">
                  <Form.Label>Question {idx + 1}</Form.Label>
                  <Form.Control value={q.questionText} onChange={(e) => updateQuestion(idx, 'questionText', e.target.value)} />
                </Form.Group>
                <Row>
                  {['A', 'B', 'C', 'D'].map((opt) => (
                    <Col md={6} key={opt}>
                      <Form.Group className="mb-2">
                        <Form.Label>Option {opt}</Form.Label>
                        <Form.Control value={q[`option${opt}`]} onChange={(e) => updateQuestion(idx, `option${opt}`, e.target.value)} />
                      </Form.Group>
                    </Col>
                  ))}
                </Row>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-2">
                      <Form.Label>Correct Option</Form.Label>
                      <Form.Select value={q.correctOption} onChange={(e) => updateQuestion(idx, 'correctOption', e.target.value)}>
                        <option>A</option><option>B</option><option>C</option><option>D</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <Col md={4}>
                    <Form.Group className="mb-2">
                      <Form.Label>Points</Form.Label>
                      <Form.Control type="number" value={q.points} onChange={(e) => updateQuestion(idx, 'points', +e.target.value)} />
                    </Form.Group>
                  </Col>
                  <Col md={2} className="d-flex align-items-end">
                    <Button variant="outline-danger" size="sm" onClick={() => removeQuestion(idx)}>Remove</Button>
                  </Col>
                </Row>
              </div>
            ))}
            <Button variant="outline-success" size="sm" onClick={addQuestion}>+ Add Question</Button>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
          <Button className="btn-eco" onClick={handleCreate} disabled={saving}>{saving ? 'Saving...' : 'Save Quiz'}</Button>
        </Modal.Footer>
      </Modal>
    </DashboardLayout>
  );
};

export default ManageQuizzes;
