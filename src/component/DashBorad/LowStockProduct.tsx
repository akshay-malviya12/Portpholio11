import React from "react";
import { ListGroup, Badge, ProgressBar } from "react-bootstrap";

const LowStockProducts = () => {
  const products = [
    { id: 1, name: "Wireless Headphones", stock: 5, image: "https://via.placeholder.com/50" },
    { id: 2, name: "Smart Watch", stock: 3, image: "https://via.placeholder.com/50" },
    { id: 3, name: "Running Shoes", stock: 7, image: "https://via.placeholder.com/50" },
    { id: 4, name: "Backpack", stock: 2, image: "https://via.placeholder.com/50" },
    { id: 5, name: "Sunglasses", stock: 4, image: "https://via.placeholder.com/50" },
  ];

  const maxStock = 10; // assume max capacity

  return (
    <div>
      {/* 🔝 Header */}
      <div className="d-flex justify-content-between align-items-center mb-2">
        <h5 className="mb-0 fw-bold text-danger">Low Stock</h5>
        <small className="text-primary" style={{ fontSize: "12px", cursor: "pointer" }}>
          View All
        </small>
      </div>

      <ListGroup variant="flush">
        {products.map((product) => (
          <ListGroup.Item
            key={product.id}
            className="d-flex align-items-center gap-2 border-0 px-0 py-1"
          >
            {/* 🖼 Image */}
            <img
              src={product.image}
              alt={product.name}
              style={{
                width: "35px",
                height: "35px",
                borderRadius: "8px",
                objectFit: "cover",
              }}
            />

            {/* 📄 Info */}
            <div style={{ flex: 1 }}>
              <div className="d-flex justify-content-between">
                <span style={{ fontSize: "13px", fontWeight: "500" }}>
                  {product.name}
                </span>

                {/* 🔻 Stock Badge */}
                <Badge bg="danger" style={{ fontSize: "11px" }}>
                  {product.stock} left
                </Badge>
              </div>

              {/* 📊 Stock Level */}
              <ProgressBar
                now={(product.stock / maxStock) * 100}
                variant="danger"
                style={{ height: "4px", borderRadius: "10px" }}
                className="mt-1"
              />
            </div>
          </ListGroup.Item>
        ))}
      </ListGroup>
    </div>
  );
};

export default LowStockProducts;