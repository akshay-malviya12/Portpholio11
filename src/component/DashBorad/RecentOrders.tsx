import React from "react";
import { Card, Table, Badge } from "react-bootstrap";

const RecentOrders = () => {
  const orders = [
    {
      id: "#ORD1234",
      customer: "Rohit Sharma",
      amount: "₹2,450",
      status: "Delivered",
      date: "12 May 2024",
    },
    {
      id: "#ORD1233",
      customer: "Priya Verma",
      amount: "₹1,980",
      status: "Processing",
      date: "12 May 2024",
    },
    {
      id: "#ORD1232",
      customer: "Amit Patel",
      amount: "₹3,200",
      status: "Shipped",
      date: "11 May 2024",
    },
    {
      id: "#ORD1232",
      customer: "Amit Patel",
      amount: "₹3,200",
      status: "Shipped",
      date: "11 May 2024",
    },
    {
      id: "#ORD1231",
      customer: "Neha Singh",
      amount: "₹950",
      status: "Cancelled",
      date: "11 May 2024",
    },
  ];

  const getStatusVariant = (status:string) => {
    switch (status) {
      case "Delivered":
        return "success";
      case "Processing":
        return "primary";
      case "Shipped":
        return "warning";
      case "Cancelled":
        return "danger";
      default:
        return "secondary";
    }
  };

  return (
 <div>
        {/* 🔝 Header */}
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="fw-bold mb-0">Recent Orders</h5>
          <small className="text-primary" style={{ cursor: "pointer" }}>
            View All
          </small>
        </div>

        {/* 📊 Table */}
        <div className="table-responsive">
          <Table hover className="align-middle mb-0 small-table" >
            <thead className="table-light">
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order, index) => (
                <tr key={index}>
                  <td className="fw-semibold">{order.id}</td>
                  <td>{order.customer}</td>
                  <td>{order.amount}</td>
                  <td>
                    <Badge bg={getStatusVariant(order.status)}>
                      {order.status}
                    </Badge>
                  </td>
                  <td className="text-muted">{order.date}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>

      </div>
  );
};

export default RecentOrders;