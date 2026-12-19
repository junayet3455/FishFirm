<?php
require_once(__DIR__ . '/db.php');

function registerUser($data){
    $con = getConnection();

  
    $allowed_roles = ['manager', 'staff', 'veterinarian'];
    if(!in_array($data['role'], $allowed_roles)){
        return false;
    }

    $full_name = mysqli_real_escape_string($con, $data['full_name']);
    $username = mysqli_real_escape_string($con, $data['username']);
    $email = mysqli_real_escape_string($con, $data['email']);
    $phone = mysqli_real_escape_string($con, $data['phone']);
    $role = mysqli_real_escape_string($con, $data['role']);
    $password = password_hash($data['password'], PASSWORD_DEFAULT);
 
    $sql = "INSERT INTO users (full_name, username, email, phone, password, role, status)
            VALUES ('{$full_name}', '{$username}', '{$email}', '{$phone}', '{$password}', '{$role}', 'pending')";

    if(mysqli_query($con, $sql)){
        return true;
    }
    return false;
}
?>