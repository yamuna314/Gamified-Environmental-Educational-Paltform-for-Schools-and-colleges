import React, { useState } from 'react';
import { Card, Form, Button, Alert } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { FaLeaf } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-toastify';

const dashboardPathFor = (role) => {
  if (role === 'ADMIN') return '/admin/dashboard';
  if (role === 'TEACHER') return '/teacher/dashboard';
  return '/student/dashboard';
};

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const userInfo = await login(form.email, form.password);
      toast.success(`Welcome back, ${userInfo.fullName}!`);
      navigate(dashboardPathFor(userInfo.role));
    } catch (err) {
      setError(err?.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <Card className="auth-card card-eco p-4">
        <Card.Body>
          <div className="text-center mb-4">
            <FaLeaf size={40} className="text-success mb-2" />
            <h3>Welcome to EcoQuest</h3>
            <p className="text-muted">Sign in to continue your eco journey</p>
          </div>
          {error && <Alert variant="danger">{error}</Alert>}
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Email address</Form.Label>
              <Form.Control type="email" name="email" required value={form.email} onChange={handleChange} placeholder="you@school.edu" />
            </Form.Group>
            <Form.Group className="mb-4">
              <Form.Label>Password</Form.Label>
              <Form.Control type="password" name="password" required value={form.password} onChange={handleChange} placeholder="••••••••" />
            </Form.Group>
            <Button type="submit" className="btn-eco w-100" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In'}
            </Button>
          </Form>
          <div className="text-center mt-3">
            Don't have an account? <Link to="/register">Register here</Link>
          </div>
          <div className="text-center mt-2 text-muted small">
            Demo admin: admin@ecoquest.com / Admin@123
          </div>
        </Card.Body>
      </Card>
    </div>
  );
};

export default Login;
