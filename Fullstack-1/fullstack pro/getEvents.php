<?php
include "config.php";

$sql = "SELECT * FROM events";
$result = $conn->query($sql);

$events = array();

while($row = $result->fetch_assoc()){
    $events[] = $row;
}

echo json_encode($events);
?>