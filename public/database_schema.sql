-- ==========================================================
-- TRAVELIX DATABASE - FULL, FINAL & BULLETPROOF EXPORT
-- ==========================================================

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";

-- 1. Create and Use Database
CREATE DATABASE IF NOT EXISTS `travelix_db` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE `travelix_db`;

-- 2. Drop Old Tables to prevent "Unknown Column" Errors
DROP TABLE IF EXISTS `bookings`;
DROP TABLE IF EXISTS `bus_seat_booking`;
DROP TABLE IF EXISTS `bus_bookings`; -- Dropping old conflicting table
DROP TABLE IF EXISTS `messages`;
DROP TABLE IF EXISTS `admins`;
DROP TABLE IF EXISTS `users`;

-- ============================================
-- 1. ADMINS TABLE
-- ============================================
CREATE TABLE `admins` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `name` VARCHAR(100) NOT NULL,
    `email` VARCHAR(100) UNIQUE NOT NULL,
    `password` VARCHAR(255) NOT NULL,
    `profile_image` VARCHAR(255) DEFAULT NULL,
    `phone` VARCHAR(15) DEFAULT NULL,
    `address` TEXT DEFAULT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO `admins` (`name`, `email`, `password`, `phone`, `address`) VALUES
('Super Admin', 'admin@travelix.com', 'admin123', '+91-9876543210', 'Mumbai, India'),
('Vaishnavi Admin', 'admin@gmail.com', 'vaishnavi@123', '+91-9876543212', 'Jamnagar, India'),
('John Manager', 'john@travelix.com', 'john123', '+91-9876543211', 'Delhi, India');

-- ============================================
-- 2. USERS TABLE (Customers)
-- ============================================
CREATE TABLE `users` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `name` VARCHAR(100) NOT NULL,
    `email` VARCHAR(100) UNIQUE NOT NULL,
    `password` VARCHAR(255) NOT NULL,
    `phone` VARCHAR(15) DEFAULT NULL,
    `address` TEXT DEFAULT NULL,
    `profile_image` VARCHAR(255) DEFAULT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO `users` (`name`, `email`, `password`, `phone`, `address`) VALUES
('Bhavya Nanda', 'bhavya123@gmail.com', '12345678', '+91-8765432109', 'Jamnagar, India'),
('Raj Kumar', 'raj@example.com', 'raj123', '+91-8765432110', 'Mumbai, India'),
('Mahi Zala', 'mahizala@gmail.com', 'mahi123', '+91-8765432111', 'Ahmedabad, India');

-- ============================================
-- 3. BOOKINGS TABLE (Regular Tours)
-- ============================================
CREATE TABLE `bookings` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `destination` VARCHAR(100) NOT NULL,
    `checkin` DATE NOT NULL,
    `checkout` DATE NOT NULL,
    `guests` INT NOT NULL DEFAULT 1,
    `status` ENUM('Pending', 'Confirmed', 'Cancelled') DEFAULT 'Pending',
    `user_id` INT DEFAULT NULL,
    `booking_date` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `date` VARCHAR(50) DEFAULT NULL,
    FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO `bookings` (`destination`, `checkin`, `checkout`, `guests`, `status`, `user_id`, `date`) VALUES
('Jamnagar', '2026-02-23', '2026-02-26', 2, 'Pending', 1, '23/2/2026'),
('Bali', '2026-02-02', '2026-02-05', 6, 'Confirmed', 2, '2/5/2026'),
('Paris', '2026-03-10', '2026-03-15', 4, 'Confirmed', 3, '25/2/2026'),
('Tokyo', '2026-04-01', '2026-04-10', 2, 'Pending', 1, '24/2/2026'),
('Venice', '2026-05-15', '2026-05-20', 3, 'Confirmed', 2, '20/2/2026');

-- ============================================
-- 4. BUS SEAT BOOKINGS TABLE (Fully Updated with Dates & Time)
-- ============================================
CREATE TABLE `bus_seat_booking` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `booking_id` VARCHAR(50) NOT NULL UNIQUE,
    `passenger_name` VARCHAR(100) NOT NULL,
    `email` VARCHAR(100) NOT NULL,
    `phone` VARCHAR(20) NOT NULL,
    `route` VARCHAR(100) NOT NULL,
    `travel_date` DATE NOT NULL,
    `checkout_date` DATE DEFAULT NULL,      
    `total_days` INT DEFAULT 1,             
    `bus_type` VARCHAR(50) NOT NULL,
    `bus_time` VARCHAR(50) DEFAULT '08:00 AM',  -- YAHAN BUS TIME ADD KIYA GAYA HAI
    `payment_method` VARCHAR(50) NOT NULL,
    `upi_id` VARCHAR(100) DEFAULT NULL,
    `seat_number` VARCHAR(100) NOT NULL,
    `fare` INT NOT NULL,
    `status` VARCHAR(20) DEFAULT 'Confirmed',
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO `bus_seat_booking` (`booking_id`, `passenger_name`, `email`, `phone`, `route`, `travel_date`, `checkout_date`, `total_days`, `bus_type`, `bus_time`, `payment_method`, `upi_id`, `seat_number`, `fare`, `status`) VALUES
('QB-88910', 'John Doe', 'john@example.com', '9876543210', 'Mumbai - Andheri to Pune - Wakad', '2026-03-15', '2026-03-16', 2, 'AC Sleeper', '08:00 PM', 'UPI - GPay', 'john@okhdfcbank', '14, 15', 1200, 'Confirmed'),
('QB-88911', 'Alice Smith', 'alice@example.com', '8765432109', 'Delhi - ISBT to Ahmedabad - Paldi', '2026-03-20', '2026-03-20', 1, 'Non-AC Seater', '08:00 AM', 'Card ending in 1234', 'N/A', '5', 700, 'Pending'),
('QB-88912', 'Bob Johnson', 'bob@example.com', '7654321098', 'Pune - Swargate to Mumbai - Dadar', '2026-03-25', '2026-03-27', 3, 'AC Seater', '02:00 PM', 'Cash', 'N/A', '2, 3, 4', 1350, 'Confirmed');

-- ============================================
-- 5. MESSAGES TABLE
-- ============================================
CREATE TABLE `messages` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `name` VARCHAR(100) NOT NULL,
    `email` VARCHAR(100) NOT NULL,
    `subject` VARCHAR(200) NOT NULL,
    `message` LONGTEXT NOT NULL,
    `date` VARCHAR(50) DEFAULT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `is_read` BOOLEAN DEFAULT FALSE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO `messages` (`name`, `email`, `subject`, `message`, `date`) VALUES
('Mahi', 'mahizala@gmail.com', 'Tour Inquiry', 'Can you provide package for family tour to Bali?', '23/2/2026'),
('Raj', 'raj@example.com', 'Group Booking', 'We need booking for 20 people', '20/2/2026'),
('Sophia', 'sophia@example.com', 'Customized Tour', 'Looking for a 15-day Europe tour', '22/2/2026'),
('Ahmed', 'ahmed@example.com', 'Visa Assistance', 'Do you help with visa processing?', '21/2/2026');

COMMIT;