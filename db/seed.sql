-- Insert data into Customer
INSERT INTO Customer (customer_id, first_name, last_name, phone_num, email, comments) VALUES
(1, 'Juan', 'Cane', '4801234567', 'juan@email.com', 'Frequent customer'),
(2, 'Maria', 'Lopez', '6025557890', 'maria@email.com', NULL),
(3, 'David', 'Smith', '6238882222', 'david@email.com', 'Prefers window seating');

-- Insert data into Restaurant
INSERT INTO Restaurant (restaurant_id, name, street_address, city, state, zip_code, phone_num, opening_time, closing_time, cuisine, capacity) VALUES
(1, 'El Taco Spot', '123 Main St', 'Phoenix', 'AZ', '85001', '4801112222', '09:00', '22:00', 'Mexican', 50),
(2, 'Bella Italia', '456 Olive Ave', 'Tempe', 'AZ', '85281', '4803334444', '10:00', '23:00', 'Italian', 40);

-- Insert data into Staff
INSERT INTO Staff (staff_id, first_name, last_name, access_level, restaurant_id) VALUES
(1, 'Carlos', 'Ramirez', 'Employee', 1),
(2, 'Sophia', 'Lee', 'Admin', 2);

-- Insert data into dining_table
INSERT INTO dining_table (table_num, restaurant_id, num_can_seat, in_or_outside) VALUES
(1, 1, 4, 'inside'),
(2, 1, 2, 'outside'),
(1, 2, 6, 'inside');

-- Insert data into Reservation
INSERT INTO Reservation (reservation_id, customer_id, restaurant_id, table_num, date, time, party_size, status, duration, occasion, in_or_outside, comments) VALUES
(1, 1, 1, 1, '2026-03-25', '18:00', 4, 'confirmed', 90, 'birthday', 'inside', 'Bring cake'),
(2, 2, 2, 1, '2026-03-26', '19:30', 6, 'pending', 120, 'dinner', 'inside', NULL),
(3, 3, 1, 2, '2026-03-27', '17:00', 2, 'confirmed', 60, 'date', 'outside', 'Quiet table');
