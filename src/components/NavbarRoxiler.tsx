import React from "react";
import { Navbar, Nav, NavDropdown, Container } from "react-bootstrap";
import { FaUserCircle, FaShoppingCart, FaClipboardList, FaUser, FaSignOutAlt } from "react-icons/fa";

interface User {
  name: string;
}

interface NavbarProps {
  user: User | null;
  handleLogout: () => void;
}

const NavbarRoxiler: React.FC<NavbarProps> = ({ user, handleLogout }) => {
  return (
    <Navbar bg="dark" variant="dark" expand="lg">
      <Container>
        <Navbar.Brand href="/">ROXILER</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            {user ? (
              <NavDropdown
                title={
                  <span>
                    <FaUserCircle size={24} className="me-1" />
                    {user.name}
                  </span>
                }
                id="user-dropdown"
                align="end"
              >
                <NavDropdown.Item href="/orders">
                  <FaClipboardList className="me-2" />
                  My Orders
                </NavDropdown.Item>
                <NavDropdown.Item href="/cart">
                  <FaShoppingCart className="me-2" />
                  Cart
                </NavDropdown.Item>
                <NavDropdown.Item href="/profile">
                  <FaUser className="me-2" />
                  Profile
                </NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item onClick={handleLogout}>
                  <FaSignOutAlt className="me-2" />
                  Logout
                </NavDropdown.Item>
              </NavDropdown>
            ) : (
              <Nav.Link href="/login">Login</Nav.Link>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavbarRoxiler;
