<?php
// Project configuration

// If you rename the project folder in htdocs, change this one line
define('BASE_URL', '/FishFarm/');
define('APP_NAME', 'AquaFarm');

// Own session and cookie names (so other localhost projects do not clash)
define('SESSION_NAME', 'fishfarm_session');
define('COOKIE_STATUS', 'fishfarm_status');
define('COOKIE_REMEMBER', 'fishfarm_remember');

// Display preference cookies (currency label and weight label, set in Settings)
define('COOKIE_CURRENCY', 'fishfarm_currency');
define('COOKIE_WEIGHT', 'fishfarm_weight');

// Demonstration thresholds for water quality warnings (change them here)
// These are demo values only, NOT professional aquaculture advice
define('WATER_PH_MIN', 6.5);
define('WATER_PH_MAX', 8.5);
define('WATER_TEMP_MIN', 20);
define('WATER_TEMP_MAX', 32);
define('WATER_OXYGEN_MIN', 5);

// Start the session with our own name
function startSession(){
    if(session_status() == PHP_SESSION_NONE){
        session_name(SESSION_NAME);
        session_start();
    }
}

// Escape output before printing it in a view (prevents XSS)
function e($text){
    return htmlspecialchars((string)$text, ENT_QUOTES, 'UTF-8');
}

// True when the value is a plain number (digits and one dot only)
function isPlainNumber($value){
    $value = trim((string)$value);

    if($value == "" || substr_count($value, '.') > 1){
        return false;
    }
    if(!ctype_digit(str_replace('.', '', $value))){
        return false;
    }
    return true;
}

// Number that may start with a minus sign (temperature)
function isSignedNumber($value){
    $value = trim((string)$value);

    if(substr($value, 0, 1) == '-'){
        $value = substr($value, 1);
    }
    return isPlainNumber($value);
}

// Number greater than zero (area, weight, quantity ...)
function isPositiveNumber($value){
    if(!isPlainNumber($value)){
        return false;
    }
    return (float)$value > 0;
}

// Number zero or greater (price, paid amount ...)
function isNonNegativeNumber($value){
    return isPlainNumber($value);
}

// True when the number has at most 2 digits after the dot (money values)
function hasMaxTwoDecimals($value){
    $value = trim((string)$value);
    $pos = strpos($value, '.');

    if($pos === false){
        return true;
    }
    return (strlen($value) - $pos - 1) <= 2;
}

// Text number with up to 2 decimals -> whole hundredths ("2.5" -> 250)
// Used for exact money / quantity math (no floating point mistakes)
function toHundredths($value){
    $value = trim((string)$value);
    $parts = explode('.', $value);

    $whole = ($parts[0] == '') ? '0' : $parts[0];
    $fraction = isset($parts[1]) ? $parts[1] : '';
    $fraction = substr(str_pad($fraction, 2, '0'), 0, 2);

    return (int)$whole * 100 + (int)$fraction;
}

// True when the text is a real date in YYYY-MM-DD format
function isValidDate($date){
    $date = (string)$date;

    if(strlen($date) != 10 || $date[4] != '-' || $date[7] != '-'){
        return false;
    }

    $year = substr($date, 0, 4);
    $month = substr($date, 5, 2);
    $day = substr($date, 8, 2);

    if(!ctype_digit($year) || !ctype_digit($month) || !ctype_digit($day)){
        return false;
    }
    return checkdate((int)$month, (int)$day, (int)$year);
}
?>