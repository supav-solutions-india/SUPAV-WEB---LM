<?php
declare(strict_types=1);

function ensure_seeded(PDO $pdo): void {
    $driver = $pdo->getAttribute(PDO::ATTR_DRIVER_NAME);
    $autoInc = $driver === 'mysql' ? 'INT AUTO_INCREMENT PRIMARY KEY' : 'INTEGER PRIMARY KEY AUTOINCREMENT';

    $pdo->exec("CREATE TABLE IF NOT EXISTS abouts (
        id {$autoInc},
        title VARCHAR(200) NOT NULL,
        description TEXT NOT NULL,
        since_year VARCHAR(10) DEFAULT '2015',
        reg_no VARCHAR(60) DEFAULT 'GBN/03289/2019-2020',
        udyam_no VARCHAR(60) DEFAULT 'UDYAM-UP-28-0021422'
    )");

    $pdo->exec("CREATE TABLE IF NOT EXISTS courses (
        id {$autoInc},
        course_name VARCHAR(200) NOT NULL,
        category VARCHAR(50) NOT NULL,
        course_duration VARCHAR(50) NOT NULL,
        max_fees INT NOT NULL,
        offer_fees INT NOT NULL,
        description TEXT NOT NULL,
        is_active INT DEFAULT 1
    )");

    $pdo->exec("CREATE TABLE IF NOT EXISTS news (
        id {$autoInc},
        title VARCHAR(200) NOT NULL,
        summary TEXT NOT NULL,
        published_label VARCHAR(80) NOT NULL
    )");

    $pdo->exec("CREATE TABLE IF NOT EXISTS upcoming_events (
        id {$autoInc},
        event_title VARCHAR(200) NOT NULL,
        event_schedule VARCHAR(120) NOT NULL,
        description TEXT NOT NULL
    )");

    $pdo->exec("CREATE TABLE IF NOT EXISTS our_students (
        id {$autoInc},
        student_name VARCHAR(120) NOT NULL,
        course_name VARCHAR(160) NOT NULL,
        description TEXT NOT NULL
    )");

    $pdo->exec("CREATE TABLE IF NOT EXISTS certificates (
        cert_id VARCHAR(40) PRIMARY KEY,
        student_name VARCHAR(120) NOT NULL,
        course_name VARCHAR(180) NOT NULL,
        grade VARCHAR(10) NOT NULL,
        issued_date VARCHAR(40) NOT NULL,
        status VARCHAR(40) DEFAULT 'Verified Authentic'
    )");

    $pdo->exec("CREATE TABLE IF NOT EXISTS students (
        roll_no VARCHAR(40) PRIMARY KEY,
        password_hash VARCHAR(255) NOT NULL,
        full_name VARCHAR(120) NOT NULL,
        batch_name VARCHAR(120) NOT NULL,
        attendance_pct INT NOT NULL,
        fee_paid INT NOT NULL,
        fee_due INT NOT NULL,
        next_module VARCHAR(160) NOT NULL,
        quiz_score VARCHAR(40) NOT NULL
    )");

    $pdo->exec("CREATE TABLE IF NOT EXISTS registrations (
        id {$autoInc},
        course_id INT NOT NULL,
        course_name VARCHAR(200) NOT NULL,
        full_name VARCHAR(120) NOT NULL,
        email VARCHAR(160) DEFAULT '',
        phone VARCHAR(30) NOT NULL,
        payment_plan VARCHAR(30) DEFAULT 'full',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )");

    $count = (int)$pdo->query("SELECT COUNT(*) FROM courses")->fetchColumn();
    if ($count > 0) {
        return;
    }

    $stmt = $pdo->prepare("INSERT INTO abouts (title, description) VALUES (?, ?)");
    $stmt->execute([
        'About HAZE Institute of Computer Education',
        'Started in 2015 and registered under the MSME (Govt. of India) and Trust Act, HAZE Institute of Computer Education (HICE) promotes computer literacy by delivering affordable, practical, and job-oriented IT training in Chipiyana Buzurg, GB Nagar (near Lal Kuan, Ghaziabad).'
    ]);

    $courses = [
        ['Advance Diploma in Computer Application & Web Design (ADCA-WEB)', 'diploma', '12 Months', 15000, 12000, 'Office automation, web design & junior IT executive skills'],
        ['Diploma in Computer Software Technology', 'diploma', '12 Months', 15000, 12000, 'Software support, database & application development'],
        ['Computer Teacher Training Course (CTTC)', 'diploma', '15 Months', 15000, 12000, 'Computer instructor & school lab trainer certification'],
        ['Diploma in Secretarial Practice & Publishing (DSPP)', 'diploma', '12 Months', 15000, 12000, 'Executive assistant, DTP & office publishing roles'],
        ['Diploma in Information Technology (DIT)', 'diploma', '6 Months', 8000, 6500, 'IT operations & core office computing support'],
        ['Diploma in Professional Computer Accounting (DPCA)', 'accounting', '6 Months', 8000, 6500, 'Accounts executive, GST & Tally/Marg billing'],
        ['Diploma in Computer Hardware (DCH) - Card Level', 'diploma', '6 Months', 8000, 6000, 'PC assembly, troubleshooting & hardware technician'],
        ['Certificate Course in Web Technology (CCWT)', 'programming', '6 Months', 8000, 6000, 'Frontend & dynamic web development (synced in registration)'],
        ['Certified Course In Tally Accounting', 'accounting', '3 Months', 6500, 5000, 'Tally Prime, GST billing & inventory accounting'],
        ['Certificate Course in Computer Awareness (CCCA)', 'certificate', '3 Months', 4500, 3000, 'Essential MS Office, internet & digital literacy'],
        ['Certificate Course in Web Designing (CCWD)', 'programming', '3 Months', 5000, 3000, 'HTML, CSS & responsive website designing'],
        ['Certificate in Python Language', 'programming', '3 Months', 5000, 3000, 'Python scripting, logic building & automation'],
        ['Certificate in Java (Basic)', 'programming', '3 Months', 3500, 3000, 'Core Java & object-oriented programming fundamentals'],
        ['Certificate in C++ Language', 'programming', '3 Months', 5000, 3000, 'Object-oriented programming & DSA preparation'],
        ['Certificate in C Language', 'programming', '3 Months', 5000, 3000, 'Programming fundamentals & college CS prep'],
        ['Certificate in Photoshop', 'certificate', '3 Months', 4500, 3000, 'Graphic editing, banners & studio design'],
        ['Typing (Hindi & English)', 'typing', '2 Months', 2400, 2000, 'Bilingual typing speed training for clerical exams'],
        ['English Typing', 'typing', '1-2 Months', 1500, 1000, 'High-speed data entry & office typing'],
        ['Typing (Hindi – Mangal / Kruti Dev)', 'typing', '1-2 Months', 1500, 1000, 'UP govt & court Hindi typing test preparation'],
    ];

    $cStmt = $pdo->prepare("INSERT INTO courses (course_name, category, course_duration, max_fees, offer_fees, description) VALUES (?, ?, ?, ?, ?, ?)");
    foreach ($courses as $c) {
        $cStmt->execute($c);
    }

    $nStmt = $pdo->prepare("INSERT INTO news (title, summary, published_label) VALUES (?, ?, ?)");
    $nStmt->execute(['Admissions Open — New Batches', 'Morning & Evening batches starting next Monday for ADCA-WEB, Tally Prime + GST, Python, and CCCA.', 'Admissions Open']);
    $nStmt->execute(['Tally & Marg Assessment', 'Authorized Tally certification exam registration open for current DPCA and Tally Accounting students.', 'Exam Notice']);
    $nStmt->execute(['Free Trial Lab Session', 'Book a complimentary 2-day practical demo class at our Chipiyana Buzurg center (+91 98735 47665).', 'Lab Demo']);

    $eStmt = $pdo->prepare("INSERT INTO upcoming_events (event_title, event_schedule, description) VALUES (?, ?, ?)");
    $eStmt->execute(['Practical GST & Tally Prime Workshop', 'Saturday • 11:00 AM – 1:00 PM', 'Hands-on invoicing, e-way bill, and return filing session for accounting students.']);
    $eStmt->execute(['Web Design & Python Career Seminar', 'Next Wednesday • 3:00 PM', 'Guidance on building real portfolio projects during CCWD, CCWT, and Python training.']);
    $eStmt->execute(['Hindi & English Typing Speed Test', 'Monthly • First Friday', 'Mock typing assessment (Mangal / Kruti Dev & English) modeled on SSC & UP govt patterns.']);

    $sStmt = $pdo->prepare("INSERT INTO our_students (student_name, course_name, description) VALUES (?, ?, ?)");
    $sStmt->execute(['Rohan Verma', 'Certified Course in Tally Accounting', 'The practical Tally Prime and GST billing sessions helped me clear my job interview in Noida within two weeks.']);
    $sStmt->execute(['Priya Sharma', 'ADCA-WEB (12 Months)', 'From MS Office to HTML/CSS web design, every concept was taught step by step on individual lab systems.']);
    $sStmt->execute(['Ankit Kumar', 'Certificate in Python & Typing', 'Affordable fees, supportive teachers, and regular practice tests gave me the confidence to apply for technical roles.']);

    $certStmt = $pdo->prepare("INSERT INTO certificates (cert_id, student_name, course_name, grade, issued_date) VALUES (?, ?, ?, ?, ?)");
    $certStmt->execute(['HICE-2026-0142', 'Rohan Verma', 'Certified Course In Tally Accounting', 'A+', '14 Nov 2026']);
    $certStmt->execute(['HICE-2025-0891', 'Priya Sharma', 'ADCA-WEB (12 Months)', 'A', '22 Aug 2025']);

    $stuStmt = $pdo->prepare("INSERT INTO students (roll_no, password_hash, full_name, batch_name, attendance_pct, fee_paid, fee_due, next_module, quiz_score) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)");
    $stuStmt->execute(['HICE-STU-274', password_hash('demo1234', PASSWORD_DEFAULT), 'Aarav Kumar', 'ADCA-WEB (Batch 2026)', 88, 6000, 6000, 'Responsive Web Design & JS', '8/10']);
}
