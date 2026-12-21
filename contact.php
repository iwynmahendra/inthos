<?php
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, max-age=0');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: same-origin');

function respond(int $status, bool $ok, string $message): never {
    http_response_code($status);
    echo json_encode(['ok' => $ok, 'message' => $message], JSON_UNESCAPED_SLASHES);
    exit;
}
function clean_header(string $value): string {
    return trim(str_replace(["\r", "\n"], '', $value));
}
function smtp_read($socket): string {
    $data = '';
    while (($line = fgets($socket, 515)) !== false) {
        $data .= $line;
        if (strlen($line) < 4 || $line[3] === ' ') break;
    }
    if ($data === '') throw new RuntimeException('No response from the outgoing mail server.');
    return $data;
}
function smtp_expect($socket, array $codes): string {
    $reply = smtp_read($socket);
    $code = (int)substr($reply, 0, 3);
    if (!in_array($code, $codes, true)) throw new RuntimeException('Mail server rejected a sending step (SMTP ' . $code . ').');
    return $reply;
}
function smtp_command($socket, string $command, array $codes): string {
    if (fwrite($socket, $command . "\r\n") === false) throw new RuntimeException('Could not communicate with the mail server.');
    return smtp_expect($socket, $codes);
}
function send_smtp(array $cfg, string $subject, string $plain, string $html, string $replyTo): void {
    $host = (string)$cfg['smtp_host']; $port = (int)$cfg['smtp_port'];
    $security = strtolower((string)$cfg['smtp_security']);
    $target = ($security === 'ssl' ? 'ssl://' : '') . $host . ':' . $port;
    $errno = 0; $errstr = '';
    $socket = @stream_socket_client($target, $errno, $errstr, 12, STREAM_CLIENT_CONNECT);
    if (!$socket) throw new RuntimeException('Could not connect to the outgoing email server. Check SMTP host, port and encryption.');
    stream_set_timeout($socket, 12);
    try {
        smtp_expect($socket, [220]);
        smtp_command($socket, 'EHLO inthos.id', [250]);
        if ($security === 'tls') {
            smtp_command($socket, 'STARTTLS', [220]);
            $crypto = stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLS_CLIENT);
            if ($crypto !== true) throw new RuntimeException('Could not establish secure TLS connection.');
            smtp_command($socket, 'EHLO inthos.id', [250]);
        }
        smtp_command($socket, 'AUTH LOGIN', [334]);
        smtp_command($socket, base64_encode((string)$cfg['smtp_username']), [334]);
        smtp_command($socket, base64_encode((string)$cfg['smtp_password']), [235]);
        smtp_command($socket, 'MAIL FROM:<' . $cfg['from_email'] . '>', [250]);
        smtp_command($socket, 'RCPT TO:<' . $cfg['to_email'] . '>', [250, 251]);
        smtp_command($socket, 'DATA', [354]);
        $boundary = 'inthos_' . bin2hex(random_bytes(12));
        $encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
        $headers = [
            'Date: ' . date(DATE_RFC2822),
            'From: ' . (string)$cfg['from_name'] . ' <' . $cfg['from_email'] . '>',
            'To: ' . $cfg['to_email'],
            'Reply-To: ' . $replyTo,
            'Subject: ' . $encodedSubject,
            'MIME-Version: 1.0',
            'Content-Type: multipart/alternative; boundary="' . $boundary . '"'
        ];
        $body = '--' . $boundary . "\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($plain));
        $body .= '--' . $boundary . "\r\nContent-Type: text/html; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($html));
        $body .= '--' . $boundary . "--\r\n";
        $message = implode("\r\n", $headers) . "\r\n\r\n" . $body;
        $message = preg_replace('/(?m)^\./', '..', $message);
        if (fwrite($socket, $message . "\r\n.\r\n") === false) throw new RuntimeException('Could not transmit the email message.');
        smtp_expect($socket, [250]);
        @fwrite($socket, "QUIT\r\n");
    } finally { fclose($socket); }
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') respond(405, false, 'Method not allowed.');
$contentType = strtolower((string)($_SERVER['CONTENT_TYPE'] ?? ''));
if (strpos($contentType, 'application/json') === false) respond(415, false, 'Please submit the form using the website.');
$origin = (string)($_SERVER['HTTP_ORIGIN'] ?? '');
$host = strtolower((string)($_SERVER['HTTP_HOST'] ?? ''));
if ($origin !== '') {
    $originHost = strtolower((string)parse_url($origin, PHP_URL_HOST));
    if ($originHost !== $host) respond(403, false, 'Invalid website origin.');
}
$raw = file_get_contents('php://input');
if ($raw === false || strlen($raw) > 12000) respond(413, false, 'The enquiry is too large.');
$data = json_decode($raw, true);
if (!is_array($data)) respond(400, false, 'Invalid form submission.');
if (!empty($data['website'])) respond(200, true, 'Thank you.'); // honeypot
$field = static fn(string $k, int $max): string => mb_substr(trim(str_replace("\0", '', (string)($data[$k] ?? ''))), 0, $max + 1);
$name = $field('name', 100);
$company = $field('company', 120);
$email = clean_header((string)($data['email'] ?? ''));
$whatsapp = $field('whatsapp', 30);
$businessType = $field('business_type', 60);
$service = $field('service', 60);
$properties = $field('properties', 30);
$message = $field('message', 4000);
$pagePath = mb_substr(preg_replace('~[^a-zA-Z0-9/_\-.]~', '', (string)($data['page'] ?? '')), 0, 120);
$elapsed = (int)($data['elapsed'] ?? 0);
if (isset($data['elapsed']) && $elapsed < 3) respond(200, true, 'Thank you.'); // submitted too fast: likely a bot
if ($name === '' || mb_strlen($name) > 100) respond(422, false, 'Please enter your name (maximum 100 characters).');
if ($company === '') $company = 'Not provided';
if (mb_strlen($company) > 120) respond(422, false, 'Company name is too long.');
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 254) respond(422, false, 'Please enter a valid email address.');
if ($whatsapp !== '' && !preg_match('/^[+0-9 ()\-]{7,20}$/', $whatsapp)) respond(422, false, 'Please enter a valid WhatsApp number.');
// v2 service list, plus the v1 values so older cached pages keep working.
$allowed = ['IT Assessment','Managed IT','Network & Wi-Fi','Cybersecurity','WhatsApp AI Assistant','AI & Automation','Digital Platforms & Integration','Multi-Property IT','Technology Consulting','Other',
            'Hospitality OS','Technology strategy'];
if (!in_array($service, $allowed, true)) respond(422, false, 'Please select a valid service.');
$businessAllowed = ['Hotel or resort','Villa or private estate','Villa management company','Restaurant or F&B','Hospitality group','Other',''];
if (!in_array($businessType, $businessAllowed, true)) respond(422, false, 'Please select a valid business type.');
if (!in_array($properties, ['','1','2–5','6–10','More than 10'], true)) respond(422, false, 'Please select a valid number of properties.');
if ($businessType === '') $businessType = 'Not provided';
if ($whatsapp === '') $whatsapp = 'Not provided';
if ($properties === '') $properties = 'Not provided';
if ($message === '' || mb_strlen($message) > 4000) respond(422, false, 'Please enter a message (maximum 4,000 characters).');
if (preg_match_all('~https?://~i', $message) > 3) respond(422, false, 'Please remove some links from your message.');
// Simple IP-based rate limit: max 5 accepted attempts in 10 minutes.
$ip = (string)($_SERVER['REMOTE_ADDR'] ?? 'unknown');
$rateFile = rtrim(sys_get_temp_dir(), DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR . 'inthos_' . hash('sha256', $ip) . '.json';
$now = time(); $attempts = [];
if (is_file($rateFile)) { $saved = json_decode((string)@file_get_contents($rateFile), true); if (is_array($saved)) $attempts = $saved; }
$attempts = array_values(array_filter($attempts, fn($t) => is_int($t) && $t > $now - 600));
if (count($attempts) >= 5) respond(429, false, 'Too many enquiries from this connection. Please wait a few minutes or email inquiry@inthos.id.');
$attempts[] = $now; @file_put_contents($rateFile, json_encode($attempts), LOCK_EX);
// Config is kept outside the web root so Git deploys never overwrite or expose it.
$configFile = '';
foreach ([dirname(__DIR__, 3) . '/inthos-private/contact-config.php', __DIR__ . '/contact-config.php'] as $candidate) {
    if (is_file($candidate)) { $configFile = $candidate; break; }
}
if ($configFile === '') respond(500, false, 'Email configuration is missing. Please contact the website administrator.');
$cfg = require $configFile;
if (!is_array($cfg) || strpos((string)($cfg['smtp_password'] ?? ''), 'PASTE_YOUR_') === 0 || empty($cfg['smtp_password'])) respond(503, false, 'The website email account has not been configured yet.');
$subject = 'INTHOS enquiry: ' . $service . ' - ' . ($company !== 'Not provided' ? $company : $name);
$safe = static fn($v) => htmlspecialchars((string)$v, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$rows = ['Name' => $name, 'Company/property' => $company, 'Business type' => $businessType, 'Email' => $email, 'WhatsApp' => $whatsapp, 'Interested service' => $service, 'Number of properties' => $properties, 'Page' => $pagePath ?: '/'];
$plain = "New enquiry from INTHOS website\n\n";
foreach ($rows as $k => $v) $plain .= "$k: $v\n";
$plain .= "\nRequirements:\n$message\n\nWebsite: https://inthos.id/";
$html = '<h2>New INTHOS website enquiry</h2><table cellpadding="6" style="border-collapse:collapse">';
foreach ($rows as $k => $v) $html .= '<tr><th align="left" style="border-bottom:1px solid #ddd">'.$safe($k).'</th><td style="border-bottom:1px solid #ddd">'.$safe($v).'</td></tr>';
$html .= '</table><p><b>Requirements:</b><br>'.nl2br($safe($message)).'</p>';
try {
    send_smtp($cfg, $subject, $plain, $html, $email);
    respond(200, true, 'Your enquiry has been sent.');
} catch (Throwable $e) {
    error_log('INTHOS contact mail error: ' . $e->getMessage());
    respond(502, false, 'The email server could not send your enquiry. Please check the Hostinger SMTP settings or email inquiry@inthos.id directly.');
}
