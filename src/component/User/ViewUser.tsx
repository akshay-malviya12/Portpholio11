import React from "react";
import { Container, Card, Row, Col, Badge } from "react-bootstrap";

const SingleUserShow = () => {
  const user = {
    firstName: "Mark",
    lastName: "Otto",
    email: "mark@example.com",
    role: "User"
  };

  return (
    <div style={{ background: "#f4f6f9", minHeight: "100vh" }}>
      
      {/* 🔵 Header */}
      <div
        className="text-white text-center py-4"
        style={{
          background: "linear-gradient(90deg, #007bff, #0056b3)",
          borderBottomLeftRadius: "20px",
          borderBottomRightRadius: "20px",
        }}
      >
        <h2 className="fw-bold">User Details</h2>
        <p className="mb-0">View complete information</p>
      </div>

      {/* 📦 Center Card */}
      <Container className="d-flex justify-content-center align-items-center mt-5">
        <Card
          className="shadow-lg border-0"
          style={{
            width: "100%",
            maxWidth: "650px",
            borderRadius: "20px",
          }}
        >
          <Card.Body className="p-4">

            {/* 👤 Avatar */}
            <div className="text-center mb-4">
              <div
                style={{
                  width: "80px",
                  height: "80px",
                  borderRadius: "50%",
                  background: "#007bff",
                  color: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "30px",
                  margin: "0 auto",
                  fontWeight: "bold"
                }}
              >
                {user.firstName.charAt(0)}
              </div>
              <h5 className="mt-3 mb-0">
                {user.firstName} {user.lastName}
              </h5>
              <small className="text-muted">{user.email}</small>
            </div>

            {/* 📊 Details */}
            <Row className="mb-3">
              <Col md={6}>
                <div className="p-3 bg-light rounded">
                  <small className="text-muted">First Name</small>
                  <h6 className="mb-0">{user.firstName}</h6>
                </div>
              </Col>

              <Col md={6}>
                <div className="p-3 bg-light rounded">
                  <small className="text-muted">Last Name</small>
                  <h6 className="mb-0">{user.lastName}</h6>
                </div>
              </Col>
            </Row>

            <Row className="mb-3">
              <Col md={6}>
                <div className="p-3 bg-light rounded">
                  <small className="text-muted">Email</small>
                  <h6 className="mb-0">{user.email}</h6>
                </div>
              </Col>

              <Col md={6}>
                <div className="p-3 bg-light rounded text-center">
                  <small className="text-muted d-block">Role</small>
                  <Badge bg="primary" className="px-3 py-2">
                    {user.role}
                  </Badge>
                </div>
              </Col>
            </Row>

          </Card.Body>
        </Card>
      </Container>
    </div>
  );
};

export default SingleUserShow;