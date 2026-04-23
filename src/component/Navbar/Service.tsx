//For Admin Access
import { useState } from "react";
import { Form, Row, Col, Button, InputGroup, Container, Card } from "react-bootstrap";

const Service = () => {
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
           
    {/* ===== SERVICES HEADER ===== */}
      <div className="bg-primary text-white py-5 text-center">
        <Container>
          <h1 className="fw-bold">Our Services</h1>
          <p className="mt-3">
            We provide powerful digital product solutions to help businesses
            scale faster and operate smarter.
          </p>
        </Container>
      </div>

      {/* ===== MAIN SERVICES ===== */}
      <Container className="py-5">
        <Row className="g-4">

          <Col md={4}>
            <Card className="shadow-sm h-100">
              <Card.Body>
                <Card.Title>Product Development</Card.Title>
                <Card.Text>
                  End-to-end product development from idea validation
                  to deployment using modern technologies.
                </Card.Text>
                <Button variant="dark">Learn More</Button>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="shadow-sm h-100">
              <Card.Body>
                <Card.Title>Cloud Integration</Card.Title>
                <Card.Text>
                  Secure and scalable cloud infrastructure setup
                  with high availability and performance.
                </Card.Text>
                <Button variant="dark">Learn More</Button>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="shadow-sm h-100">
              <Card.Body>
                <Card.Title>API & Backend Solutions</Card.Title>
                <Card.Text>
                  Robust backend architecture and REST/GraphQL APIs
                  for scalable product applications.
                </Card.Text>
                <Button variant="dark">Learn More</Button>
              </Card.Body>
            </Card>
          </Col>

        </Row>
      </Container>

      {/* ===== ADDITIONAL SERVICES ===== */}
      <div className="bg-light py-5">
        <Container>
          <Row className="g-4">

            <Col md={6}>
              <Card className="border-0 shadow-sm h-100">
                <Card.Body>
                  <Card.Title>UI/UX Design</Card.Title>
                  <Card.Text>
                    Modern, responsive and user-friendly interface design
                    focused on user experience and engagement.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={6}>
              <Card className="border-0 shadow-sm h-100">
                <Card.Body>
                  <Card.Title>Maintenance & Support</Card.Title>
                  <Card.Text>
                    Continuous monitoring, updates and 24/7 technical
                    support to ensure smooth business operations.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

          </Row>
        </Container>
      </div>

      {/* ===== CALL TO ACTION ===== */}
      <div className="bg-primary text-white text-center py-5">
        <Container>
          <h2>Need a Custom Solution?</h2>
          <p className="mt-3">
            Let’s discuss your product requirements and build something amazing.
          </p>
          <Button variant="light" size="lg">
            Contact Our Team
          </Button>
        </Container>
      </div>

        </>
    )
}

export default Service;
