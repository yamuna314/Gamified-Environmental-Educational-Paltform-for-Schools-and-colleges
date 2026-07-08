import React, { useState } from 'react';
import { Card, Form, Button, Alert, Row, Col } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { FaLeaf } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-toastify';

const dashboardPathFor = (role) => {
  if (role === 'ADMIN') return '/admin/dashboard';
  if (role === 'TEACHER') return '/teacher/dashboard';
  return '/student/dashboard';
};

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: '', email: '', password: '', role: 'STUDENT',
    institutionName: '', gradeOrClass: '', classCode: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const userInfo = await register(form);
      toast.success('Registration successful! Welcome to EcoQuest.');
      navigate(dashboardPathFor(userInfo.role));
    } catch (err) {
      setError(err?.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper py-5">
      <Card className="auth-card card-eco p-4" style={{ maxWidth: 560 }}>
        <Card.Body>
          <div className="text-center mb-4">
            <FaLeaf size={40} className="text-success mb-2" />
            <h3>Join EcoQuest</h3>
            <p className="text-muted">Create your account and start your eco quest</p>
          </div>
          {error && <Alert variant="danger">{error}</Alert>}
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Full Name</Form.Label>
              <Form.Control name="fullName" required value={form.fullName} onChange={handleChange} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Email address</Form.Label>
              <Form.Control type="email" name="email" required value={form.email} onChange={handleChange} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Password</Form.Label>
              <Form.Control type="password" name="password" required minLength={6} value={form.password} onChange={handleChange} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>I am a...</Form.Label>
              <Form.Select name="role" value={form.role} onChange={handleChange}>
                <option value="STUDENT">Student</option>
                <option value="TEACHER">Teacher</option>
              </Form.Select>
            </Form.Group>
            <Row>
              <Col md={7}>
                <Form.Group className="mb-3">
                  <Form.Label>Institution Name</Form.Label>
                  <Form.Control name="institutionName" value={form.institutionName} onChange={handleChange} />
                </Form.Group>
              </Col>
              <Col md={5}>
                <Form.Group className="mb-3">
                  <Form.Label>Grade / Class</Form.Label>
                  <Form.Control name="gradeOrClass" value={form.gradeOrClass} onChange={handleChange} placeholder="e.g. 10-A" />
                </Form.Group>
              </Col>
            </Row>
            {form.role === 'STUDENT' && (
              <Form.Group className="mb-4">
                <Form.Label>Class Join Code (optional)</Form.Label>
                <Form.Control name="classCode" value={form.classCode} onChange={handleChange} placeholder="Given by your teacher" />
              </Form.Group>
            )}
            <Button type="submit" className="btn-eco w-100" disabled={loading}>
              {loading ? 'Creating account...' : 'Create Account'}
            </Button>
          </Form>
          <div className="text-center mt-3">
            Already have an account? <Link to="/login">Sign in</Link>
          </div>
        </Card.Body>
      </Card>
    </div>
  );
};

export default Register;
