<?php
session_start();
if (!isset($_SESSION['username'])) {
    header('location:index.php');
    exit();
}

$conn = mysqli_connect('localhost', 'root', '', 'Customer_info');
$rows = null;

if (isset($_POST['Save'])) {
    $From = mysqli_real_escape_string($conn, $_POST['From']);
    $To = mysqli_real_escape_string($conn, $_POST['To']);

    $sql = "SELECT c.Cust_id, c.Cust_Fname, c.Cust_Lname, c.Location, c.Telephone, c.Order_Number, o.Order_Date, p.ProductCode, p.ProductName, p.Product_Quantity, p.Unit_Price
            FROM customer c
            JOIN products p ON p.ProductCode = c.ProductCode
            JOIN `order` o ON o.Order_Number = c.Order_Number
            WHERE o.Order_Date BETWEEN '$From' AND '$To'
            ORDER BY o.Order_Date";

    $rows = mysqli_query($conn, $sql);
}
?>
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Reports | Beauty Warehouse</title>
  
  <style>
:root {
  --bg: #f4f7fb;
  --card: #ffffff;
  --text: #1e293b;
  --muted: #64748b;
  --line: #d9e2ec;
  --primary: #0f766e;
  --primary-strong: #115e59;
  --danger: #b91c1c;
  --warning: #b45309;
  --shadow: 0 14px 36px rgba(15, 23, 42, 0.12);
}
* { box-sizing: border-box; }
body {
  margin: 0;
  font-family: Poppins, "Segoe UI", Tahoma, sans-serif;
  color: var(--text);
  background:
    radial-gradient(circle at 0% 0%, rgba(15, 118, 110, 0.2), transparent 35%),
    radial-gradient(circle at 100% 100%, rgba(234, 88, 12, 0.2), transparent 35%),
    var(--bg);
  min-height: 100vh;
}
.page { max-width: 1100px; margin: 0 auto; padding: 24px 16px 40px; }
.topbar {
  background: linear-gradient(120deg, #0f172a, #134e4a);
  border-radius: 14px;
  padding: 14px 18px;
  box-shadow: var(--shadow);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}
.brand { color: #f8fafc; font-size: 1.15rem; font-weight: 700; letter-spacing: 0.4px; margin-right: auto; }
.nav-links { display: flex; flex-wrap: wrap; gap: 8px; }
.nav-links a {
  text-decoration: none;
  color: #e2e8f0;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.14);
  padding: 8px 12px;
  border-radius: 10px;
  font-size: 0.92rem;
  transition: all 0.2s ease;
}
.nav-links a:hover, .nav-links a.active { background: #ea580c; color: #fff; border-color: #ea580c; }
.section { margin-top: 18px; }
.card {
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 14px;
  box-shadow: var(--shadow);
  padding: 22px;
}
.auth-wrap { max-width: 520px; margin: 80px auto 0; }
h1, h2 { margin: 0 0 16px; line-height: 1.2; }
.subtitle { color: var(--muted); margin-bottom: 18px; }
.form-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 14px; }
.field { display: flex; flex-direction: column; gap: 7px; }
label { font-size: 0.9rem; font-weight: 600; color: #0f172a; }
input, select {
  width: 100%;
  border: 1px solid #cbd5e1;
  border-radius: 10px;
  padding: 10px 12px;
  font-size: 0.95rem;
  color: #0f172a;
  background: #fff;
}
input:focus, select:focus { outline: 2px solid rgba(15, 118, 110, 0.28); border-color: #0f766e; }
.actions { margin-top: 16px; display: flex; flex-wrap: wrap; gap: 10px; }
button, .btn {
  border: none;
  border-radius: 10px;
  padding: 10px 14px;
  font-size: 0.92rem;
  font-weight: 600;
  cursor: pointer;
  text-decoration: none;
}
button, .btn-primary { color: #fff; background: var(--primary); }
button:hover, .btn-primary:hover { background: var(--primary-strong); }
.btn-secondary { color: #0f172a; background: #e2e8f0; }
.btn-secondary:hover { background: #cbd5e1; }
.btn-danger { color: #fff; background: var(--danger); }
.btn-danger:hover { background: #991b1b; }
.btn-warning { color: #fff; background: var(--warning); }
.btn-warning:hover { background: #92400e; }
.notice { border-radius: 10px; padding: 10px 12px; font-size: 0.9rem; margin-bottom: 14px; }
.notice-success { color: #064e3b; background: #d1fae5; border: 1px solid #6ee7b7; }
.notice-error { color: #7f1d1d; background: #fee2e2; border: 1px solid #fca5a5; }
.table-wrap { overflow: auto; }
table { width: 100%; border-collapse: collapse; background: #fff; min-width: 720px; }
th, td { border: 1px solid #dbe6ef; padding: 10px; text-align: left; white-space: nowrap; font-size: 0.92rem; }
th { background: #0f172a; color: #f8fafc; font-weight: 600; }
tbody tr:nth-child(even) { background: #f8fafc; }
.hero {
  margin-top: 18px;
  border-radius: 14px;
  padding: 26px;
  color: #f8fafc;
  background: linear-gradient(130deg, #0f766e, #0f172a 65%);
  box-shadow: var(--shadow);
}
.hero p { margin: 8px 0 0; color: #dbeafe; }
.stats { margin-top: 16px; display: grid; gap: 12px; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); }
.stat { background: #fff; border: 1px solid var(--line); border-radius: 12px; padding: 14px; box-shadow: var(--shadow); }
.stat h3 { margin: 0; font-size: 1.3rem; }
.stat p { margin: 4px 0 0; color: var(--muted); font-size: 0.9rem; }
.footer-note { text-align: center; color: var(--muted); margin-top: 18px; }
.report-toolbar { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 14px; }
.total-cell { font-weight: 700; color: #0f172a; }
@media print {
  .topbar, .actions, .footer-note, .report-toolbar, .no-print { display: none !important; }
  body { background: #fff; }
  .page, .card { margin: 0; padding: 0; box-shadow: none; border: none; }
}
@media (max-width: 720px) {
  .brand { width: 100%; margin-right: 0; }
  .auth-wrap { margin-top: 30px; }
}
  </style>
</head>
<body>
  <main class="page">
    <header class="topbar no-print">
      <div class="brand">Beauty Warehouse</div>
      <nav class="nav-links">
        <a href="home.php">Home</a>
        <a href="products.php">Products</a>
        <a href="customer.php">Customers</a>
        <a href="order.php">Orders</a>
        <a href="report.php" class="active">Reports</a>
        <a href="logout.php">Logout</a>
      </nav>
    </header>

    <section class="section card">
      <h2>Sales Report</h2>
      <form action="" method="POST" class="no-print">
        <div class="form-grid">
          <div class="field"><label for="From">From</label><input id="From" type="datetime-local" name="From" required></div>
          <div class="field"><label for="To">To</label><input id="To" type="datetime-local" name="To" required></div>
        </div>
        <div class="actions">
          <button type="submit" name="Save">Generate Report</button>
          <a class="btn btn-secondary" href="display_product.php">Back</a>
          <button type="button" class="btn btn-warning" onclick="window.print()">Print</button>
        </div>
      </form>

      <?php if ($rows): ?>
      <div class="table-wrap section">
        <table>
          <thead><tr><th>Customer ID</th><th>First Name</th><th>Last Name</th><th>Location</th><th>Telephone</th><th>Order Number</th><th>Order Date</th><th>Product Code</th><th>Product Name</th><th>Quantity</th><th>Unit Price</th><th>Total Price</th></tr></thead>
          <tbody>
            <?php while ($re = mysqli_fetch_assoc($rows)): ?>
            <tr>
              <td><?php echo $re['Cust_id']; ?></td><td><?php echo htmlspecialchars($re['Cust_Fname']); ?></td><td><?php echo htmlspecialchars($re['Cust_Lname']); ?></td><td><?php echo htmlspecialchars($re['Location']); ?></td>
              <td><?php echo $re['Telephone']; ?></td><td><?php echo $re['Order_Number']; ?></td><td><?php echo $re['Order_Date']; ?></td><td><?php echo $re['ProductCode']; ?></td>
              <td><?php echo htmlspecialchars($re['ProductName']); ?></td><td><?php echo $re['Product_Quantity']; ?></td><td><?php echo $re['Unit_Price']; ?> Frw</td>
              <td class="total-cell"><?php echo ($re['Product_Quantity'] * $re['Unit_Price']); ?> Frw</td>
            </tr>
            <?php endwhile; ?>
          </tbody>
        </table>
      </div>
      <?php endif; ?>
    </section>

    <p class="footer-note">Report export ready for print.</p>
  </main>
</body>
</html>

