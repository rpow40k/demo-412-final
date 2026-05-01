-- Drop tables if they exist
DROP TABLE IF EXISTS Reservation;
DROP TABLE IF EXISTS Staff;
DROP TABLE IF EXISTS dining_table;
DROP TABLE IF EXISTS Restaurant;
DROP TABLE IF EXISTS Customer;

-- Customer table
CREATE TABLE Customer (
    customer_id INT PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    phone_num VARCHAR(20),
    email VARCHAR(100),
    comments TEXT
);

-- Restaurant table
CREATE TABLE Restaurant (
    restaurant_id INT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    street_address VARCHAR(200),
    city VARCHAR(100),
    state VARCHAR(50),
    zip_code VARCHAR(10),
    phone_num VARCHAR(20),
    cuisine VARCHAR(50),
    capacity INT,
    opening_time TIME,
    closing_time TIME
);

-- Dining table belongs to a restaurant
CREATE TABLE dining_table (
    table_num INT NOT NULL,
    restaurant_id INT NOT NULL,
    num_can_seat INT,
    in_or_outside VARCHAR(10) CHECK (in_or_outside IN ('inside', 'outside')),
    PRIMARY KEY (table_num, restaurant_id),
    FOREIGN KEY (restaurant_id) REFERENCES Restaurant(restaurant_id)
);

-- Staff works in a Restaurant
CREATE TABLE Staff (
    staff_id INT PRIMARY KEY,
    restaurant_id INT NOT NULL,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    access_level VARCHAR(50),
    FOREIGN KEY (restaurant_id) REFERENCES Restaurant(restaurant_id)
);

-- Reservation is made by a customer, at a restaurant and fills a dining table
CREATE TABLE Reservation (
    reservation_id INT PRIMARY KEY,
    customer_id INT NOT NULL,
    restaurant_id INT NOT NULL,
    table_num INT NOT NULL,
    status VARCHAR(20),
    date DATE NOT NULL,
    time TIME NOT NULL,
    duration INT, -- number of minutes
    occasion VARCHAR(100),
    party_size INT,
    in_or_outside VARCHAR(10) CHECK (in_or_outside IN ('inside', 'outside')),
    comments TEXT,
    FOREIGN KEY (customer_id) REFERENCES Customer(customer_id),
    FOREIGN KEY (restaurant_id) REFERENCES Restaurant(restaurant_id),
    FOREIGN KEY (table_num, restaurant_id) REFERENCES dining_table(table_num, restaurant_id)
);
