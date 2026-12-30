<?php
declare(strict_types=1);
require_once __DIR__ . '/config.php';

$id = strtoupper(trim((string)($_GET['id'] ?? '')));
if ($id === '') {
    json_response(['ok' => false, 'error' => 'Certificate ID is required.'], 400);
}

$pdo = get_db();
$stmt = $pdo->prepare("SELECT cert_id, student_name, course_name, grade, issued_date, status FROM certificates WHERE cert_id = ?");
$stmt->execute([$id]);
$row = $stmt->fetch();

if (!$row) {
    json_response(['ok' => false, 'error' => 'Certificate record not found.'], 404);
}

json_response(['ok' => true, 'certificate' => $row]);
