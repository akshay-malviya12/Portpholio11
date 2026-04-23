//For Admin Access
import { useState } from "react";
import { Form, Row, Col, Button, InputGroup, Container, Card,Nav,
  Tab } from "react-bootstrap";

const Setting = () => {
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
      <h2 className="mb-4">Account Settings</h2>

      <Tab.Container defaultActiveKey="profile">
        <Row>

          {/* ===== SIDEBAR ===== */}
          <Col md={3}>
            <Card className="shadow-sm">
              <Card.Body>
                <Nav variant="pills" className="flex-column">
                  <Nav.Item>
                    <Nav.Link eventKey="profile">Profile</Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="account">Account</Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="notifications">Notifications</Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="security">Security</Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="preferences">Preferences</Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
  <Nav.Link eventKey="billing">Billing</Nav.Link>
</Nav.Item>

                </Nav>
              </Card.Body>
            </Card>
          </Col>

          {/* ===== CONTENT AREA ===== */}
          <Col md={9}>
            <Card className="shadow-sm p-4">
              <Tab.Content>

                {/* ===== PROFILE ===== */}
                <Tab.Pane eventKey="profile">
                  <h4>Profile Information</h4>
                  <Form>
                    <Form.Group className="mb-3">
                      <Form.Label>Full Name</Form.Label>
                      <Form.Control type="text" placeholder="Enter name" />
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Email</Form.Label>
                      <Form.Control type="email" placeholder="Enter email" />
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Phone</Form.Label>
                      <Form.Control type="text" placeholder="Enter phone" />
                    </Form.Group>

                    <Button variant="primary">Save Changes</Button>
                  </Form>
                </Tab.Pane>

                {/* ===== ACCOUNT ===== */}
                <Tab.Pane eventKey="account">
                  <h4>Change Password</h4>
                  <Form>
                    <Form.Group className="mb-3">
                      <Form.Label>Current Password</Form.Label>
                      <Form.Control type="password" />
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>New Password</Form.Label>
                      <Form.Control type="password" />
                    </Form.Group>

                    <Button variant="primary">Update Password</Button>
                  </Form>
                </Tab.Pane>

                {/* ===== NOTIFICATIONS ===== */}
                <Tab.Pane eventKey="notifications">
                  <h4>Notification Settings</h4>
                  <Form>
                    <Form.Check
                      type="switch"
                      label="Email Notifications"
                      className="mb-2"
                    />
                    <Form.Check
                      type="switch"
                      label="SMS Notifications"
                      className="mb-2"
                    />
                    <Form.Check
                      type="switch"
                      label="Push Notifications"
                    />
                  </Form>
                </Tab.Pane>

                {/* ===== SECURITY ===== */}
                <Tab.Pane eventKey="security">
                  <h4>Security Settings</h4>
                  <p>Manage your login activity and sessions.</p>
                  <Button variant="danger">
                    Logout From All Devices
                  </Button>
                </Tab.Pane>

                {/* ===== PREFERENCES ===== */}
                <Tab.Pane eventKey="preferences">
                  <h4>Preferences</h4>
                  <Form>
                    <Form.Check
                      type="switch"
                      label="Enable Dark Mode"
                      className="mb-3"
                    />

                    <Form.Group className="mb-3">
                      <Form.Label>Language</Form.Label>
                      <Form.Select>
                        <option>English</option>
                        <option>Hindi</option>
                      </Form.Select>
                    </Form.Group>

                    <Button variant="primary">
                      Save Preferences
                    </Button>
                  </Form>
                </Tab.Pane>

                <Tab.Pane eventKey="billing">
  <h4>Billing & Payment</h4>

  <Card className="p-3 mb-3">
    <h6>Current Plan</h6>
    <p>Pro Plan - ₹999/month</p>
    <Button variant="outline-primary">Upgrade Plan</Button>
  </Card>

  <Card className="p-3 mb-3">
    <h6>Saved Payment Methods</h6>
    <p>Visa **** 4589</p>
    <Button variant="outline-dark">Add New Card</Button>
  </Card>

  <Button variant="danger">Cancel Subscription</Button>
</Tab.Pane>


              </Tab.Content>
            </Card>
          </Col>

        </Row>
      </Tab.Container>
    </Container>

        </>
    )
}

export default Setting;
