import React, { useEffect, useState } from 'react';
import { Container, Card, Form, Button } from 'react-bootstrap';
import { toast } from 'react-toastify';
import { getMyProfile, updateMyProfile } from '../../api/authApi';
import AppNavbar from '../../components/common/Navbar';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getMyProfile().then((res) => setProfile(res.data.data)).finally(() => setLoading(false));
  }, []);

  const handleChange = (e) => setProfile({ ...profile, [e.target.name]: e.target.value });

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await updateMyProfile(profile);
      setProfile(res.data.data);
      toast.success('Profile updated');
    } catch (err) {
      toast.error('Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <>
      <AppNavbar />
      <Container className="py-4" style={{ maxWidth: 600 }}>
        <Card className="card-eco p-4">
          <h4 className="mb-3">My Profile</h4>
          <Form onSubmit={handleSave}>
            <Form.Group className="mb-3">
              <Form.Label>Full Name</Form.Label>
              <Form.Control name="fullName" value={profile.fullName || ''} onChange={handleChange} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control value={profile.email || ''} disabled />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Institution</Form.Label>
              <Form.Control name="institutionName" value={profile.institutionName || ''} onChange={handleChange} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Grade / Class</Form.Label>
              <Form.Control name="gradeOrClass" value={profile.gradeOrClass || ''} onChange={handleChange} />
            </Form.Group>
            <div className="d-flex gap-4 mb-3">
              <div><strong>Total Points:</strong> {profile.totalPoints}</div>
              <div><strong>Level:</strong> {profile.level}</div>
              <div><strong>Role:</strong> {profile.role}</div>
            </div>
            <Button type="submit" className="btn-eco" disabled={saving}>
              {saving ? 'Saving...' : 'Save Changes'}
            </Button>
          </Form>
        </Card>
      </Container>
    </>
  );
};

export default Profile;
