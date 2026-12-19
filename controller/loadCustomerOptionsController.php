<?php
require_once('../config.php');
startSession();
require_once('authCheck.php');
require_once('../model/customerModel.php');

// Ajax controller: returns <option> tags
// mode = form (Create Sale form, name + phone) or filter (sales filter, name only)
if(!canAccess('sales')){
    echo "<option value=''>Unauthorized</option>";
    exit();
}

$data = isset($_POST['data']) ? $_POST['data'] : '';
$decoded = json_decode($data, true);

$mode = isset($decoded['mode']) ? trim($decoded['mode']) : 'form';

$customers = getAllCustomers();

if($mode == 'filter'){
    echo "<option value='0'>All Customers</option>";

    foreach($customers as $customer){
        echo "<option value='" . (int)$customer['id'] . "'>" . e($customer['customer_name']) . "</option>";
    }
} else {
    echo "<option value=''>Select Customer</option>";

    foreach($customers as $customer){
        $label = $customer['customer_name'] . " (" . $customer['phone'] . ")";

        echo "<option value='" . (int)$customer['id'] . "'>" . e($label) . "</option>";
    }
}
?>