//For Admin Access
import { useState } from "react";
import { Form, Row, Col, Button, InputGroup, Container, Card, Badge } from "react-bootstrap";

const Blog = () => {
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
           {/* ===== BLOG HEADER ===== */}
      <div className="bg-primary text-white py-5 text-center">
        <Container>
          <h1 className="fw-bold">Our Blog</h1>
          <p className="mt-3">
            Insights, updates and expert articles about our product,
            technology trends and business growth strategies.
          </p>
        </Container>
      </div>

      {/* ===== BLOG POSTS SECTION ===== */}
      <Container className="py-5">
        <Row className="g-4">

          {/* Blog 1 */}
          <Col md={4}>
            <Card className="shadow-sm h-100">
              <Card.Img
                variant="top"
                src="https://via.placeholder.com/400x200"
              />
              <Card.Body>
                <Badge bg="primary" className="mb-2">
                  Product Update
                </Badge>
                <Card.Title>
                  New Dashboard Features Released
                </Card.Title>
                <Card.Text>
                  Discover the latest improvements in our dashboard
                  designed to enhance performance and usability.
                </Card.Text>
                <Button variant="dark">Read More</Button>
              </Card.Body>
            </Card>
          </Col>

          {/* Blog 2 */}
          <Col md={4}>
            <Card className="shadow-sm h-100">
              <Card.Img
                variant="top"
                src="https://via.placeholder.com/400x200"
              />
              <Card.Body>
                <Badge bg="success" className="mb-2">
                  Technology
                </Badge>
                <Card.Title>
                  Why Cloud-Based Products Are the Future
                </Card.Title>
                <Card.Text>
                  Learn how cloud infrastructure helps businesses
                  scale faster and operate more efficiently.
                </Card.Text>
                <Button variant="dark">Read More</Button>
              </Card.Body>
            </Card>
          </Col>

          {/* Blog 3 */}
          <Col md={4}>
            <Card className="shadow-sm h-100">
              <Card.Img
                variant="top"
                src="https://via.placeholder.com/400x200"
              />
              <Card.Body>
                <Badge bg="warning" text="dark" className="mb-2">
                  Business Growth
                </Badge>
                <Card.Title>
                  5 Strategies to Scale Your SaaS Product
                </Card.Title>
                <Card.Text>
                  Practical tips to increase customer retention,
                  improve user engagement and grow revenue.
                </Card.Text>
                <Button variant="dark">Read More</Button>
              </Card.Body>
            </Card>
          </Col>

        </Row>
      </Container>

      {/* ===== NEWSLETTER SECTION ===== */}
      <div className="bg-light py-5 text-center">
        <Container>
          <h2>Subscribe to Our Newsletter</h2>
          <p className="mt-3">
            Get the latest product updates and industry insights directly in your inbox.
          </p>
          <Button variant="primary" size="lg">
            Subscribe Now
          </Button>
        </Container>
      </div>
        </>
    )
}

export default Blog;
