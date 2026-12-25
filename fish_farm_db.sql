-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 25, 2026 at 08:08 PM
-- Server version: 10.11.19-MariaDB
-- PHP Version: 8.5.13

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


 
 

CREATE TABLE `attendance` (
  `id` int(11) NOT NULL,
  `employee_id` int(11) NOT NULL,
  `attendance_date` date NOT NULL,
  `status` enum('present','absent','leave') NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `attendance`
--

INSERT INTO `attendance` (`id`, `employee_id`, `attendance_date`, `status`) VALUES
(1, 1, '2026-12-02', 'present'),
(2, 2, '2026-12-02', 'present'),
(3, 3, '2026-12-02', 'leave'),
(4, 3, '2026-12-19', 'present');

-- --------------------------------------------------------

--
-- Table structure for table `customers`
--

CREATE TABLE `customers` (
  `id` int(11) NOT NULL,
  `customer_name` varchar(150) NOT NULL,
  `phone` varchar(20) NOT NULL,
  `email` varchar(150) DEFAULT NULL,
  `category` enum('retail','wholesale','restaurant') DEFAULT 'retail',
  `address` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `customers`
--

INSERT INTO `customers` (`id`, `customer_name`, `phone`, `email`, `category`, `address`, `created_at`) VALUES
(1, 'Hasan Fish House', '01811111111', 'hasan@example.com', 'wholesale', 'Mohakhali, Dhaka', '2026-12-01 19:02:32'),
(2, 'Green Garden Restaurant', '01822222222', NULL, 'restaurant', 'Gulshan, Dhaka', '2026-12-01 19:02:32');

-- --------------------------------------------------------

--
-- Table structure for table `duties`
--

CREATE TABLE `duties` (
  `id` int(11) NOT NULL,
  `employee_id` int(11) NOT NULL,
  `pond_id` int(11) DEFAULT NULL,
  `duty_date` date NOT NULL,
  `description` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `duties`
--

INSERT INTO `duties` (`id`, `employee_id`, `pond_id`, `duty_date`, `description`, `created_at`) VALUES
(1, 1, 1, '2026-12-02', 'Clean pond bank and check aerator', '2026-12-01 19:02:32'),
(2, 2, 2, '2026-12-02', 'Morning and evening feeding', '2026-12-01 19:02:32');

-- --------------------------------------------------------

--
-- Table structure for table `employees`
--

CREATE TABLE `employees` (
  `id` int(11) NOT NULL,
  `full_name` varchar(150) NOT NULL,
  `phone` varchar(20) NOT NULL,
  `job_role` varchar(50) NOT NULL,
  `joining_date` date NOT NULL,
  `salary` decimal(10,2) NOT NULL DEFAULT 0.00,
  `status` enum('active','inactive') DEFAULT 'active',
  `created_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `employees`
--

INSERT INTO `employees` (`id`, `full_name`, `phone`, `job_role`, `joining_date`, `salary`, `status`, `created_at`) VALUES
(1, 'Jamal Hossain', '01911111111', 'Pond Worker', '2025-01-10', 12000.00, 'active', '2026-12-01 19:02:32'),
(2, 'Salma Begum', '01922222222', 'Feed Handler', '2025-03-01', 11000.00, 'active', '2026-12-01 19:02:32'),
(3, 'Abdul Malek', '01933333333', 'Night Guard', '2024-08-15', 10000.00, 'active', '2026-12-01 19:02:32'),
(4, 'Rafik', '01785695031', 'Pond Worker', '2026-12-19', 10000.00, 'active', '2026-12-19 09:28:07');

-- --------------------------------------------------------

--
-- Table structure for table `expenses`
--

CREATE TABLE `expenses` (
  `id` int(11) NOT NULL,
  `expense_date` date NOT NULL,
  `category` enum('fingerlings','feed','medicine','labor','electricity','transport','other') NOT NULL,
  `pond_id` int(11) DEFAULT NULL,
  `amount` decimal(12,2) NOT NULL,
  `description` varchar(255) NOT NULL,
  `created_by` int(11) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `expenses`
--

INSERT INTO `expenses` (`id`, `expense_date`, `category`, `pond_id`, `amount`, `description`, `created_by`, `created_at`) VALUES
(1, '2026-10-01', 'fingerlings', 1, 23000.00, 'Rui and Katla fingerlings', 2, '2026-12-01 19:02:32'),
(2, '2026-10-10', 'fingerlings', 2, 20000.00, 'Tilapia fingerlings', 2, '2026-12-01 19:02:32'),
(3, '2026-11-01', 'feed', NULL, 12000.00, 'Monthly feed purchase', 2, '2026-12-01 19:02:32'),
(4, '2026-11-05', 'medicine', 3, 2500.00, 'Medicine for Pond C', 2, '2026-12-01 19:02:32'),
(5, '2026-11-10', 'labor', NULL, 15000.00, 'Worker wages', 2, '2026-12-01 19:02:32'),
(6, '2026-11-15', 'electricity', NULL, 3200.00, 'Aerator electricity bill', 2, '2026-12-01 19:02:32');

-- --------------------------------------------------------

--
-- Table structure for table `feed_records`
--

CREATE TABLE `feed_records` (
  `id` int(11) NOT NULL,
  `pond_id` int(11) NOT NULL,
  `feed_date` date NOT NULL,
  `feed_type` varchar(100) NOT NULL,
  `quantity_kg` decimal(10,2) NOT NULL,
  `price_per_kg` decimal(10,2) NOT NULL DEFAULT 0.00,
  `total_cost` decimal(12,2) NOT NULL DEFAULT 0.00,
  `created_by` int(11) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `feed_records`
--

INSERT INTO `feed_records` (`id`, `pond_id`, `feed_date`, `feed_type`, `quantity_kg`, `price_per_kg`, `total_cost`, `created_by`, `created_at`) VALUES
(1, 1, '2026-12-02', 'Floating Feed', 25.00, 45.00, 1125.00, 3, '2026-12-01 19:02:32'),
(2, 2, '2026-12-02', 'Floating Feed', 18.50, 45.00, 832.50, 3, '2026-12-01 19:02:32'),
(3, 1, '2026-12-01', 'Sinking Feed', 22.00, 44.00, 968.00, 3, '2026-12-01 19:02:32'),
(4, 1, '2026-12-22', 'Floating Feed', 20.00, 20.00, 400.00, 11, '2026-12-22 17:37:35');

-- --------------------------------------------------------

--
-- Table structure for table `harvests`
--

CREATE TABLE `harvests` (
  `id` int(11) NOT NULL,
  `pond_id` int(11) NOT NULL,
  `species_id` int(11) NOT NULL,
  `harvest_date` date NOT NULL,
  `total_kg` decimal(10,2) NOT NULL,
  `rejected_kg` decimal(10,2) NOT NULL DEFAULT 0.00,
  `saleable_kg` decimal(10,2) NOT NULL,
  `price_per_kg` decimal(10,2) NOT NULL DEFAULT 0.00,
  `estimated_value` decimal(12,2) NOT NULL DEFAULT 0.00,
  `harvested_count` int(11) DEFAULT NULL,
  `created_by` int(11) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `harvests`
--

INSERT INTO `harvests` (`id`, `pond_id`, `species_id`, `harvest_date`, `total_kg`, `rejected_kg`, `saleable_kg`, `price_per_kg`, `estimated_value`, `harvested_count`, `created_by`, `created_at`) VALUES
(1, 1, 1, '2026-11-20', 120.00, 5.00, 115.00, 220.00, 25300.00, NULL, 2, '2026-12-01 19:02:32'),
(2, 1, 2, '2026-12-22', 2000.00, 50.00, 1950.00, 90.00, 175500.00, NULL, 3, '2026-12-22 17:10:20');

-- --------------------------------------------------------

--
-- Table structure for table `health_records`
--

CREATE TABLE `health_records` (
  `id` int(11) NOT NULL,
  `pond_id` int(11) NOT NULL,
  `record_date` date NOT NULL,
  `symptom` varchar(100) NOT NULL,
  `description` text DEFAULT NULL,
  `photo` varchar(255) DEFAULT NULL,
  `created_by` int(11) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `health_records`
--

INSERT INTO `health_records` (`id`, `pond_id`, `record_date`, `symptom`, `description`, `photo`, `created_by`, `created_at`) VALUES
(1, 2, '2026-12-01', 'Fin rot', 'Fins look damaged in several tilapia', NULL, 4, '2026-12-01 19:02:32');

-- --------------------------------------------------------

--
-- Table structure for table `inventory_items`
--

CREATE TABLE `inventory_items` (
  `id` int(11) NOT NULL,
  `item_name` varchar(150) NOT NULL,
  `category` enum('feed','medicine','supplies') NOT NULL,
  `unit` varchar(20) NOT NULL,
  `quantity` decimal(10,2) NOT NULL DEFAULT 0.00,
  `reorder_level` decimal(10,2) NOT NULL DEFAULT 0.00,
  `created_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `inventory_items`
--

INSERT INTO `inventory_items` (`id`, `item_name`, `category`, `unit`, `quantity`, `reorder_level`, `created_at`) VALUES
(1, 'Floating Feed', 'feed', 'kg', 330.00, 100.00, '2026-12-01 19:02:32'),
(2, 'Sinking Feed', 'feed', 'kg', 80.00, 100.00, '2026-12-01 19:02:32'),
(3, 'Lime (CaCO3)', 'medicine', 'kg', 40.00, 20.00, '2026-12-01 19:02:32'),
(4, 'Potassium Permanganate', 'medicine', 'kg', 7.00, 5.00, '2026-12-01 19:02:32'),
(5, 'Fishing Net', 'supplies', 'pcs', 6.00, 2.00, '2026-12-01 19:02:32');

-- --------------------------------------------------------

--
-- Table structure for table `inventory_movements`
--

CREATE TABLE `inventory_movements` (
  `id` int(11) NOT NULL,
  `item_id` int(11) NOT NULL,
  `movement_type` enum('in','out') NOT NULL,
  `quantity` decimal(10,2) NOT NULL,
  `unit_cost` decimal(10,2) NOT NULL DEFAULT 0.00,
  `movement_date` date NOT NULL,
  `purpose` varchar(255) DEFAULT NULL,
  `created_by` int(11) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `inventory_movements`
--

INSERT INTO `inventory_movements` (`id`, `item_id`, `movement_type`, `quantity`, `unit_cost`, `movement_date`, `purpose`, `created_by`, `created_at`) VALUES
(1, 1, 'in', 400.00, 38.00, '2026-11-01', 'Monthly purchase', 2, '2026-12-01 19:02:32'),
(2, 1, 'out', 50.00, 0.00, '2026-11-20', 'Daily feeding', 3, '2026-12-01 19:02:32'),
(3, 4, 'in', 2.00, 50.00, '2026-12-19', 'Purchase', 1, '2026-12-19 09:29:02'),
(4, 1, 'out', 20.00, 20.00, '2026-12-22', 'Feeding - Pond A', 11, '2026-12-22 17:37:35');

-- --------------------------------------------------------

--
-- Table structure for table `ponds`
--

CREATE TABLE `ponds` (
  `id` int(11) NOT NULL,
  `pond_name` varchar(100) NOT NULL,
  `area` decimal(10,2) NOT NULL,
  `depth` decimal(6,2) NOT NULL,
  `capacity` int(11) NOT NULL,
  `water_condition` enum('good','average','poor') DEFAULT 'good',
  `status` enum('active','inactive') DEFAULT 'active',
  `created_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `ponds`
--

INSERT INTO `ponds` (`id`, `pond_name`, `area`, `depth`, `capacity`, `water_condition`, `status`, `created_at`) VALUES
(1, 'Pond A', 40.00, 6.00, 20000, 'good', 'active', '2026-12-01 19:02:32'),
(2, 'Pond B', 30.00, 5.50, 15000, 'average', 'inactive', '2026-12-01 19:02:32'),
(3, 'Pond C', 25.00, 5.00, 10000, 'poor', 'inactive', '2026-12-01 19:02:32'),
(4, 'Pond D', 20.00, 5.00, 8000, 'good', 'inactive', '2026-12-01 19:02:32'),
(5, 'peal', 500.00, 10.00, 500000, 'good', 'active', '2026-12-14 03:37:11'),
(6, 'Mushfica\'s Pond', 150.00, 8.00, 1000, 'good', 'active', '2026-12-23 02:17:38');

-- --------------------------------------------------------

--
-- Table structure for table `sales`
--

CREATE TABLE `sales` (
  `id` int(11) NOT NULL,
  `customer_id` int(11) NOT NULL,
  `species_id` int(11) NOT NULL,
  `sale_date` date NOT NULL,
  `weight_kg` decimal(10,2) NOT NULL,
  `price_per_kg` decimal(10,2) NOT NULL,
  `total_amount` decimal(12,2) NOT NULL,
  `paid_amount` decimal(12,2) NOT NULL DEFAULT 0.00,
  `due_amount` decimal(12,2) NOT NULL DEFAULT 0.00,
  `payment_status` enum('paid','partial','due') DEFAULT 'due',
  `created_by` int(11) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `sales`
--

INSERT INTO `sales` (`id`, `customer_id`, `species_id`, `sale_date`, `weight_kg`, `price_per_kg`, `total_amount`, `paid_amount`, `due_amount`, `payment_status`, `created_by`, `created_at`) VALUES
(1, 1, 1, '2026-11-21', 50.00, 220.00, 11000.00, 6000.00, 5000.00, 'partial', 2, '2026-12-01 19:02:32'),
(2, 2, 2, '2026-11-22', 30.00, 250.00, 7500.00, 7500.00, 0.00, 'paid', 2, '2026-12-01 19:02:32'),
(3, 2, 1, '2026-12-22', 500.00, 65.00, 32500.00, 20000.00, 12500.00, 'partial', 1, '2026-12-22 16:26:49');

-- --------------------------------------------------------

--
-- Table structure for table `species`
--

CREATE TABLE `species` (
  `id` int(11) NOT NULL,
  `species_name` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `species`
--

INSERT INTO `species` (`id`, `species_name`) VALUES
(7, 'Black Carp'),
(2, 'Katla'),
(3, 'Mrigel'),
(8, 'Pabda'),
(6, 'Pangas'),
(1, 'Rui'),
(4, 'Silver Carp'),
(5, 'Tilapia');

-- --------------------------------------------------------

--
-- Table structure for table `stockings`
--

CREATE TABLE `stockings` (
  `id` int(11) NOT NULL,
  `pond_id` int(11) NOT NULL,
  `species_id` int(11) NOT NULL,
  `stocking_date` date NOT NULL,
  `fingerling_count` int(11) NOT NULL,
  `unit_price` decimal(10,2) NOT NULL DEFAULT 0.00,
  `total_cost` decimal(12,2) NOT NULL DEFAULT 0.00,
  `created_by` int(11) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `stockings`
--

INSERT INTO `stockings` (`id`, `pond_id`, `species_id`, `stocking_date`, `fingerling_count`, `unit_price`, `total_cost`, `created_by`, `created_at`) VALUES
(1, 1, 1, '2026-10-01', 5000, 3.00, 15000.00, 2, '2026-12-01 19:02:32'),
(2, 1, 2, '2026-10-01', 2000, 4.00, 8000.00, 2, '2026-12-01 19:02:32'),
(3, 2, 5, '2026-10-10', 8000, 2.50, 20000.00, 2, '2026-12-01 19:02:32');

-- --------------------------------------------------------

--
-- Table structure for table `stock_adjustments`
--

CREATE TABLE `stock_adjustments` (
  `id` int(11) NOT NULL,
  `pond_id` int(11) NOT NULL,
  `species_id` int(11) NOT NULL,
  `adjustment_count` int(11) NOT NULL,
  `reason` varchar(255) NOT NULL,
  `adjustment_date` date NOT NULL,
  `created_by` int(11) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `treatments`
--

CREATE TABLE `treatments` (
  `id` int(11) NOT NULL,
  `health_record_id` int(11) NOT NULL,
  `treatment` varchar(255) NOT NULL,
  `treatment_date` date NOT NULL,
  `followup_date` date DEFAULT NULL,
  `created_by` int(11) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `treatments`
--

INSERT INTO `treatments` (`id`, `health_record_id`, `treatment`, `treatment_date`, `followup_date`, `created_by`, `created_at`) VALUES
(1, 1, 'Salt bath and Potassium Permanganate', '2026-12-02', '2026-12-07', 4, '2026-12-01 19:02:32');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `full_name` varchar(150) NOT NULL,
  `username` varchar(100) NOT NULL,
  `email` varchar(150) NOT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('admin','manager','staff','veterinarian') NOT NULL,
  `status` enum('pending','approved','rejected','blocked') DEFAULT 'pending',
  `created_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `full_name`, `username`, `email`, `phone`, `password`, `role`, `status`, `created_at`) VALUES
(1, 'System Admin', 'admin', 'admin@aquafarm.com', '01711111111', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin', 'approved', '2026-12-01 19:02:32'),
(2, 'Rahim Uddin', 'manager', 'manager@aquafarm.com', '01722222222', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'manager', 'approved', '2026-12-01 19:02:32'),
(3, 'Karim Mia', 'staff', 'staff@aquafarm.com', '01733333333', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'staff', 'approved', '2026-12-01 19:02:32'),
(4, 'Dr. Nasrin Akter', 'vet', 'vet@aquafarm.com', '01744444444', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'veterinarian', 'approved', '2026-12-01 19:02:32'),
(5, 'Hasib', 'hasib', 'hasib@gmail.com', '01745454545', '$2y$12$SZ1ozOxTxR3NgNxPVTbbzu960QP81AfJ805PsPGyTynzCvQ.OUqO6', 'manager', 'approved', '2026-12-08 13:09:17'),
(6, 'junayet', 'junayet', 'junayet@gmail.com', '018454545454', 'junayet', 'admin', 'blocked', '2026-12-14 02:49:28'),
(7, 'junayet', 'vet123', 'vet@gmail.com', '01345487894', '$2y$12$8l4CyoyBqsM1DqIUVCyQXObZXllmVtpUx3g7rygPdpPjmRlLHDCVG', 'staff', 'approved', '2026-12-14 02:59:34'),
(8, 'mithila', 'mithila', 'mithila@fishfarm.com', '01845659874', '$2y$12$C4wRJyP4jtJixi9b.JaMJOtiQUBen1chRr1bQwCH5bFMzWkE4czZm', 'manager', 'approved', '2026-12-14 03:35:11'),
(9, 'Abid', 'abidmanager', 'abid@gmail.com', '01254896543', '$2y$12$fD1IJb7GHwotOkqkSZrmB.MD.B5X5sa.FGe0ziT8P8MEo3hMqFWLe', 'manager', 'approved', '2026-12-22 17:05:40'),
(10, 'jibon', 'jibon', 'jibon@gmail.com', '01865458965', '$2y$12$e.iIKV6yKgS/8fFCD7zEj.gRdpisvihW8taP3oWLDbc6Tsrck/Edi', 'admin', 'approved', '2026-12-22 17:29:33'),
(11, 'karim', 'karim', 'karim@gmail.com', '01854569878', '$2y$12$gBB.ONBP7s47oaeNl1ikvuzkBe/Zz3OxBq7OttvnDvZJD.Yx4k.T2', 'staff', 'approved', '2026-12-22 17:32:12'),
(12, 'Peal', 'peal', 'peal@gmail.com', '01254878965', '$2y$12$YQbJhWFW3tDNwDRVMsayL.s4CoPcWF9IK7Ws1CI5mn87ZU8X/qQfq', 'veterinarian', 'approved', '2026-12-22 17:42:05'),
(13, 'Maria', 'maria', 'maria@gmail.com', '01756984895', '$2y$12$tPI38hqAbQ8qDSun1O7Kr.UCNThoC750xkRDLcsCs5kesP72l/V7K', 'manager', 'blocked', '2026-12-23 02:12:41');

-- --------------------------------------------------------

--
-- Table structure for table `water_tests`
--

CREATE TABLE `water_tests` (
  `id` int(11) NOT NULL,
  `pond_id` int(11) NOT NULL,
  `test_date` date NOT NULL,
  `ph` decimal(4,2) NOT NULL,
  `temperature` decimal(5,2) NOT NULL,
  `dissolved_oxygen` decimal(5,2) NOT NULL,
  `next_test_date` date DEFAULT NULL,
  `created_by` int(11) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `water_tests`
--

INSERT INTO `water_tests` (`id`, `pond_id`, `test_date`, `ph`, `temperature`, `dissolved_oxygen`, `next_test_date`, `created_by`, `created_at`) VALUES
(1, 1, '2026-12-02', 7.20, 28.50, 5.80, '2026-12-05', 3, '2026-12-01 19:02:32'),
(2, 3, '2026-11-30', 9.10, 31.00, 3.20, '2026-12-01', 3, '2026-12-01 19:02:32'),
(3, 1, '2026-12-22', 5.00, 28.00, 6.00, '2026-12-23', 11, '2026-12-22 17:39:04');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `attendance`
--
ALTER TABLE `attendance`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_attendance` (`employee_id`,`attendance_date`);

--
-- Indexes for table `customers`
--
ALTER TABLE `customers`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `duties`
--
ALTER TABLE `duties`
  ADD PRIMARY KEY (`id`),
  ADD KEY `employee_id` (`employee_id`),
  ADD KEY `pond_id` (`pond_id`);

--
-- Indexes for table `employees`
--
ALTER TABLE `employees`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `expenses`
--
ALTER TABLE `expenses`
  ADD PRIMARY KEY (`id`),
  ADD KEY `pond_id` (`pond_id`);

--
-- Indexes for table `feed_records`
--
ALTER TABLE `feed_records`
  ADD PRIMARY KEY (`id`),
  ADD KEY `pond_id` (`pond_id`);

--
-- Indexes for table `harvests`
--
ALTER TABLE `harvests`
  ADD PRIMARY KEY (`id`),
  ADD KEY `pond_id` (`pond_id`),
  ADD KEY `species_id` (`species_id`);

--
-- Indexes for table `health_records`
--
ALTER TABLE `health_records`
  ADD PRIMARY KEY (`id`),
  ADD KEY `pond_id` (`pond_id`);

--
-- Indexes for table `inventory_items`
--
ALTER TABLE `inventory_items`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `item_name` (`item_name`);

--
-- Indexes for table `inventory_movements`
--
ALTER TABLE `inventory_movements`
  ADD PRIMARY KEY (`id`),
  ADD KEY `item_id` (`item_id`);

--
-- Indexes for table `ponds`
--
ALTER TABLE `ponds`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `pond_name` (`pond_name`);

--
-- Indexes for table `sales`
--
ALTER TABLE `sales`
  ADD PRIMARY KEY (`id`),
  ADD KEY `customer_id` (`customer_id`),
  ADD KEY `species_id` (`species_id`);

--
-- Indexes for table `species`
--
ALTER TABLE `species`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `species_name` (`species_name`);

--
-- Indexes for table `stockings`
--
ALTER TABLE `stockings`
  ADD PRIMARY KEY (`id`),
  ADD KEY `pond_id` (`pond_id`),
  ADD KEY `species_id` (`species_id`);

--
-- Indexes for table `stock_adjustments`
--
ALTER TABLE `stock_adjustments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `pond_id` (`pond_id`),
  ADD KEY `species_id` (`species_id`);

--
-- Indexes for table `treatments`
--
ALTER TABLE `treatments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `health_record_id` (`health_record_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `username` (`username`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indexes for table `water_tests`
--
ALTER TABLE `water_tests`
  ADD PRIMARY KEY (`id`),
  ADD KEY `pond_id` (`pond_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `attendance`
--
ALTER TABLE `attendance`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `customers`
--
ALTER TABLE `customers`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `duties`
--
ALTER TABLE `duties`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `employees`
--
ALTER TABLE `employees`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `expenses`
--
ALTER TABLE `expenses`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `feed_records`
--
ALTER TABLE `feed_records`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `harvests`
--
ALTER TABLE `harvests`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `health_records`
--
ALTER TABLE `health_records`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `inventory_items`
--
ALTER TABLE `inventory_items`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `inventory_movements`
--
ALTER TABLE `inventory_movements`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `ponds`
--
ALTER TABLE `ponds`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `sales`
--
ALTER TABLE `sales`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `species`
--
ALTER TABLE `species`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `stockings`
--
ALTER TABLE `stockings`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `stock_adjustments`
--
ALTER TABLE `stock_adjustments`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `treatments`
--
ALTER TABLE `treatments`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;

--
-- AUTO_INCREMENT for table `water_tests`
--
ALTER TABLE `water_tests`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `attendance`
--
ALTER TABLE `attendance`
  ADD CONSTRAINT `attendance_ibfk_1` FOREIGN KEY (`employee_id`) REFERENCES `employees` (`id`);

--
-- Constraints for table `duties`
--
ALTER TABLE `duties`
  ADD CONSTRAINT `duties_ibfk_1` FOREIGN KEY (`employee_id`) REFERENCES `employees` (`id`),
  ADD CONSTRAINT `duties_ibfk_2` FOREIGN KEY (`pond_id`) REFERENCES `ponds` (`id`);

--
-- Constraints for table `expenses`
--
ALTER TABLE `expenses`
  ADD CONSTRAINT `expenses_ibfk_1` FOREIGN KEY (`pond_id`) REFERENCES `ponds` (`id`);

--
-- Constraints for table `feed_records`
--
ALTER TABLE `feed_records`
  ADD CONSTRAINT `feed_records_ibfk_1` FOREIGN KEY (`pond_id`) REFERENCES `ponds` (`id`);

--
-- Constraints for table `harvests`
--
ALTER TABLE `harvests`
  ADD CONSTRAINT `harvests_ibfk_1` FOREIGN KEY (`pond_id`) REFERENCES `ponds` (`id`),
  ADD CONSTRAINT `harvests_ibfk_2` FOREIGN KEY (`species_id`) REFERENCES `species` (`id`);

--
-- Constraints for table `health_records`
--
ALTER TABLE `health_records`
  ADD CONSTRAINT `health_records_ibfk_1` FOREIGN KEY (`pond_id`) REFERENCES `ponds` (`id`);

--
-- Constraints for table `inventory_movements`
--
ALTER TABLE `inventory_movements`
  ADD CONSTRAINT `inventory_movements_ibfk_1` FOREIGN KEY (`item_id`) REFERENCES `inventory_items` (`id`);

--
-- Constraints for table `sales`
--
ALTER TABLE `sales`
  ADD CONSTRAINT `sales_ibfk_1` FOREIGN KEY (`customer_id`) REFERENCES `customers` (`id`),
  ADD CONSTRAINT `sales_ibfk_2` FOREIGN KEY (`species_id`) REFERENCES `species` (`id`);

--
-- Constraints for table `stockings`
--
ALTER TABLE `stockings`
  ADD CONSTRAINT `stockings_ibfk_1` FOREIGN KEY (`pond_id`) REFERENCES `ponds` (`id`),
  ADD CONSTRAINT `stockings_ibfk_2` FOREIGN KEY (`species_id`) REFERENCES `species` (`id`);

--
-- Constraints for table `stock_adjustments`
--
ALTER TABLE `stock_adjustments`
  ADD CONSTRAINT `stock_adjustments_ibfk_1` FOREIGN KEY (`pond_id`) REFERENCES `ponds` (`id`),
  ADD CONSTRAINT `stock_adjustments_ibfk_2` FOREIGN KEY (`species_id`) REFERENCES `species` (`id`);

--
-- Constraints for table `treatments`
--
ALTER TABLE `treatments`
  ADD CONSTRAINT `treatments_ibfk_1` FOREIGN KEY (`health_record_id`) REFERENCES `health_records` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `water_tests`
--
ALTER TABLE `water_tests`
  ADD CONSTRAINT `water_tests_ibfk_1` FOREIGN KEY (`pond_id`) REFERENCES `ponds` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
