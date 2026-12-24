import React, { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Alert, Button, Form, Spinner } from 'react-bootstrap'
import { useAuth } from '../../hooks/useAuth';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const controllerRef = useRef(null);
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  useEffect(() => () => controllerRef.current?.abort(), []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    const controller = new AbortController();
    controllerRef.current = controller;

    setLoading(true);
    setError('');
    setFieldErrors({});

    try {
      await login(form, controller.signal);
      navigate('/'); // TODO: point to the dashboard route once it exists
    } catch (err) {
      if (err.name === 'AbortError') return;
      if (err.status === 422 && Object.keys(err.errors).length > 0) {
        setFieldErrors(err.errors);
      } else {
        setError(err.message);
      }
      setLoading(false);
    }
  };

  return (
    <>
      <div className="container my-5 d-flex justify-content-center">
        <div className="login-form my-5">
            <div className="card border-0 shadow">
                <div className="card-body p-4">
                    <Form onSubmit={handleSubmit}>
                        <h4 className='mb-3'>Login Here</h4>
                        {error && <Alert variant="danger" role="alert">{error}</Alert>}
                        <Form.Group className="mb-3" controlId="email">
                            <Form.Label>Email</Form.Label>
                            <Form.Control type="email" name="email" value={form.email} onChange={handleChange} isInvalid={Boolean(fieldErrors.email)} aria-describedby="email-error" placeholder="Enter your email" autoComplete="username" required />
                            <Form.Control.Feedback type="invalid" id="email-error">{fieldErrors.email?.[0]}</Form.Control.Feedback>
                        </Form.Group>
                        <Form.Group className="mb-3" controlId="password">
                            <Form.Label>Password</Form.Label>
                            <Form.Control type="password" name="password" value={form.password} onChange={handleChange} isInvalid={Boolean(fieldErrors.password)} aria-describedby="password-error" placeholder="Enter your password" autoComplete="current-password" required />
                            <Form.Control.Feedback type="invalid" id="password-error">{fieldErrors.password?.[0]}</Form.Control.Feedback>
                        </Form.Group>
                        <Button type="submit" className="w-100" disabled={loading} aria-busy={loading}>
                          {loading ? (
                            <>
                              <Spinner as="span" size="sm" animation="border" className="me-2" aria-hidden="true" />
                              Logging in...
                            </>
                          ) : 'Login'}
                        </Button>
                    </Form>
                </div>
            </div>
        </div>
      </div>
    </>
  )
}

export default Login