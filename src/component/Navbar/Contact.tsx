//For Admin Access
import { useState } from "react";
import { Form, Row, Col, Button, InputGroup, Container, Card } from "react-bootstrap";

const Contact = () => {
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
             {/* ===== HEADER SECTION ===== */}
      <div className="bg-primary text-white py-5 text-center">
        <Container>
          <h1 className="fw-bold">Contact Us</h1>
          <p className="mt-3">
            Have questions about our product? Our team is here to help you.
          </p>
        </Container>
      </div>

      {/* ===== CONTACT SECTION ===== */}
      <Container className="py-5">
        <Row className="g-4">

          {/* Contact Form */}
          <Col md={7}>
            <Card className="shadow-sm p-4">
              <h4 className="mb-3">Send Us a Message</h4>
              <Form>

                <Form.Group className="mb-3">
                  <Form.Label>Full Name</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter your full name"
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Email Address</Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="Enter your email"
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Subject</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter subject"
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Message</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={4}
                    placeholder="Write your message..."
                  />
                </Form.Group>

                <Button variant="primary" size="lg">
                  Submit Message
                </Button>

              </Form>
            </Card>
          </Col>

          {/* Contact Info */}
          <Col md={5}>
            <Card className="shadow-sm p-4 h-100">
              <h4 className="mb-3">Contact Information</h4>

              <p><strong>Email:</strong> support@productapp.com</p>
              <p><strong>Phone:</strong> Phone Number</p>
              <p><strong>Address:</strong> 123 Business Street, Tech City, India</p>

              <hr />

              <h5>Business Hours</h5>
              <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
              <p>Saturday: 10:00 AM - 4:00 PM</p>
              <p>Sunday: Closed</p>
            </Card>
          </Col>

        </Row>
      </Container>

      {/* ===== MAP SECTION ===== */}
      <div className="bg-light py-5 text-center">
        <Container>
          <h4>Find Us on Map</h4>
          {/* <div className="mt-3">
            <iframe
              title="map"
              src=""
              width="100%"
              height="300"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div> */}
        </Container>
      </div>

        </>
    )
}

export default Contact;
