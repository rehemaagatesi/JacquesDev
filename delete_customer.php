<?php
session_start();
if (!isset($_SESSION['username'])) {
    header('location:index.php');
    exit();
}

$conn = mysqli_connect('localhost', 'root', '', 'Customer_info');
if (isset($_GET['ProductCode'])) {
    $ProductCode = mysqli_real_escape_string($conn, $_GET['ProductCode']);
    mysqli_query($conn, "DELETE FROM customer WHERE ProductCode='$ProductCode'");
}

header('location:display_customer.php');
exit();
?>
