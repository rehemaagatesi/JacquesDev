<?php
session_start();
if (isset($_SESSION['username'])) {
    header('location:home.php');
    exit();
}

 $conn = mysqli_connect('localhost', 'root', '', 'Customer_info');
 $message = '';
 $className = 'notice-success';

if (isset($_POST['Save'])) {
    $username = mysqli_real_escape_string($conn, $_POST['username']);
    $password = mysqli_real_escape_string($conn, $_POST['password']);

    // NOTE: In a real production environment, you should hash the password.
    // Example: $password = password_hash($_POST['password'], PASSWORD_DEFAULT);

    $ins = "INSERT INTO users (username, password) VALUES ('$username', '$password')";
    $ok = mysqli_query($conn, $ins);

    if ($ok) {
        $message = 'Account created successfully. You can now log in.';
    } else {
        $message = 'Account creation failed. Username might already exist.';
        $className = 'notice-error';
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Create Account | Beauty Warehouse</title>
  <style>
    /* --- General Reset & Page Setup --- */
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      background-color: #f3f4f6;
      background-image: linear-gradient(120deg, #fdfbfb 0%, #ebedee 100%);
      color: #333;
      min-height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 20px;
    }

    /* --- Card Container --- */
    .card {
      background: #ffffff;
      width: 100%;
      max-width: 440px;
      padding: 2.5rem;
      border-radius: 12px;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
      border-top: 4px solid #d63384; /* Brand accent color */
    }

    h1 {
      font-size: 1.8rem;
      margin-bottom: 0.5rem;
      color: #1a202c;
      font-weight: 700;
    }

    .subtitle {
      color: #718096;
      margin-bottom: 2rem;
      font-size: 0.95rem;
      line-height: 1.5;
    }

    /* --- Form Styling --- */
    .form-grid {
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
    }

    .field label {
      display: block;
      margin-bottom: 0.5rem;
      font-weight: 600;
      font-size: 0.9rem;
      color: #4a5568;
    }

    .field input {
      width: 100%;
      padding: 0.75rem 1rem;
      border: 1px solid #e2e8f0;
      border-radius: 6px;
      font-size: 1rem;
      transition: all 0.3s ease;
      background-color: #fff;
    }

    .field input:focus {
      outline: none;
      border-color: #d63384;
      box-shadow: 0 0 0 3px rgba(214, 51, 132, 0.15);
    }

    /* --- Buttons & Actions --- */
    .actions {
      margin-top: 2rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 1rem;
    }

    button[type="submit"] {
      flex: 1;
      background-color: #d63384;
      color: white;
      border: none;
      padding: 0.8rem 1.5rem;
      border-radius: 6px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: background-color 0.2s;
    }

    button[type="submit"]:hover {
      background-color: #b7266b;
    }

    .btn-secondary {
      color: #718096;
      text-decoration: none;
      font-weight: 600;
      font-size: 0.9rem;
      padding: 0.5rem;
      transition: color 0.2s;
    }

    .btn-secondary:hover {
      color: #d63384;
    }

    /* --- Notification Messages --- */
    .notice {
      padding: 0.85rem 1rem;
      margin-bottom: 1.5rem;
      border-radius: 6px;
      font-size: 0.9rem;
      text-align: center;
      border: 1px solid transparent;
    }

    .notice-success {
      color: #0f5132;
      background-color: #d1e7dd;
      border-color: #badbcc;
    }

    .notice-error {
      color: #842029;
      background-color: #f8d7da;
      border-color: #f5c2c7;
    }
  </style>
</head>
<body>
  <main class="page auth-wrap">
    <section class="card">
      <h1>Create Account</h1>
      <p class="subtitle">Create a new user to access the inventory dashboard.</p>
      
      <?php if ($message !== ''): ?>
      <div class="notice <?php echo $className; ?>">
        <?php echo $message; ?>
      </div>
      <?php endif; ?>

      <form action="" method="POST">
        <div class="form-grid">
          <div class="field">
            <label for="username">Username</label>
            <input id="username" type="text" name="username" placeholder="Enter a unique username" required>
          </div>
          <div class="field">
            <label for="password">Password</label>
            <input id="password" type="password" name="password" placeholder="Create a password" required>
          </div>
        </div>
        <div class="actions">
          <button type="submit" name="Save">Create Account</button>
          <a class="btn btn-secondary" href="index.php">Back to Login</a>
        </div>
      </form>
    </section>
  </main>
</body>
</html>