<?php
header('Content-Type: application/json');

function respond($success, $message = '') {
    echo json_encode(["success" => $success, "message" => $message]);
    exit;
}

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    respond(false, "Invalid request.");
}

// Honeypot — bots fill this hidden field; pretend success, store/send nothing
if (!empty($_POST['_honey'])) {
    respond(true);
}

$name    = trim($_POST['name'] ?? '');
$email   = trim($_POST['email'] ?? '');
$phone   = trim($_POST['phone'] ?? '');
$org     = trim($_POST['org'] ?? '');
$role    = trim($_POST['role'] ?? '');
$service = trim($_POST['service'] ?? '');
$msg     = trim($_POST['msg'] ?? '');
$consent = (($_POST['ok'] ?? '') !== '') ? 'Yes' : 'No';

if ($name === '' || $email === '' || $msg === '') {
    respond(false, "Please fill all required fields.");
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(false, "Please enter a valid email address.");
}

if ($consent !== 'Yes') {
    respond(false, "Please agree to be contacted before sending your enquiry.");
}

// Cap lengths defensively so an oversized payload can't blow past column limits
$name    = mb_substr($name, 0, 150);
$email   = mb_substr($email, 0, 190);
$phone   = mb_substr($phone, 0, 30);
$org     = mb_substr($org, 0, 150);
$role    = mb_substr($role, 0, 100);
$service = mb_substr($service, 0, 100);
$msg     = mb_substr($msg, 0, 5000);

date_default_timezone_set('Asia/Kolkata');
$received_at = date('Y-m-d H:i:s');

/* ---- 1. Store the enquiry in our own database (durable, self-owned record) ----
   Credentials live in db-config.php (kept out of version control, uploaded to
   the host manually). If that file or the DB is unavailable, we skip storage
   and still email. */
$stored = false;
$config_file = __DIR__ . '/db-config.php';
if (is_file($config_file)) {
    $db = require $config_file;
    $mysqli = @new mysqli($db['host'], $db['user'], $db['pass'], $db['name']);
    if (!$mysqli->connect_errno) {
        $mysqli->set_charset('utf8mb4');
        $mysqli->query(
            "CREATE TABLE IF NOT EXISTS inquiries (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name        VARCHAR(150) NOT NULL,
                email       VARCHAR(190) NOT NULL,
                phone       VARCHAR(30)  DEFAULT NULL,
                org         VARCHAR(150) DEFAULT NULL,
                role        VARCHAR(100) DEFAULT NULL,
                service     VARCHAR(100) DEFAULT NULL,
                message     TEXT         NOT NULL,
                consent     VARCHAR(3)   NOT NULL,
                created_at  DATETIME     NOT NULL,
                ip_address  VARCHAR(45)  DEFAULT NULL
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4"
        );
        $ip = $_SERVER['REMOTE_ADDR'] ?? null;
        $stmt = $mysqli->prepare(
            "INSERT INTO inquiries
             (name, email, phone, org, role, service, message, consent, created_at, ip_address)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
        );
        if ($stmt) {
            $stmt->bind_param('ssssssssss',
                $name, $email, $phone, $org,
                $role, $service, $msg, $consent, $received_at, $ip);
            $stored = $stmt->execute();
            if (!$stored) {
                error_log("DawnBridge enquiry DB insert failed: " . $stmt->error);
            }
            $stmt->close();
        }
        $mysqli->close();
    } else {
        error_log("DawnBridge enquiry DB connect failed: " . $mysqli->connect_error);
    }
}

/* ---- 2. Email the lead to the team (immediate notification) ---- */
$to = "discover@dawnbridgestrategies.com";

// Strip CR/LF from name before it enters the Subject header (anti-injection)
$clean_name = str_replace(["\r", "\n"], '', $name);
$subject = "New Enquiry - " . $clean_name;

$body  = "New enquiry received from the DawnBridge website:\n\n";
$body .= "Name: " . $name . "\n";
$body .= "Email: " . $email . "\n";
$body .= "Phone: " . ($phone !== '' ? $phone : '-') . "\n";
$body .= "Organisation: " . ($org !== '' ? $org : '-') . "\n";
$body .= "I am a: " . ($role !== '' ? $role : '-') . "\n";
$body .= "Interested in: " . ($service !== '' ? $service : '-') . "\n";
$body .= "Consent to contact: " . $consent . "\n";
$body .= "Received: " . date('d M Y, h:i A') . " IST\n\n";
$body .= "Message:\n" . $msg . "\n";

// From must be a mailbox on the site's own domain, or most hosts reject it / mark it spam
$headers  = "From: discover@dawnbridgestrategies.com\r\n";
$headers .= "Reply-To: " . $email . "\r\n";
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

$emailed = @mail($to, $subject, $body, $headers);

/* ---- 3. Respond: success if the lead was captured at least once ---- */
if ($stored || $emailed) {
    respond(true, "Thank you. We will be in touch shortly.");
}
respond(false, "Something went wrong. Please email discover@dawnbridgestrategies.com directly.");
