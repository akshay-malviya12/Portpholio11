//For Admin Access
import { useState } from "react";
import { Form, Row, Col, Button, InputGroup, Container, Card } from "react-bootstrap";

const About = () => {
    const [validated, setValidated] = useState(false);
    const [role, setRole] = useState("");
    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        const form = event.currentTarget;
        if (form.checkValidity() === false) {
            event.preventDefault();
            event.stopPropagation();
        }

        setValidated(true);
    };

    return (
        <>
         (
    <>
      {/* ================= INTRO SECTION ================= */}
      <div className="bg-primary text-white py-5">
        <Container>
          <Row>
            <Col md={12} className="text-center">
              <h1 className="fw-bold">About Our Product</h1>
              <p className="mt-3">
                We build intelligent and scalable product solutions that help
                businesses manage operations, improve efficiency, and drive growth.
              </p>
            </Col>
          </Row>
        </Container>
      </div>

      {/* ================= MISSION & VISION ================= */}
      <Container className="py-5">
        <Row>
          <Col md={6}>
            <h3>Our Mission</h3>
            <p>
              Our mission is to simplify business processes by delivering a
              secure, scalable, and user-friendly product platform.
              We aim to empower organizations with smart technology.
            </p>
          </Col>

          <Col md={6}>
            <h3>Our Vision</h3>
            <p>
              Our vision is to become a global leader in digital product
              innovation, helping companies transform their operations
              using modern cloud-based solutions.
            </p>
          </Col>
        </Row>
      </Container>

      {/* ================= WHY CHOOSE US ================= */}
      <div className="bg-light py-5">
        <Container>
          <h2 className="text-center mb-4">Why Choose Our Product?</h2>
          <Row>
            <Col md={4}>
              <Card className="shadow-sm h-100">
                <Card.Body>
                  <Card.Title>Scalable Architecture</Card.Title>
                  <Card.Text>
                    Built with modern technology stack ensuring high performance
                    and scalability.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="shadow-sm h-100">
                <Card.Body>
                  <Card.Title>Enterprise Security</Card.Title>
                  <Card.Text>
                    Advanced security standards with encrypted data storage and
                    secure authentication.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="shadow-sm h-100">
                <Card.Body>
                  <Card.Title>24/7 Support</Card.Title>
                  <Card.Text>
                    Dedicated customer support team available anytime to assist
                    your business needs.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>

      {/* ================= STATS SECTION ================= */}
      <Container className="py-5">
        <Row className="text-center">
          <Col md={3}>
            <h2 className="fw-bold">10K+</h2>
            <p>Active Users</p>
          </Col>
          <Col md={3}>
            <h2 className="fw-bold">500+</h2>
            <p>Enterprise Clients</p>
          </Col>
          <Col md={3}>
            <h2 className="fw-bold">99.9%</h2>
            <p>System Uptime</p>
          </Col>
          <Col md={3}>
            <h2 className="fw-bold">50+</h2>
            <p>Team Members</p>
          </Col>
        </Row>
      </Container>

      {/* ================= TEAM SECTION ================= */}
      <div className="bg-dark text-white py-5">
        <Container>
          <h2 className="text-center mb-4">Meet Our Team</h2>
          <Row>
            <Col md={4} className="text-center">
              <img
                src="https://via.placeholder.com/150"
                alt="team"
                className="rounded-circle mb-3"
              />
              <h5>ADMIN 1</h5>
              <p>CEO & Founder</p>
            </Col>

            <Col md={4} className="text-center">
              <img
                src="https://via.placeholder.com/150"
                alt="team"
                className="rounded-circle mb-3"
              />
              <h5>ADMIN 2</h5>
              <p>CTO</p>
            </Col>

            <Col md={4} className="text-center">
              <img
                src="https://via.placeholder.com/150"
                alt="team"
                className="rounded-circle mb-3"
              />
              <h5>ADMIN 3</h5>
              <p>Product Manager</p>
            </Col>
          </Row>
        </Container>
      </div>
    </>

        </>
    )
}

export default About;
