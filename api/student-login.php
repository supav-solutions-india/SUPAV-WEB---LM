<?php
declare(strict_types=1);
require_once __DIR__ . '/config.php';

$input = json_decode(file_get_contents('php://input') ?: '{}', true) ?: $_POST;
$roll = strtoupper(trim((string)($input['roll_no'] ?? '')));
$pass = (string)($input['password'] ?? '');

if ($roll === '' || $pass === '') {
    json_response(['ok' => false, 'error' => 'Roll number and password are required.'], 400);
}

$pdo = get_db();
$stmt = $pdo->prepare("SELECT * FROM students WHERE roll_no = ?");
$stmt->execute([$roll]);
$student = $stmt->fetch();

if (!$student || !password_verify($pass, $student['password_hash'])) {
    json_response(['ok' => false, 'error' => 'Invalid roll number or password.'], 401);
}

unset($student['password_hash']);
json_response(['ok' => true, 'student' => $student]);
