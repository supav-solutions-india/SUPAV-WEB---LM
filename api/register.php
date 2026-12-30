<?php
declare(strict_types=1);
require_once __DIR__ . '/config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    json_response(['ok' => false, 'error' => 'Method not allowed'], 405);
}

$input = json_decode(file_get_contents('php://input') ?: '{}', true) ?: $_POST;
$courseId = (int)($input['course_id'] ?? 0);
$fullName = trim((string)($input['full_name'] ?? ''));
$email    = trim((string)($input['email'] ?? ''));
$phone    = trim((string)($input['phone'] ?? ''));
$plan     = trim((string)($input['payment_plan'] ?? 'full'));

if ($courseId <= 0 || $fullName === '' || $phone === '') {
    json_response(['ok' => false, 'error' => 'Course, full name, and phone number are required.'], 400);
}

$pdo = get_db();
$cStmt = $pdo->prepare("SELECT id, course_name FROM courses WHERE id = ? AND is_active = 1");
$cStmt->execute([$courseId]);
$course = $cStmt->fetch();

if (!$course) {
    json_response(['ok' => false, 'error' => 'Selected course not found.'], 404);
}

$ins = $pdo->prepare("INSERT INTO registrations (course_id, course_name, full_name, email, phone, payment_plan) VALUES (?, ?, ?, ?, ?, ?)");
$ins->execute([$course['id'], $course['course_name'], $fullName, $email, $phone, $plan]);

json_response([
    'ok' => true,
    'registration_id' => (int)$pdo->lastInsertId(),
    'message' => "Registration saved for {$fullName} ({$course['course_name']}). Our counselor will contact you at {$phone}."
], 201);
