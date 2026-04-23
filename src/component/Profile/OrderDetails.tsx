// import { Card, Button } from "react-bootstrap";

// const OrderDetails = () => {
//     return (
//         <Card className="shadow-sm p-3 mt-2 mb-2"  style={{ height: "275px" }} >
//             <h5 className="fw-bold mb-1 text-center mt-2 small">Order Details</h5>
//             <div className="small-fs">
//               <p><strong>Total Orders:</strong> 12</p>
//               <p><strong>Pending Orders:</strong> 3</p>
//               <p><strong>Completed Orders:</strong> 9</p>
//               <p><strong>Cancelled Orders:</strong> 1</p>
//               <p><strong>Total Spent:</strong> ₹48,500</p>
//             </div>
//             <Button size="sm" variant="outline-primary" className="mt-1">
//                 View All Orders
//             </Button>
//         </Card>
//     )
// }

// export default OrderDetails;

import { Card, Row, Col, Button } from "react-bootstrap";

const OrderDetailsCard = () => {
  return (
    <Card className="shadow-sm p-2 mt-2 mb-2">
      <h5 className="fw-bold mb-2 text-center mt-1">Order Details</h5>

      {/* First Row: Total + Pending */}
      <Row className="mb-1">
        <Col xs={6} className="d-flex justify-content-start">
          <span className="text-muted me-1"><strong>Total Orders:</strong></span>
          <span className="fw-semibold">12</span>
        </Col>
        <Col xs={6} className="d-flex justify-content-start">
          <span className="text-muted me-1"><strong>Pending Orders:</strong></span>
          <span className="fw-semibold">1</span>
        </Col>
      </Row>

      {/* Second Row: Completed + Cancelled */}
      <Row className="mb-1">
        <Col xs={6} className="d-flex justify-content-start">
          <span className="text-muted me-1"><strong>Completed Orders:</strong></span>
          <span className="fw-semibold">9</span>
        </Col>
        <Col xs={6} className="d-flex justify-content-start">
          <span className="text-muted me-1"><strong>Cancelled Orders:</strong></span>
          <span className="fw-semibold">1</span>
        </Col>
      </Row>

      {/* Third Row: Total Spent */}
      <Row className="mb-0">
        <Col xs={12} className="d-flex justify-content-start">
          <span className="text-muted me-1"><strong>Total Spent:</strong></span>
          <span className="fw-semibold">₹48,500</span>
        </Col>
      </Row>

      {/* Button Centered */}
      <div className="d-flex justify-content-center mt-4">
        <Button size="sm"  variant="primary"
            className="w-100 w-md-75 w-lg-50">
          View All Orders
        </Button>
      </div>

      
    </Card>
  );
};

export default OrderDetailsCard;
