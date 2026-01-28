-- Demo Database Schema
-- This is a simplified version for portfolio purposes only

CREATE TABLE category(
    id INT AUTO_INCREMENT PRIMARY KEY,
    categoryName VARCHAR(100) NOT NULL,
    categoryDescription TEXT
);

CREATE TABLE subcategory(
    id INT AUTO_INCREMENT PRIMARY KEY,
    subcategory VARCHAR(100) NOT NULL
);

CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,

    category VARCHAR(100),
    subcategory VARCHAR(100),

    productName VARCHAR(150) NOT NULL,
    productCompany VARCHAR(150),

    productPrice DECIMAL(10,2),
    productPriceBeforeDiscount DECIMAL(10,2),

    productDescription TEXT,
    shippingCharge DECIMAL(10,2),

    productAvailability VARCHAR(50),

    productImage1 VARCHAR(255),
    productImage2 VARCHAR(255),
    productImage3 VARCHAR(255),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
