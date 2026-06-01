-- phpMyAdmin SQL Dump
-- version 5.1.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Jun 25, 2024 at 03:07 PM
-- Server version: 10.4.21-MariaDB
-- PHP Version: 8.0.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `customer_info`
--

-- --------------------------------------------------------

--
-- Table structure for table `customer`
--

CREATE TABLE `customer` (
  `Cust_id` int(11) NOT NULL,
  `Cust_Fname` varchar(40) NOT NULL,
  `Cust_Lname` varchar(40) NOT NULL,
  `Location` varchar(30) NOT NULL,
  `Telephone` int(11) NOT NULL,
  `ProductCode` int(11) NOT NULL,
  `Order_Number` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `customer`
--

INSERT INTO `customer` (`Cust_id`, `Cust_Fname`, `Cust_Lname`, `Location`, `Telephone`, `ProductCode`, `Order_Number`) VALUES
(1, 'Kamari', 'Rugwiro', 'Kigali', 789667228, 2, 1),
(2, 'Izabela', 'Rugwiro', 'Kibungo', 789666523, 2, 2),
(3, 'Dukundumuremyi', 'Anger', 'Kirehe', 789666543, 3, 3),
(4, 'Irimaso', 'Valantine', 'Rwamagana', 789990000, 4, 4),
(5, 'Umurerwa', 'Kadete', 'Kayonza', 789666523, 5, 5),
(15, 'Rema', 'Eric', 'Ngoma', 2147483647, 7, 20);

-- --------------------------------------------------------

--
-- Table structure for table `order`
--

CREATE TABLE `order` (
  `Order_Number` int(11) NOT NULL,
  `Order_Date` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `order`
--

INSERT INTO `order` (`Order_Number`, `Order_Date`) VALUES
(1, '2024-06-01 07:00:00'),
(2, '2023-05-23 07:00:00'),
(3, '2024-06-01 08:23:00'),
(4, '2024-06-03 09:00:00'),
(5, '2024-06-07 04:00:00'),
(6, '2024-06-05 10:00:00'),
(7, '2024-06-13 06:30:00'),
(10, '2024-06-01 04:00:00'),
(20, '2024-06-25 14:36:00');

-- --------------------------------------------------------

--
-- Table structure for table `products`
--

CREATE TABLE `products` (
  `ProductCode` int(11) NOT NULL,
  `ProductName` varchar(30) NOT NULL,
  `Product_Quantity` int(11) NOT NULL,
  `Unit_Price` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `products`
--

INSERT INTO `products` (`ProductCode`, `ProductName`, `Product_Quantity`, `Unit_Price`) VALUES
(1, 'beans', 30, 780),
(2, 'Soya', 40, 1000),
(3, 'ibirayi', 50, 600),
(4, 'Shouse', 60, 1500),
(5, 'Ibijumba', 90, 800),
(6, 'Ingano', 40, 1200),
(7, 'Umuceri', 60, 1500);

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `user_id` int(11) NOT NULL,
  `username` varchar(40) NOT NULL,
  `password` varchar(17) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`user_id`, `username`, `password`) VALUES
(1, 'augy', '123'),
(2, 'sod', '111'),
(3, 'y', 's'),
(4, 'augy', '123'),
(5, 'sod', '123'),
(6, 'augy', '123'),
(7, 'v', 'b');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `customer`
--
ALTER TABLE `customer`
  ADD PRIMARY KEY (`Cust_id`),
  ADD KEY `ProductCode_fk` (`ProductCode`),
  ADD KEY `Order_Number_fk` (`Order_Number`);

--
-- Indexes for table `order`
--
ALTER TABLE `order`
  ADD PRIMARY KEY (`Order_Number`);

--
-- Indexes for table `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`ProductCode`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`user_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `user_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `customer`
--
ALTER TABLE `customer`
  ADD CONSTRAINT `customer_ibfk_1` FOREIGN KEY (`ProductCode`) REFERENCES `products` (`ProductCode`),
  ADD CONSTRAINT `customer_ibfk_2` FOREIGN KEY (`Order_Number`) REFERENCES `order` (`Order_Number`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
