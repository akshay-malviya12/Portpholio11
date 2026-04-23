# #############################################################################
1️⃣ CART DATABASE (EXPERT LEVEL)
🗄️ carts
CREATE TABLE carts (
    id          BIGSERIAL PRIMARY KEY,
    user_id     BIGINT REFERENCES users(id) ON DELETE CASCADE,
    status      VARCHAR(20) DEFAULT 'active', -- active, checked_out
    created_at  TIMESTAMP DEFAULT NOW(),
    updated_at  TIMESTAMP DEFAULT NOW()
);

🗄️ cart_items
CREATE TABLE cart_items (
    id          BIGSERIAL PRIMARY KEY,
    cart_id     BIGINT REFERENCES carts(id) ON DELETE CASCADE,
    product_id  BIGINT REFERENCES products(id),
    quantity    INT NOT NULL CHECK (quantity > 0),
    price       NUMERIC(10,2) NOT NULL, -- snapshot price
    created_at  TIMESTAMP DEFAULT NOW()
);


📌 Why snapshot price?
➡️ Product price change ho jaye to cart impact na ho

📦 2️⃣ ORDER DATABASE (PRO LEVEL)
🗄️ orders
CREATE TABLE orders (
    id              BIGSERIAL PRIMARY KEY,

    user_id         BIGINT REFERENCES users(id),
    order_number    VARCHAR(50) UNIQUE NOT NULL,

    status          VARCHAR(30) NOT NULL
                    CHECK (status IN (
                        'pending',
                        'paid',
                        'shipped',
                        'delivered',
                        'cancelled'
                    )),

    total_amount    NUMERIC(12,2) NOT NULL,

    created_at      TIMESTAMP DEFAULT NOW(),
    updated_at      TIMESTAMP DEFAULT NOW()
);

🗄️ order_items
CREATE TABLE order_items (
    id          BIGSERIAL PRIMARY KEY,
    order_id    BIGINT REFERENCES orders(id) ON DELETE CASCADE,
    product_id  BIGINT REFERENCES products(id),
    quantity    INT NOT NULL,
    price       NUMERIC(10,2) NOT NULL
);


📌 Order = immutable snapshot (industry rule)

💳 3️⃣ PAYMENT DATABASE (REAL WORLD)
🗄️ payments
CREATE TABLE payments (
    id              BIGSERIAL PRIMARY KEY,

    order_id        BIGINT REFERENCES orders(id),
    user_id         BIGINT REFERENCES users(id),

    payment_method  VARCHAR(30), -- card, upi, netbanking
    payment_gateway VARCHAR(50), -- razorpay, stripe

    transaction_id  VARCHAR(100) UNIQUE,
    amount          NUMERIC(12,2),

    status          VARCHAR(30)
                    CHECK (status IN (
                        'initiated',
                        'success',
                        'failed',
                        'refunded'
                    )),

    created_at      TIMESTAMP DEFAULT NOW()
);


📌 Payment retry possible → multiple rows per order allowed

🔌 4️⃣ PRODUCT APIs (INDUSTRY STANDARD)
🔹 Product APIs
POST   /api/products
GET    /api/products
GET    /api/products/{slug}
PUT    /api/products/{id}
DELETE /api/products/{id}

🔹 Cart APIs
POST   /api/cart/add
PUT    /api/cart/update
DELETE /api/cart/remove/{itemId}
GET    /api/cart

🔹 Order APIs
POST   /api/orders/create
GET    /api/orders
GET    /api/orders/{orderId}
PUT    /api/orders/{orderId}/cancel

🔹 Payment APIs
POST   /api/payments/initiate
POST   /api/payments/verify
GET    /api/payments/{orderId}

🧠 BUSINESS FLOW (SHORT & STRONG)
Add to Cart
 → Create Order
 → Initiate Payment
 → Payment Success
 → Order Paid
 → Reduce Inventory

🧩 5️⃣ ER DIAGRAM (INTERVIEW READY)
USERS
  |
  | 1
  |____ CARTS
          |
          | 1
          |____ CART_ITEMS ____ PRODUCTS
                                |
                                | 1
                                |____ PRODUCT_IMAGES
                                |____ PRODUCT_PRICING
                                |____ PRODUCT_INVENTORY

USERS
  |
  | 1
  |____ ORDERS
          |
          | 1
          |____ ORDER_ITEMS ____ PRODUCTS

ORDERS
  |
  | 1
  |____ PAYMENTS