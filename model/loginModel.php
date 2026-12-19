<?php
require_once(__DIR__ . '/db.php');

 
function loginUser($data){
    $con = getConnection();
    $login = mysqli_real_escape_string($con, $data['login']);

    $sql = "SELECT * FROM users WHERE username = '{$login}' OR email = '{$login}'";
    $result = mysqli_query($con, $sql);

    if($result && mysqli_num_rows($result) == 1){
        $user = mysqli_fetch_assoc($result);

        if(password_verify($data['password'], $user['password'])){
            return $user;
        }
    }
    return false;
}

function checkUsernameExists($username){
    $con = getConnection();
    $username = mysqli_real_escape_string($con, $username);

    $sql = "SELECT id FROM users WHERE username = '{$username}'";
    $result = mysqli_query($con, $sql);

    if($result && mysqli_num_rows($result) > 0){
        return true;
    }
    return false;
}

function checkEmailExists($email){
    $con = getConnection();
    $email = mysqli_real_escape_string($con, $email);

    $sql = "SELECT id FROM users WHERE email = '{$email}'";
    $result = mysqli_query($con, $sql);

    if($result && mysqli_num_rows($result) > 0){
        return true;
    }
    return false;
}
?>