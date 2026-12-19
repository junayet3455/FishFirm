<?php
require_once(__DIR__ . '/db.php');

function getUserById($user_id){
    $con = getConnection();
    $user_id = (int)$user_id;

    $sql = "SELECT id, full_name, username, email, phone, role, status FROM users WHERE id = {$user_id}";
    $result = mysqli_query($con, $sql);

    if($result && mysqli_num_rows($result) == 1){
        return mysqli_fetch_assoc($result);
    }
    return false;
}

 
function searchUsers($keyword, $role, $status){
    $con = getConnection();
    $keyword = mysqli_real_escape_string($con, $keyword);

    $allowed_roles = ['admin', 'manager', 'staff', 'veterinarian'];
    $allowed_status = ['pending', 'approved', 'rejected', 'blocked'];

    $sql = "SELECT id, full_name, username, email, phone, role, status, created_at FROM users WHERE 1 = 1";

    if($keyword != ""){
        $sql .= " AND (full_name LIKE '%{$keyword}%' OR username LIKE '%{$keyword}%' OR email LIKE '%{$keyword}%' OR phone LIKE '%{$keyword}%')";
    }

    if(in_array($role, $allowed_roles)){
        $sql .= " AND role = '{$role}'";
    }

    if(in_array($status, $allowed_status)){
        $sql .= " AND status = '{$status}'";
    }

     
    $sql .= " ORDER BY FIELD(status, 'pending', 'approved', 'rejected', 'blocked'), created_at DESC";

    $result = mysqli_query($con, $sql);

    $users = [];
    while($result && $row = mysqli_fetch_assoc($result)){
        array_push($users, $row);
    }
    return $users;
}

function updateUserStatus($user_id, $status){
    $con = getConnection();
    $user_id = (int)$user_id;

    $allowed_status = ['pending', 'approved', 'rejected', 'blocked'];
    if(!in_array($status, $allowed_status)){
        return false;
    }

    $sql = "UPDATE users SET status = '{$status}' WHERE id = {$user_id}";

    if(mysqli_query($con, $sql)){
        return true;
    }
    return false;
}

function updateUserRole($user_id, $role){
    $con = getConnection();
    $user_id = (int)$user_id;

    $allowed_roles = ['admin', 'manager', 'staff', 'veterinarian'];
    if(!in_array($role, $allowed_roles)){
        return false;
    }

    $sql = "UPDATE users SET role = '{$role}' WHERE id = {$user_id}";

    if(mysqli_query($con, $sql)){
        return true;
    }
    return false;
}
?>