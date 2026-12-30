# HAZE Institute Smart Portal — React + PHP/Database Edition

Redesigned light, fast-loading **React 18** frontend backed by a **PHP 8 + PDO (SQLite/MySQL)** API for **HAZE Institute of Computer Education** (`haze.supavsolutions.com`), prepared for **SuPav Solutions**.

## Architecture
- **`index.html` + `app.js`** — Clean, light-themed React 18 UI (`#ffffff` / `#f8fafc` / `#1d4ed8`), zero-build production UMD with instant load and automatic offline/static fallback.
- **`api/config.php` & `api/bootstrap.php`** — PDO database layer supporting **MySQL** (via `DB_DRIVER=mysql`) for Hostinger production and zero-config **SQLite** (`api/haze.db`) locally.
- **`api/schema.sql`** — Complete schema (`abouts`, `courses`, `news`, `upcoming_events`, `our_students`, `certificates`, `students`, `registrations`).
- **`api/home.php`, `api/verify.php`, `api/student-login.php`, `api/register.php`** — REST endpoints fixing the 404 routes and unpopulated homepage tables.

## Running Locally
- **With PHP (full database API):**
  ```bash
  php -S 127.0.0.1:8765
  ```
- **Static preview (automatic fallback):**
  ```bash
  python3 -m http.server 8765 --bind 127.0.0.1
  ```
