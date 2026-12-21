<?php
// INTHOS contact form SMTP settings: TEMPLATE ONLY.
// The real file lives on the server and is never committed to Git.
return [
    'smtp_host' => 'smtp.hostinger.com',
    'smtp_port' => 465,
    'smtp_security' => 'ssl', // use 'tls' with port 587 if advised by Hostinger
    'smtp_username' => 'inquiry@inthos.id',
    'smtp_password' => 'PASTE_YOUR_MAILBOX_PASSWORD',
    'from_email' => 'inquiry@inthos.id',
    'from_name' => 'INTHOS Website',
    'to_email' => 'inquiry@inthos.id',
    'to_name' => 'INTHOS Enquiries',
];
