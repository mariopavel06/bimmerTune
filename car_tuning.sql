-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: May 24, 2026 at 11:21 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `car_tuning`
--

-- --------------------------------------------------------

--
-- Table structure for table `accounts`
--

CREATE TABLE `accounts` (
  `id` int(11) NOT NULL,
  `first_name` varchar(100) NOT NULL,
  `last_name` varchar(100) NOT NULL,
  `email` varchar(150) NOT NULL,
  `phone` varchar(30) DEFAULT NULL,
  `street_address` varchar(255) DEFAULT NULL,
  `city` varchar(100) DEFAULT NULL,
  `state` varchar(100) DEFAULT NULL,
  `zip_code` varchar(20) DEFAULT NULL,
  `vehicles` text DEFAULT NULL,
  `password_hash` varchar(255) NOT NULL,
  `terms_accepted` tinyint(1) NOT NULL DEFAULT 0,
  `promotional_emails` tinyint(1) NOT NULL DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `accounts`
--

INSERT INTO `accounts` (`id`, `first_name`, `last_name`, `email`, `phone`, `street_address`, `city`, `state`, `zip_code`, `vehicles`, `password_hash`, `terms_accepted`, `promotional_emails`, `created_at`) VALUES
(13, 'Pavel', 'Mario', 'marioadrian6789@gmail.com', '0732546088', 'jud. Dâmbovița, com. Cornești', 'Târgoviște', 'Muntenia', '137161', 'a', '$2y$10$qv.xW5s1k9769KPh2fzr6uezJR9oYd0SoQLmj6k4zlI04TdleH162', 1, 0, '2026-05-22 20:27:30'),
(14, 'Pavel', 'Marius-Daniel', 'marioadrian1678@gmail.com', '0732546088', 'jud. Dâmbovița, com. Cornești', 'Târgoviște', 'Muntenia', '137161', 'a', '$2y$10$Y4RjjuMuvvhno7iK6AnQKO31d.6ZoLcdCnj1Rd3/GIB8R.e3AkJKu', 1, 0, '2026-05-23 07:55:33');

-- --------------------------------------------------------

--
-- Table structure for table `bookings`
--

CREATE TABLE `bookings` (
  `id` int(11) NOT NULL,
  `full_name` varchar(100) NOT NULL,
  `email` varchar(150) NOT NULL,
  `phone` varchar(30) NOT NULL,
  `vehicle_year` int(11) NOT NULL,
  `vehicle_model` varchar(150) NOT NULL,
  `service` varchar(150) NOT NULL,
  `modifications` text DEFAULT NULL,
  `preferred_date` date NOT NULL,
  `preferred_time` varchar(30) NOT NULL,
  `additional_message` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `bookings`
--

INSERT INTO `bookings` (`id`, `full_name`, `email`, `phone`, `vehicle_year`, `vehicle_model`, `service`, `modifications`, `preferred_date`, `preferred_time`, `additional_message`, `created_at`) VALUES
(1, 'Pavel-Mario-Adrian', 'marioadrian6789@gmail.com', '0732546088', 2013, 'BMW 520d', 'stage1', '', '2026-02-12', '9am', '', '2026-05-20 17:09:31'),
(2, 'Pavel Mario', 'marioadrian6789@gmail.com', '0732546088', 2020, 'M3', 'stage2', '', '2026-12-12', '11am', '', '2026-05-24 07:30:53');

-- --------------------------------------------------------

--
-- Table structure for table `parts`
--

CREATE TABLE `parts` (
  `id` int(11) NOT NULL,
  `image_name` varchar(255) NOT NULL,
  `title` varchar(150) NOT NULL,
  `category` varchar(100) NOT NULL,
  `description` text NOT NULL,
  `price` decimal(10,2) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `parts`
--

INSERT INTO `parts` (`id`, `image_name`, `title`, `category`, `description`, `price`, `created_at`) VALUES
(1, 'alloywheels.jpg', 'Alloy Wheels', 'Suspension', 'Light weight alloy wheels that reduce mass and improve handling.', 699.00, '2026-05-21 18:37:57'),
(2, 'brakes.jpg', 'Performance Brakes', 'Suspension', 'Better stopping force for really fast cars.', 579.00, '2026-05-21 18:37:57'),
(3, 'coilovers.jpg', 'Coilovers', 'Suspension', 'Adjustable suspension for handling and stance.', 399.00, '2026-05-21 18:37:57'),
(4, 'coldairintake.jpg', 'Cold Air Intake', 'Intake', 'Helps the engine breathe better and allows for better airflow.', 289.00, '2026-05-21 18:37:57'),
(5, 'differential.jpg', 'Limited-slip diff', 'Engine', 'Improves traction when accelerating or cornering.', 759.00, '2026-05-21 18:37:57'),
(6, 'fuelinjectors.jpg', 'Fuel Injectors', 'Engine', 'Deliver more fuel for high-power builds.', 699.00, '2026-05-21 18:37:57'),
(7, 'fuelpump.jpg', 'Fuel Pump', 'Engine', 'Supports increased fuel demand.', 189.00, '2026-05-21 18:37:57'),
(8, 'intercooler.jpg', 'Intercooler', 'Engine', 'Cools compressed air from the turbo/supercharger.', 469.00, '2026-05-21 18:37:57'),
(9, 'performanceexhaust.jpg', 'Performance Exhaust', 'Exhaust', 'Improves airflow and sound.', 1099.00, '2026-05-21 18:37:57'),
(10, 'supercharger.jpg', 'Supercharger', 'Turbo & Superchargers', 'Forced-induction option for more power.', 759.00, '2026-05-21 18:37:57'),
(11, 'turbo.jpg', 'Turbo', 'Turbo & Superchargers', 'Increases power by forcing more air into the engine.', 849.00, '2026-05-21 18:37:57');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `accounts`
--
ALTER TABLE `accounts`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indexes for table `bookings`
--
ALTER TABLE `bookings`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `parts`
--
ALTER TABLE `parts`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `accounts`
--
ALTER TABLE `accounts`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- AUTO_INCREMENT for table `bookings`
--
ALTER TABLE `bookings`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `parts`
--
ALTER TABLE `parts`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
