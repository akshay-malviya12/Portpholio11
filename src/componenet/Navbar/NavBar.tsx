import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Search from "./Search"
import AuthActions from "../Auth/AuthNavBar";
import { Link } from "react-router-dom";

type NavBarProps = {
  isLoggedIn: boolean;
};
function Contact({ isLoggedIn }: NavBarProps) {

  return (
    <Navbar collapseOnSelect expand="lg" className="custom-navbar" variant="dark">
      <Container fluid className=''>
        <Navbar.Brand href="#home" className="d-flex fw-bold fs-4">
          <img
            src="logo.png"
            alt="logo"
            width="30"
            height="30"
            className="d-inline-block align-top me-2"
          />
          React
        </Navbar.Brand>

        {/* <Navbar.Brand href="#home" className="d-flex fw-bold fs-4">React</Navbar.Brand> */}
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="mx-auto justify-content-center gap-4 text-white ">
            {/* <Link to="/Home" className="text-white">Home</Link>
            <Link to="/About" className="text-white">About Us</Link>
            <Link to="/Service" className="text-white">Services</Link>
            <Link to="/Blog" className="text-white">Blog</Link>
            <Link to="/Contact" className="text-white">Contact Us</Link> */}
            <Nav.Link as={Link} to="/Home">Home</Nav.Link>
            <Nav.Link as={Link} to="/About">About Us</Nav.Link>
            <Nav.Link as={Link} to="/Service">Services</Nav.Link>
            <Nav.Link as={Link} to="/Blog">Blog</Nav.Link>
            <Nav.Link as={Link} to="/Contact">Contact Us</Nav.Link>
            {/* <Nav.Link href="#features">Features</Nav.Link>
            <Nav.Link href="#pricing">Pricing</Nav.Link> */}
            <NavDropdown title="Dropdown" id="collapsible-nav-dropdown">
              <NavDropdown.Item href="#action/3.1">Action</NavDropdown.Item>
              <NavDropdown.Item href="#action/3.2">
                Another action
              </NavDropdown.Item>
              <NavDropdown.Item href="#action/3.3">Something</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="#action/3.4">
                Separated link
              </NavDropdown.Item>
            </NavDropdown>
            <Search />
          </Nav>

          {/* <Nav className="ms-auto gap-2">
        <Nav.Link href="#login">Login</Nav.Link>
        <Button variant="primary">Signup</Button>
      </Nav> */}

          <div className='d-flex align-items-center gap-2 '>
            <AuthActions
              isLoggedIn={isLoggedIn}
              onLogout={() => {
                localStorage.removeItem("token");
                window.location.href = "/auth";
              }}
            />

          </div>

        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Contact;