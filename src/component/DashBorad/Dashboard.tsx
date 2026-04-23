import React from "react";
import { Card, Row, Col, Container } from "react-bootstrap";
import PieChart from './Chart';
import BarChart from "./Chartbar";
import LineChart from "./Linechart";
// import SalesTable from "./SalesTable";
import TopSellingProducts from "./TopSellingProduct";
import  RecentOrders from "./RecentOrders";
import LowStockProducts from "./LowStockProduct";


function Dashboard() {
  return (
    <Container fluid className="p-3">
      <h2 className="mb-4 text-center text-md-start responsive-text">Dashboard Overview</h2>

      {/* Summary Cards */}
      <Row className="g-3">
        <Col xs={10} lg={4} md={6} sm={12}>
          <Card className="h-100 w-100  mx-auto">
            <Card.Body className="py-2 px-3 responsive-text">
              <Card.Title className="responsive-text">Customer</Card.Title>
              <Card.Text className="">1200 Active Customer</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col xs={10} lg={4} md={6} sm={12}>
          <Card className="h-100 w-100 mx-auto">
            <Card.Body className="py-2 px-3 responsive-text">
              <Card.Title>Sales</Card.Title>
              <Card.Text>$45,000 Revenue</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col xs={10} lg={4} md={12} sm={12}>
          <Card className="h-100 w-100 mx-auto">
            <Card.Body className="py-2 px-3 responsive-text">
              <Card.Title className="fs-5">Performance</Card.Title>
              <Card.Text className="fs-6">85% Efficiency</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col xs={10} lg={4} md={12} sm={12}>
          <Card className="h-100 w-100 mx-auto">
            <Card.Body className="py-2 px-3 responsive-text">
              <Card.Title className="fs-5">Orders</Card.Title>
              <Card.Text className="fs-6">1200</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col xs={10} lg={4} md={12} sm={12}>
          <Card className="h-100 w-100 mx-auto">
            <Card.Body className="py-2 px-3 responsive-text">
              <Card.Title className="fs-5">Average order value</Card.Title>
              <Card.Text className="fs-6">1990</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Chart Cards */}
      <Row className="g-3 mt-3">
        <Col xs={10} lg={4} md={6} sm={12}>
          <Card className="h-100 w-100 mx-auto">
            <Card.Body className="py-2 px-3 responsive-text">
              <Card.Title className="fs-5">Orders by Status</Card.Title>
              <div style={{ height: '25vh' }}>
                <PieChart />
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col xs={10} lg={4} md={6} sm={12}>
          <Card className="h-100 w-100 mx-auto">
            <Card.Body className="py-2 px-3 responsive-text">
              <Card.Title className="fs-5">Sales Overview</Card.Title>
              <div style={{ height: '25vh' }}>
                <BarChart />
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col xs={10} lg={4} md={12} sm={12}>
          <Card className="h-100 w-100 mx-auto">
            <Card.Body className="py-2 px-3 responsive-text">
              <Card.Title className="fs-5">Profit Trend</Card.Title>
              <div style={{ height: '25vh' }}>
                <LineChart />
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
   {/*  Show data in tables  */}
            {/* <Row className="g-3 mt-3">
        <Col xs={10} lg={4} md={6} sm={12}>
        <SalesTable/>
        </Col>
      </Row> */}
 
<Row className="g-3 mt-3">
        <Col xs={10} lg={4} md={6} sm={12}>
          <Card className="h-100 w-100 mx-auto">
            <Card.Body className="py-2 px-3 responsive-text">
              {/* <Card.Title className="fs-5">Recent Order</Card.Title> */}
              <div style={{ height: '' }}>
                <RecentOrders/>
                
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col xs={10} lg={4} md={6} sm={12}>
          <Card className="h-100 w- mx-auto">
            <Card.Body className="py-2 px-3 responsive-text">
              {/* <Card.Title className="fs-5">Top Selling Products</Card.Title> */}
              <div style={{ height: '25vh' }}>
                <TopSellingProducts/>
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col xs={10} lg={4} md={12} sm={12}>
          <Card className="h-100 w-100 mx-auto">
            <Card.Body className="py-2 px-3 responsive-text">
              {/* <Card.Title className="fs-5">Profit Trend</Card.Title> */}
              <div style={{ height: '25vh' }}>
                <LowStockProducts/>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

    </Container>
  );
}

export default Dashboard;

// import React from "react";
// import { Container, Row, Col, Card, Button, Table, ProgressBar } from "react-bootstrap";

// function Dashboard() {
//   return (
//     <Container fluid className="py-4">

//       {/* ===== HEADER / WELCOME ===== */}
//       <Row className="mb-4">
//         <Col>
//           <h2>Welcome Back, Akshay!</h2>
//           <p className="text-muted">Here's a quick overview of your account.</p>
//         </Col>
//       </Row>

//       {/* ===== METRICS CARDS ===== */}
//       <Row className="g-4 mb-4">
//         <Col md={3}>
//           <Card className="shadow-sm p-3 text-center">
//             <h6>Total Orders</h6>
//             <h3>1,250</h3>
//             <ProgressBar now={75} variant="success" />
//           </Card>
//         </Col>

//         <Col md={3}>
//           <Card className="shadow-sm p-3 text-center">
//             <h6>Total Revenue</h6>
//             <h3>₹5,20,000</h3>
//             <ProgressBar now={60} variant="info" />
//           </Card>
//         </Col>

//         <Col md={3}>
//           <Card className="shadow-sm p-3 text-center">
//             <h6>Active Users</h6>
//             <h3>890</h3>
//             <ProgressBar now={80} variant="warning" />
//           </Card>
//         </Col>

//         <Col md={3}>
//           <Card className="shadow-sm p-3 text-center">
//             <h6>Pending Orders</h6>
//             <h3>24</h3>
//             <ProgressBar now={30} variant="danger" />
//           </Card>
//         </Col>
//       </Row>

//       {/* ===== RECENT ORDERS TABLE ===== */}
//       <Row className="mb-4">
//         <Col>
//           <Card className="shadow-sm p-4">
//             <h5 className="mb-3">Recent Orders</h5>
//             <Table striped bordered hover responsive>
//               <thead>
//                 <tr>
//                   <th>Order ID</th>
//                   <th>Customer</th>
//                   <th>Date</th>
//                   <th>Status</th>
//                   <th>Total</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 <tr>
//                   <td>#ORD1001</td>
//                   <td>Rahul Sharma</td>
//                   <td>15 Feb 2026</td>
//                   <td className="text-success">Delivered</td>
//                   <td>₹2,499</td>
//                 </tr>
//                 <tr>
//                   <td>#ORD1002</td>
//                   <td>Priya Singh</td>
//                   <td>14 Feb 2026</td>
//                   <td className="text-warning">Shipped</td>
//                   <td>₹1,199</td>
//                 </tr>
//                 <tr>
//                   <td>#ORD1003</td>
//                   <td>Rohit Kumar</td>
//                   <td>13 Feb 2026</td>
//                   <td className="text-danger">Cancelled</td>
//                   <td>₹899</td>
//                 </tr>
//               </tbody>
//             </Table>
//           </Card>
//         </Col>
//       </Row>

//       {/* ===== QUICK ACTIONS ===== */}
//       <Row className="g-4">
//         <Col md={4}>
//           <Card className="shadow-sm p-4 text-center">
//             <h6>Add New Product</h6>
//             <Button variant="primary">Add Product</Button>
//           </Card>
//         </Col>

//         <Col md={4}>
//           <Card className="shadow-sm p-4 text-center">
//             <h6>View Users</h6>
//             <Button variant="info">View All Users</Button>
//           </Card>
//         </Col>

//         <Col md={4}>
//           <Card className="shadow-sm p-4 text-center">
//             <h6>Generate Report</h6>
//             <Button variant="success">Download Report</Button>
//           </Card>
//         </Col>
//       </Row>

//     </Container>
//   );
// }

// export default Dashboard;






// import React from "react";
// import { Container, Row, Col, Card, Table, Button, ProgressBar } from "react-bootstrap";

// function Dashboard() {
//   return (
//     <Container fluid className="py-4">

//       {/* ===== HEADER ===== */}
//       <Row className="mb-4">
//         <Col>
//           <h2>Admin Dashboard</h2>
//           <p className="text-muted">Manage products, users, orders, and track business metrics.</p>
//         </Col>
//       </Row>

//       {/* ===== METRICS CARDS ===== */}
//       <Row className="g-4 mb-4">
//         <Col md={3}>
//           <Card className="shadow-sm p-3 text-center">
//             <h6>Total Orders</h6>
//             <h3>1,250</h3>
//             <ProgressBar now={75} variant="success" />
//           </Card>
//         </Col>

//         <Col md={3}>
//           <Card className="shadow-sm p-3 text-center">
//             <h6>Total Revenue</h6>
//             <h3>₹5,20,000</h3>
//             <ProgressBar now={60} variant="info" />
//           </Card>
//         </Col>

//         <Col md={3}>
//           <Card className="shadow-sm p-3 text-center">
//             <h6>Total Users</h6>
//             <h3>890</h3>
//             <ProgressBar now={80} variant="warning" />
//           </Card>
//         </Col>

//         <Col md={3}>
//           <Card className="shadow-sm p-3 text-center">
//             <h6>Pending Orders</h6>
//             <h3>24</h3>
//             <ProgressBar now={30} variant="danger" />
//           </Card>
//         </Col>
//       </Row>

//       {/* ===== RECENT ORDERS TABLE ===== */}
//       <Row className="mb-4">
//         <Col>
//           <Card className="shadow-sm p-4">
//             <h5 className="mb-3">Recent Orders</h5>
//             <Table striped bordered hover responsive>
//               <thead>
//                 <tr>
//                   <th>Order ID</th>
//                   <th>Customer</th>
//                   <th>Date</th>
//                   <th>Status</th>
//                   <th>Total</th>
//                   <th>Action</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 <tr>
//                   <td>#ORD1001</td>
//                   <td>Rahul Sharma</td>
//                   <td>15 Feb 2026</td>
//                   <td className="text-success">Delivered</td>
//                   <td>₹2,499</td>
//                   <td>
//                     <Button size="sm" variant="outline-dark">View</Button>
//                   </td>
//                 </tr>
//                 <tr>
//                   <td>#ORD1002</td>
//                   <td>Priya Singh</td>
//                   <td>14 Feb 2026</td>
//                   <td className="text-warning">Shipped</td>
//                   <td>₹1,199</td>
//                   <td>
//                     <Button size="sm" variant="outline-dark">Track</Button>
//                   </td>
//                 </tr>
//               </tbody>
//             </Table>
//           </Card>
//         </Col>
//       </Row>

//       {/* ===== USER MANAGEMENT ===== */}
//       <Row className="mb-4">
//         <Col>
//           <Card className="shadow-sm p-4">
//             <h5 className="mb-3">User Management</h5>
//             <Table striped bordered hover responsive>
//               <thead>
//                 <tr>
//                   <th>User ID</th>
//                   <th>Name</th>
//                   <th>Email</th>
//                   <th>Role</th>
//                   <th>Status</th>
//                   <th>Action</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 <tr>
//                   <td>#USR1001</td>
//                   <td>Rahul Sharma</td>
//                   <td>rahul@email.com</td>
//                   <td>User</td>
//                   <td className="text-success">Active</td>
//                   <td>
//                     <Button size="sm" variant="outline-danger">Suspend</Button>
//                   </td>
//                 </tr>
//                 <tr>
//                   <td>#USR1002</td>
//                   <td>Priya Singh</td>
//                   <td>priya@email.com</td>
//                   <td>User</td>
//                   <td className="text-success">Active</td>
//                   <td>
//                     <Button size="sm" variant="outline-danger">Suspend</Button>
//                   </td>
//                 </tr>
//               </tbody>
//             </Table>
//             <Button variant="primary">Add New User</Button>
//           </Card>
//         </Col>
//       </Row>

//       {/* ===== PRODUCT MANAGEMENT ===== */}
//       <Row className="mb-4">
//         <Col>
//           <Card className="shadow-sm p-4">
//             <h5 className="mb-3">Product Management</h5>
//             <Table striped bordered hover responsive>
//               <thead>
//                 <tr>
//                   <th>Product ID</th>
//                   <th>Name</th>
//                   <th>Stock</th>
//                   <th>Price</th>
//                   <th>Action</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 <tr>
//                   <td>#PRD1001</td>
//                   <td>Smartphone</td>
//                   <td>120</td>
//                   <td>₹15,999</td>
//                   <td>
//                     <Button size="sm" variant="outline-primary">Edit</Button>{" "}
//                     <Button size="sm" variant="outline-danger">Delete</Button>
//                   </td>
//                 </tr>
//                 <tr>
//                   <td>#PRD1002</td>
//                   <td>Laptop</td>
//                   <td>50</td>
//                   <td>₹45,999</td>
//                   <td>
//                     <Button size="sm" variant="outline-primary">Edit</Button>{" "}
//                     <Button size="sm" variant="outline-danger">Delete</Button>
//                   </td>
//                 </tr>
//               </tbody>
//             </Table>
//             <Button variant="success">Add New Product</Button>
//           </Card>
//         </Col>
//       </Row>

//     </Container>
//   );
// }

// export default Dashboard;





// import React from "react";
// import { Container, Row, Col, Card, Table, Button, ProgressBar } from "react-bootstrap";

// function Dashboard() {
//   return (
//     <Container fluid className="py-4">

//       {/* ===== HEADER ===== */}
//       <Row className="mb-4">
//         <Col>
//           <h2>Admin Dashboard</h2>
//           <p className="text-muted">Manage products, users, and orders efficiently.</p>
//         </Col>
//       </Row>

//       {/* ===== METRICS CARDS ===== */}
//       <Row className="g-4 mb-4">
//         <Col md={3}>
//           <Card className="shadow-sm p-3 text-center">
//             <h6>Total Orders</h6>
//             <h3>1,250</h3>
//             <ProgressBar now={75} variant="success" />
//           </Card>
//         </Col>

//         <Col md={3}>
//           <Card className="shadow-sm p-3 text-center">
//             <h6>Total Revenue</h6>
//             <h3>₹5,20,000</h3>
//             <ProgressBar now={60} variant="info" />
//           </Card>
//         </Col>

//         <Col md={3}>
//           <Card className="shadow-sm p-3 text-center">
//             <h6>Total Users</h6>
//             <h3>890</h3>
//             <ProgressBar now={80} variant="warning" />
//           </Card>
//         </Col>

//         <Col md={3}>
//           <Card className="shadow-sm p-3 text-center">
//             <h6>Total Products</h6>
//             <h3>120</h3>
//             <ProgressBar now={50} variant="primary" />
//           </Card>
//         </Col>
//       </Row>

//       {/* ===== RECENT ORDERS ===== */}
//       <Row className="mb-4">
//         <Col md={12}>
//           <Card className="shadow-sm p-4">
//             <h5 className="mb-3">Recent Orders</h5>
//             <Table striped bordered hover responsive>
//               <thead>
//                 <tr>
//                   <th>Order ID</th>
//                   <th>Customer</th>
//                   <th>Date</th>
//                   <th>Status</th>
//                   <th>Total</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 <tr>
//                   <td>#ORD1001</td>
//                   <td>Rahul Sharma</td>
//                   <td>15 Feb 2026</td>
//                   <td className="text-success">Delivered</td>
//                   <td>₹2,499</td>
//                 </tr>
//                 <tr>
//                   <td>#ORD1002</td>
//                   <td>Priya Singh</td>
//                   <td>14 Feb 2026</td>
//                   <td className="text-warning">Shipped</td>
//                   <td>₹1,199</td>
//                 </tr>
//                 <tr>
//                   <td>#ORD1003</td>
//                   <td>Rohit Kumar</td>
//                   <td>13 Feb 2026</td>
//                   <td className="text-danger">Cancelled</td>
//                   <td>₹899</td>
//                 </tr>
//               </tbody>
//             </Table>
//             <Button variant="primary">View All Orders</Button>
//           </Card>
//         </Col>
//       </Row>

//       {/* ===== RECENT USERS ===== */}
//       <Row className="mb-4">
//         <Col md={12}>
//           <Card className="shadow-sm p-4">
//             <h5 className="mb-3">Recent Users</h5>
//             <Table striped bordered hover responsive>
//               <thead>
//                 <tr>
//                   <th>User ID</th>
//                   <th>Name</th>
//                   <th>Email</th>
//                   <th>Role</th>
//                   <th>Status</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 <tr>
//                   <td>#USR1001</td>
//                   <td>Rahul Sharma</td>
//                   <td>rahul@email.com</td>
//                   <td>User</td>
//                   <td className="text-success">Active</td>
//                 </tr>
//                 <tr>
//                   <td>#USR1002</td>
//                   <td>Priya Singh</td>
//                   <td>priya@email.com</td>
//                   <td>User</td>
//                   <td className="text-success">Active</td>
//                 </tr>
//                 <tr>
//                   <td>#USR1003</td>
//                   <td>Rohit Kumar</td>
//                   <td>rohit@email.com</td>
//                   <td>User</td>
//                   <td className="text-warning">Suspended</td>
//                 </tr>
//               </tbody>
//             </Table>
//             <Button variant="info">Manage Users</Button>
//           </Card>
//         </Col>
//       </Row>

//       {/* ===== RECENT PRODUCTS ===== */}
//       <Row className="mb-4">
//         <Col md={12}>
//           <Card className="shadow-sm p-4">
//             <h5 className="mb-3">Recent Products</h5>
//             <Table striped bordered hover responsive>
//               <thead>
//                 <tr>
//                   <th>Product ID</th>
//                   <th>Name</th>
//                   <th>Stock</th>
//                   <th>Price</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 <tr>
//                   <td>#PRD1001</td>
//                   <td>Smartphone</td>
//                   <td>120</td>
//                   <td>₹15,999</td>
//                 </tr>
//                 <tr>
//                   <td>#PRD1002</td>
//                   <td>Laptop</td>
//                   <td>50</td>
//                   <td>₹45,999</td>
//                 </tr>
//                 <tr>
//                   <td>#PRD1003</td>
//                   <td>Headphones</td>
//                   <td>200</td>
//                   <td>₹1,999</td>
//                 </tr>
//               </tbody>
//             </Table>
//             <Button variant="success">Manage Products</Button>
//           </Card>
//         </Col>
//       </Row>

//     </Container>
//   );
// }

// export default Dashboard;


