<?php
declare(strict_types=1);
require_once __DIR__ . '/config.php';

try {
    $pdo = get_db();
    $about = $pdo->query("SELECT * FROM abouts LIMIT 1")->fetch() ?: [];
    $courses = $pdo->query("SELECT * FROM courses WHERE is_active = 1 ORDER BY id ASC")->fetchAll();
    $news = $pdo->query("SELECT * FROM news ORDER BY id DESC")->fetchAll();
    $events = $pdo->query("SELECT * FROM upcoming_events ORDER BY id ASC")->fetchAll();
    $testimonials = $pdo->query("SELECT * FROM our_students ORDER BY id ASC")->fetchAll();

    json_response([
        'ok' => true,
        'about' => $about,
        'stats' => [
            'courses_offered' => count($courses),
            'students_trained' => 274,
            'practical_training_pct' => 100,
            'years_experience' => 10,
        ],
        'courses' => $courses,
        'news' => $news,
        'events' => $events,
        'testimonials' => $testimonials,
    ]);
} catch (Throwable $e) {
    json_response(['ok' => false, 'error' => 'Database error'], 500);
}
