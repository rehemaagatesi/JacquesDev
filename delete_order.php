<?php
session_start();
if (!isset($_SESSION['username'])) {
    header('location:index.php');
    exit();
}

$conn = mysqli_connect('localhost', 'root', '', 'Customer_info');
if (isset($_GET['Order_Number'])) {
    $Order_Number = mysqli_real_escape_string($conn, $_GET['Order_Number']);
    mysqli_query($conn, "DELETE FROM `order` WHERE Order_Number='$Order_Number'");
}

header('location:display_order.php');
exit();
?>
