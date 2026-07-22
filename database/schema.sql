-- Database Schema for Water Sales Management System

-- Users table (includes both admin and customers)
CREATE TABLE Users (
    id INT IDENTITY(1,1) PRIMARY KEY,
    username NVARCHAR(50) UNIQUE NOT NULL,
    email NVARCHAR(100) UNIQUE NOT NULL,
    password_hash NVARCHAR(255) NOT NULL,
    full_name NVARCHAR(100) NOT NULL,
    phone NVARCHAR(20),
    address NVARCHAR(255),
    role NVARCHAR(20) NOT NULL CHECK (role IN ('admin', 'customer')),
    created_at DATETIME DEFAULT GETDATE(),
    updated_at DATETIME DEFAULT GETDATE(),
    is_active BIT DEFAULT 1
);

-- Products table (water products)
CREATE TABLE Products (
    id INT IDENTITY(1,1) PRIMARY KEY,
    name NVARCHAR(100) NOT NULL,
    description NVARCHAR(500),
    price DECIMAL(10,2) NOT NULL,
    volume_ml INT NOT NULL, -- volume in milliliters
    category NVARCHAR(50) NOT NULL, -- e.g., 'mineral', 'purified', 'sparkling'
    brand NVARCHAR(100),
    image_url NVARCHAR(255),
    stock_quantity INT DEFAULT 0,
    is_available BIT DEFAULT 1,
    created_at DATETIME DEFAULT GETDATE(),
    updated_at DATETIME DEFAULT GETDATE()
);

-- Orders table
CREATE TABLE Orders (
    id INT IDENTITY(1,1) PRIMARY KEY,
    user_id INT NOT NULL FOREIGN KEY REFERENCES Users(id),
    order_date DATETIME DEFAULT GETDATE(),
    total_amount DECIMAL(10,2) NOT NULL,
    status NVARCHAR(20) NOT NULL CHECK (status IN ('pending', 'confirmed', 'preparing', 'delivering', 'completed', 'cancelled')),
    delivery_address NVARCHAR(255),
    delivery_phone NVARCHAR(20),
    notes NVARCHAR(500),
    created_at DATETIME DEFAULT GETDATE(),
    updated_at DATETIME DEFAULT GETDATE()
);

-- OrderItems table (products in each order)
CREATE TABLE OrderItems (
    id INT IDENTITY(1,1) PRIMARY KEY,
    order_id INT NOT NULL FOREIGN KEY REFERENCES Orders(id) ON DELETE CASCADE,
    product_id INT NOT NULL FOREIGN KEY REFERENCES Products(id),
    quantity INT NOT NULL CHECK (quantity > 0),
    unit_price DECIMAL(10,2) NOT NULL,
    subtotal DECIMAL(10,2) NOT NULL
);

-- Categories table
CREATE TABLE Categories (
    id INT IDENTITY(1,1) PRIMARY KEY,
    name NVARCHAR(50) UNIQUE NOT NULL,
    description NVARCHAR(255),
    created_at DATETIME DEFAULT GETDATE()
);

-- Inventory table (stock management)
CREATE TABLE Inventory (
    id INT IDENTITY(1,1) PRIMARY KEY,
    product_id INT NOT NULL FOREIGN KEY REFERENCES Products(id),
    quantity INT NOT NULL DEFAULT 0,
    last_updated DATETIME DEFAULT GETDATE(),
    location NVARCHAR(100),
    batch_number NVARCHAR(50)
);

-- Suppliers table
CREATE TABLE Suppliers (
    id INT IDENTITY(1,1) PRIMARY KEY,
    name NVARCHAR(100) NOT NULL,
    contact_person NVARCHAR(100),
    phone NVARCHAR(20),
    email NVARCHAR(100),
    address NVARCHAR(255),
    created_at DATETIME DEFAULT GETDATE(),
    is_active BIT DEFAULT 1
);

-- SupplierProducts table (which products come from which suppliers)
CREATE TABLE SupplierProducts (
    id INT IDENTITY(1,1) PRIMARY KEY,
    supplier_id INT NOT NULL FOREIGN KEY REFERENCES Suppliers(id),
    product_id INT NOT NULL FOREIGN KEY REFERENCES Products(id),
    supply_price DECIMAL(10,2) NOT NULL,
    min_order_quantity INT DEFAULT 1,
    lead_time_days INT DEFAULT 3
);

-- Insert default admin user (password: admin123)
INSERT INTO Users (username, email, password_hash, full_name, role) 
VALUES ('admin', 'admin@waterstore.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'System Administrator', 'admin');

-- Insert default categories
INSERT INTO Categories (name, description) VALUES 
('Mineral Water', 'Natural mineral water with essential minerals'),
('Purified Water', 'Water that has been purified through various processes'),
('Sparkling Water', 'Carbonated water with natural or added carbonation'),
('Alkaline Water', 'Water with higher pH level for health benefits');

-- Insert sample products
INSERT INTO Products (name, description, price, volume_ml, category, brand, stock_quantity) VALUES 
('Mineral Water 500ml', 'Natural mineral water from mountain springs', 5.00, 500, 'Mineral Water', 'AquaPure', 100),
('Purified Water 1L', 'Advanced purified drinking water', 8.00, 1000, 'Purified Water', 'PureLife', 150),
('Sparkling Water 330ml', 'Refreshing carbonated mineral water', 6.50, 330, 'Sparkling Water', 'Bubbles', 80),
('Alkaline Water 750ml', 'High pH water for wellness', 12.00, 750, 'Alkaline Water', 'pHBalance', 60);
