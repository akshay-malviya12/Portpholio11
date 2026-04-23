# ##################################################################
TABLE 1: products (Core Product)
CREATE TABLE products (
    id              BIGSERIAL PRIMARY KEY,

    name            VARCHAR(200) NOT NULL,
    slug            VARCHAR(220) UNIQUE NOT NULL,

    short_desc      VARCHAR(300),
    description     TEXT,

    sku             VARCHAR(100) UNIQUE NOT NULL,

    status          VARCHAR(30) NOT NULL DEFAULT 'draft'
                    CHECK (status IN (
                        'draft',
                        'active',
                        'inactive',
                        'out_of_stock',
                        'blocked'
                    )),

    created_by      BIGINT REFERENCES users(id),
    created_at      TIMESTAMP DEFAULT NOW(),
    updated_at      TIMESTAMP DEFAULT NOW()
);

🗄️ TABLE 2: product_images (Images / Thumbnail)
CREATE TABLE product_images (
    id              BIGSERIAL PRIMARY KEY,

    product_id      BIGINT REFERENCES products(id) ON DELETE CASCADE,

    image_url       TEXT NOT NULL,
    image_public_id TEXT,

    is_primary      BOOLEAN DEFAULT FALSE,

    created_at      TIMESTAMP DEFAULT NOW()
);


✔ Multiple images
✔ One primary image

🗄️ TABLE 3: product_pricing (Price & Discount)
CREATE TABLE product_pricing (
    id              BIGSERIAL PRIMARY KEY,

    product_id      BIGINT UNIQUE REFERENCES products(id) ON DELETE CASCADE,

    price           NUMERIC(10,2) NOT NULL,
    discount_price  NUMERIC(10,2),

    currency        VARCHAR(10) DEFAULT 'INR',

    valid_from      TIMESTAMP DEFAULT NOW(),
    valid_to        TIMESTAMP
);

🗄️ TABLE 4: product_inventory (Stock Management)
CREATE TABLE product_inventory (
    id              BIGSERIAL PRIMARY KEY,

    product_id      BIGINT UNIQUE REFERENCES products(id) ON DELETE CASCADE,

    stock_quantity  INT NOT NULL DEFAULT 0,
    low_stock_limit INT DEFAULT 5,

    updated_at      TIMESTAMP DEFAULT NOW()
);

🗄️ TABLE 5: categories
CREATE TABLE categories (
    id          BIGSERIAL PRIMARY KEY,
    name        VARCHAR(100) UNIQUE NOT NULL,
    slug        VARCHAR(120) UNIQUE NOT NULL,
    created_at  TIMESTAMP DEFAULT NOW()
);

🗄️ TABLE 6: product_categories (Many-to-Many)
CREATE TABLE product_categories (
    product_id  BIGINT REFERENCES products(id) ON DELETE CASCADE,
    category_id BIGINT REFERENCES categories(id) ON DELETE CASCADE,
    PRIMARY KEY (product_id, category_id)
);

🧠 PRODUCT STATUS FLOW
draft → active → out_of_stock
        ↓
      inactive / blocked

🔄 BUSINESS LOGIC (Pseudo Code)
🔹 Create Product
INSERT product (status = draft)
UPLOAD images
SET one image as primary
SET price & inventory

🔹 Activate Product
IF price AND stock available
   UPDATE product status = active

🔹 Stock Update
IF stock_quantity == 0
   UPDATE product status = out_of_stock

🔹 Product Listing (Frontend)
FETCH products
JOIN images (is_primary = true)
JOIN pricing
JOIN inventory
WHERE status = active