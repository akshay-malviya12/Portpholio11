//For Admin Access
import { useState } from "react";
import { Form, Row, Col, Button, InputGroup, Container, Card } from "react-bootstrap";

const Home = () => {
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
              {/* ================= HERO SECTION ================= */}
      <div className="bg-primary text-white py-5">
        <Container>
          <Row className="align-items-center">
            <Col md={6}>
              <h1 className="fw-bold">
                Powerful Product Management Solution
              </h1>
              <p className="mt-3">
                Streamline your workflow, manage your products efficiently,
                and grow your business with our advanced SaaS platform.
              </p>
              <Button variant="primary" size="lg" className="me-3">
                Get Started
              </Button>
              <Button variant="outline-light" size="lg">
                Learn More
              </Button>
            </Col>

            <Col md={6}>
              <img
                src="https://via.placeholder.com/500x350"
                alt="product"
                className="img-fluid rounded"
              />
            </Col>
          </Row>
        </Container>
      </div>

      {/* ================= FEATURES SECTION ================= */}
      <Container className="py-5">
        <h2 className="text-center mb-4">Key Features</h2>
        <Row>
          <Col md={4}>
            <Card className="shadow-sm">
              <Card.Body>
                <Card.Title>Real-Time Analytics</Card.Title>
                <Card.Text>
                  Get detailed insights and analytics to track performance
                  instantly.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="shadow-sm">
              <Card.Body>
                <Card.Title>Secure Cloud Storage</Card.Title>
                <Card.Text>
                  All your product data is stored securely in the cloud.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="shadow-sm">
              <Card.Body>
                <Card.Title>Team Collaboration</Card.Title>
                <Card.Text>
                  Collaborate with your team and manage tasks efficiently.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* ================= PRODUCT HIGHLIGHT ================= */}
      <div className="bg-light py-5">
        <Container>
          <Row className="align-items-center">
            <Col md={6}>
              <img
                src="https://via.placeholder.com/500x300"
                alt="dashboard"
                className="img-fluid rounded"
              />
            </Col>

            <Col md={6}>
              <h2>Manage Everything in One Dashboard</h2>
              <p className="mt-3">
                Our product dashboard allows you to control inventory, sales,
                customer data, and analytics from a single interface.
              </p>
              <Button variant="dark">Explore Dashboard</Button>
            </Col>
          </Row>
        </Container>
      </div>

      {/* ================= CALL TO ACTION ================= */}
      <div className="bg-primary text-white text-center py-5">
        <Container>
          <h2>Ready to Boost Your Business?</h2>
          <p className="mt-3">
            Join thousands of businesses using our platform worldwide.
          </p>
          <Button variant="light" size="lg">
            Start Free Trial
          </Button>
        </Container>
      </div>

      {/* ================= FOOTER ================= */}
     
        </>
    )
}

export default Home;
