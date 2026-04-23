//For Admin Access
import { useState } from "react";
import { Form, Row, Col, Button, InputGroup, Container, Card ,  Badge,
  Table,
  ListGroup} from "react-bootstrap";


const Report = () => {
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
           <Container className="py-5">

      <h2 className="mb-4">My Profile</h2>

      <Row>

        {/* ================= LEFT SIDE PROFILE CARD ================= */}
        <Col md={4}>
          <Card className="shadow-sm text-center p-4 mb-4">
            <img
              src="https://via.placeholder.com/120"
              alt="profile"
              className="rounded-circle mb-3"
            />
            <h4>Akshay Kumar</h4>
            <p className="text-muted">Premium Member</p>

            <Badge bg="success" className="mb-3">
              Verified Account
            </Badge>

            <Button variant="outline-primary">
              Change Profile Photo
            </Button>
          </Card>

          {/* Wishlist Summary */}
          <Card className="shadow-sm p-3 mb-4">
            <h6>Wishlist</h6>
            <p className="mb-1">Items Saved: <strong>5</strong></p>
            <Button size="sm" variant="outline-dark">
              View Wishlist
            </Button>
          </Card>

          {/* Account Info */}
          <Card className="shadow-sm p-3">
            <h6>Account Info</h6>
            <p className="mb-1"><strong>Account ID:</strong> #USR1024</p>
            <p className="mb-1"><strong>Joined:</strong> Jan 2025</p>
            <p><strong>Last Login:</strong> Feb 16, 2026</p>
          </Card>
        </Col>

        {/* ================= RIGHT SIDE CONTENT ================= */}
        <Col md={8}>

          {/* PERSONAL INFORMATION */}
          <Card className="shadow-sm p-4 mb-4">
            <h5 className="mb-3">Personal Information</h5>

            <Form>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Full Name</Form.Label>
                    <Form.Control type="text" defaultValue="Akshay Kumar" />
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Email</Form.Label>
                    <Form.Control type="email" defaultValue="akshay@email.com" />
                  </Form.Group>
                </Col>
              </Row>

              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Phone</Form.Label>
                    <Form.Control type="text" placeholder="" />
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Gender</Form.Label>
                    <Form.Select>
                      <option>Male</option>
                      <option>Female</option>
                      <option>Other</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
              </Row>

              <Button variant="primary">Save Changes</Button>
            </Form>
          </Card>

          {/* ADDRESS SECTION */}
          <Card className="shadow-sm p-4 mb-4">
            <h5 className="mb-3">Saved Addresses</h5>

            <ListGroup>
              <ListGroup.Item>
                <strong>Home</strong><br />
                123, MG Road, Delhi, India - 110001
              </ListGroup.Item>

              <ListGroup.Item>
                <strong>Office</strong><br />
                Cyber City, Gurgaon, India
              </ListGroup.Item>
            </ListGroup>

            <Button variant="outline-primary" className="mt-3">
              Add New Address
            </Button>
          </Card>

          {/* ORDER HISTORY */}
          <Card className="shadow-sm p-4">
            <h5 className="mb-3">My Orders</h5>

            <Table striped bordered hover responsive>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Total</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>#ORD1001</td>
                  <td>15 Feb 2026</td>
                  <td className="text-success">Delivered</td>
                  <td>₹2,499</td>
                  <td>
                    <Button size="sm" variant="outline-dark">
                      View
                    </Button>
                  </td>
                </tr>

                <tr>
                  <td>#ORD1002</td>
                  <td>10 Feb 2026</td>
                  <td className="text-warning">Shipped</td>
                  <td>₹1,199</td>
                  <td>
                    <Button size="sm" variant="outline-dark">
                      Track
                    </Button>
                  </td>
                </tr>

                <tr>
                  <td>#ORD1003</td>
                  <td>05 Feb 2026</td>
                  <td className="text-danger">Cancelled</td>
                  <td>₹899</td>
                  <td>
                    <Button size="sm" variant="outline-secondary" disabled>
                      N/A
                    </Button>
                  </td>
                </tr>
              </tbody>
            </Table>

          </Card>

        </Col>
      </Row>
    </Container>
        </>
    )
}

export default Report;
