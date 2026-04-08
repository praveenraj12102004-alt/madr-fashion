-- MADR FASHION BRAND - MySQL Schema
CREATE DATABASE IF NOT EXISTS madr_fashion;
USE madr_fashion;

CREATE TABLE IF NOT EXISTS products (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    image_url VARCHAR(500),
    description TEXT,
    color VARCHAR(100),
    category VARCHAR(100) DEFAULT 'T-Shirt',
    is_new_arrival BOOLEAN DEFAULT FALSE,
    is_best_seller BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS contacts (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255),
    whatsapp VARCHAR(20),
    address TEXT,
    message TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS custom_orders (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255),
    design_image VARCHAR(500),
    custom_text VARCHAR(500),
    size VARCHAR(10),
    color VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Sample products
INSERT INTO products (name, price, image_url, description, color, is_new_arrival, is_best_seller) VALUES
('Classic White Essential', 899.00, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600', 'Premium 100% cotton essential tee. Crafted for the modern man who values simplicity and comfort.', 'White', TRUE, TRUE),
('Midnight Black Tee', 999.00, 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=600', 'Bold, minimal black tee made from premium organic cotton. A wardrobe staple.', 'Black', TRUE, FALSE),
('Stone Grey Comfort', 849.00, 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600', 'Soft-washed grey tee with a relaxed fit. Perfect for everyday wear.', 'Grey', FALSE, TRUE),
('Navy Blue Polo', 1099.00, 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600', 'Refined navy polo with premium stitching. Smart casual perfection.', 'Navy', TRUE, FALSE),
('Olive Green Crew', 949.00, 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=600', 'Earth-toned crew neck tee with a lived-in feel. Sustainable and stylish.', 'Olive', FALSE, TRUE),
('Rust Oversized Tee', 1149.00, 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600', 'Relaxed oversized fit in a warm rust hue. The statement piece your wardrobe needs.', 'Rust', TRUE, TRUE);
