<?php
session_start();
$host = "localhost";
$user = "root";
$pass = "";
$dbname = "mywebsite";

$conn = new mysqli($host, $user, $pass, $dbname);
if($conn->connect_error) die("Ошибка подключения: ".$conn->connect_error);

if($_POST['captcha'] != $_SESSION['captcha']){
    die("Неверный код CAPTCHA!");
}

$username = $_POST['username'];
$password = password_hash($_POST['password'], PASSWORD_DEFAULT);

$stmt = $conn->prepare("INSERT INTO users (username, password) VALUES (?, ?)");
$stmt->bind_param("ss", $username, $password);
if($stmt->execute()){
    echo "Регистрация успешна!";
} else {
    echo "Ошибка: ".$stmt->error;
}

$stmt->close();
$conn->close();
?>
