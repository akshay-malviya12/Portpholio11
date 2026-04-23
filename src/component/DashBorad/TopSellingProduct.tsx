import React from "react";
import { ListGroup, ProgressBar } from "react-bootstrap";

const TopSellingProducts = () => {
  const products = [
    { id: 1, name: "Wireless Headphones", sold: 1245, image: "https://via.placeholder.com/50" },
    { id: 2, name: "Smart Watch", sold: 1102, image: "https://via.placeholder.com/50" },
    { id: 3, name: "Running Shoes", sold: 987, image: "https://via.placeholder.com/50" },
    { id: 4, name: "Backpack", sold: 785, image: "https://via.placeholder.com/50" },
    { id: 5, name: "Sunglasses", sold: 645, image: "https://via.placeholder.com/50" },
  ];

  const maxSold = Math.max(...products.map(p => p.sold));

  return (
    <div>
      {/* 🔝 Header */}
      <div className="d-flex justify-content-between align-items-center mb-2">
         <h5 className="fw-bold mb-0">Top Selling Products</h5>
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
            {/* 🖼 Small Image */}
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
                <span className="text-muted" style={{ fontSize: "12px" }}>
                  {product.sold}
                </span>
              </div>

              {/* 📊 Thin Progress */}
              <ProgressBar
                now={(product.sold / maxSold) * 100}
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

export default TopSellingProducts;