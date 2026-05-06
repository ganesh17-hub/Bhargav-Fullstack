<?php
include "config.php";

error_reporting(E_ALL);
ini_set('display_errors', 1);

$event_id = $_POST['event_id'] ?? null;
$full_name = $_POST['full_name'] ?? null;
$email = $_POST['email'] ?? null;
$phone = $_POST['phone'] ?? null;
$department = $_POST['department'] ?? null;
$year = $_POST['year'] ?? null;

if (!$event_id) {
    die("Event ID missing");
}

$sql = "INSERT INTO registrations 
(event_id, full_name, email, phone, department, year)
VALUES (?, ?, ?, ?, ?, ?)";

$stmt = $conn->prepare($sql);

if(!$stmt){
    die("Prepare failed: " . $conn->error);
}

$stmt->bind_param("isssss", $event_id, $full_name, $email, $phone, $department, $year);

if($stmt->execute()){
    echo "<script>
            alert('Registration Successful!');
            window.location.href='index.html';
          </script>";
}else{
    echo "Execute failed: " . $stmt->error;
}
?>