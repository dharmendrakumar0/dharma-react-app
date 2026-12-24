import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import Button from 'react-bootstrap/Button';
import Nav from 'react-bootstrap/Nav';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Navbar from 'react-bootstrap/Navbar';
import { useAuth } from '../../hooks/useAuth';

const Header = () => {
    const { user, isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();
    const [loggingOut, setLoggingOut] = useState(false);
    const displayName = user?.name || user?.email || 'Account';

    const handleLogout = async () => {
        if (loggingOut) return;
        setLoggingOut(true);
        await logout();
        setLoggingOut(false);
        navigate('/');
    };

    return (
        <header>
            <div className="container py-3">
            <Navbar expand="lg">
                <Navbar.Brand as={Link} to="/" className='logo'><span>Dharma</span> Constructions</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                <Nav className="ms-auto align-items-lg-center">
                    <Nav.Link as={NavLink} to="/" end className='nav-link'>Home</Nav.Link>
                    <Nav.Link as={NavLink} to="/about" className='nav-link'>About Us</Nav.Link>
                    <Nav.Link as={NavLink} to="/services" className='nav-link'>Services</Nav.Link>
                    <Nav.Link as={NavLink} to="/projects" className='nav-link'>Projects</Nav.Link>
                    <Nav.Link as={NavLink} to="/blog" className='nav-link'>Blogs</Nav.Link>
                    <Nav.Link as={NavLink} to="/contact" className='nav-link'>Contact</Nav.Link>
                    {isAuthenticated ? (
                        <NavDropdown
                            title={<span className="user-name text-truncate">{displayName}</span>}
                            id="user-menu"
                            align="end"
                            className="user-menu"
                        >
                            <NavDropdown.Item as="button" type="button" onClick={handleLogout} disabled={loggingOut}>
                                {loggingOut ? 'Logging out...' : 'Logout'}
                            </NavDropdown.Item>
                        </NavDropdown>
                    ) : (
                        <Button as={Link} to="/admin/login" className="header-login ms-lg-3">Login</Button>
                    )}
                </Nav>
                </Navbar.Collapse>
            </Navbar>
            </div>
        </header>
    );
}

export default Header;