<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['message' => 'Method not allowed.']);
    exit;
}

$payload = json_decode(file_get_contents('php://input'), true);
if (!is_array($payload)) {
    http_response_code(400);
    echo json_encode(['message' => 'Invalid request data.']);
    exit;
}

$name = trim((string) ($payload['name'] ?? ''));
$email = trim((string) ($payload['email'] ?? ''));
$subject = trim((string) ($payload['subject'] ?? ''));
$message = trim((string) ($payload['message'] ?? ''));
$website = trim((string) ($payload['website'] ?? ''));

if ($name === '' || $email === '' || $subject === '' || $message === '') {
    http_response_code(422);
    echo json_encode(['message' => 'Please complete every field.']);
    exit;
}

if (mb_strlen($name) > 255 || mb_strlen($email) > 255 || mb_strlen($subject) > 500 || mb_strlen($message) > 5000) {
    http_response_code(422);
    echo json_encode(['message' => 'One or more fields are too long.']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(422);
    echo json_encode(['message' => 'Please enter a valid email address.']);
    exit;
}

// Quietly accept and discard submissions caught by the hidden spam trap.
if ($website !== '') {
    http_response_code(201);
    echo json_encode(['message' => 'Thank you! Your message has been sent.']);
    exit;
}

require_once __DIR__ . '/../config/database.php';

$ipAddress = substr((string) ($_SERVER['REMOTE_ADDR'] ?? ''), 0, 45);
$userAgent = substr((string) ($_SERVER['HTTP_USER_AGENT'] ?? ''), 0, 65535);

// Rate limiting is best-effort: only enforced when the database is reachable.
try {
    $database = new Database();
    $db = $database->getConnection();

    $rateCheck = $db->prepare('SELECT COUNT(*) FROM contact_messages WHERE ip_address = :ip_address AND created_at >= DATE_SUB(NOW(), INTERVAL 15 MINUTE)');
    $rateCheck->execute([':ip_address' => $ipAddress]);
    if ((int) $rateCheck->fetchColumn() >= 5) {
        http_response_code(429);
        echo json_encode(['message' => 'Please wait a few minutes before sending another message.']);
        exit;
    }

    $query = 'INSERT INTO contact_messages (name, email, subject, message, ip_address, user_agent)
              VALUES (:name, :email, :subject, :message, :ip_address, :user_agent)';
    $statement = $db->prepare($query);
    $statement->execute([
        ':name' => $name,
        ':email' => $email,
        ':subject' => $subject,
        ':message' => $message,
        ':ip_address' => $ipAddress,
        ':user_agent' => $userAgent,
    ]);

    http_response_code(201);
    echo json_encode(['message' => 'Thank you! Your message has been sent.']);
    exit;
} catch (Throwable $exception) {
    error_log('Portfolio contact form DB error: ' . $exception->getMessage());
}

// Fallback for hosts without a database (e.g. Vercel): relay via FormSubmit.co.
$to = getenv('PORTFOLIO_CONTACT_EMAIL') ?: 'mwinukajunior96@gmail.com';

$ch = curl_init('https://formsubmit.co/ajax/' . $to);
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_POST => true,
    CURLOPT_TIMEOUT => 15,
    CURLOPT_HTTPHEADER => ['Content-Type: application/json', 'Accept: application/json'],
    CURLOPT_POSTFIELDS => json_encode([
        'name' => $name,
        'email' => $email,
        'subject' => 'Portfolio message: ' . $subject,
        'message' => $message . "\n\n---\nIP: {$ipAddress}",
        '_captcha' => 'false',
        '_template' => 'table',
    ]),
]);
$response = curl_exec($ch);
$httpCode = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($response !== false && $httpCode >= 200 && $httpCode < 300) {
    http_response_code(201);
    echo json_encode(['message' => 'Thank you! Your message has been sent.']);
    exit;
}

// Last resort: PHP mail().
$body = "Name: {$name}\nEmail: {$email}\nSubject: {$subject}\n\nMessage:\n{$message}\n\n---\nIP: {$ipAddress}\nUser-Agent: {$userAgent}";
$headers = implode("\r\n", [
    'From: Portfolio Contact <noreply@luther-portfolio.vercel.app>',
    'Reply-To: ' . $email,
    'Content-Type: text/plain; charset=utf-8',
    'X-Mailer: PHP/' . PHP_VERSION,
]);

if (@mail($to, 'Portfolio message: ' . $subject, $body, $headers)) {
    http_response_code(201);
    echo json_encode(['message' => 'Thank you! Your message has been sent.']);
} else {
    error_log('Portfolio contact form delivery failed for ' . $email);
    http_response_code(503);
    echo json_encode(['message' => 'Unable to send your message right now. Please try again later.']);
}
