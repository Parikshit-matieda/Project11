# Basic Course Website (HTML/CSS/JS + PHP + MySQL)

A minimal example site that lists courses and lets you add new ones. Built for local use with XAMPP (Apache + MySQL + PHP).

## Structure

```
index.html
notes.html
assets/
  styles.css
  script.js
  notes.js
php/
  config.php
  courses.php      # GET list of courses (JSON)
  add_course.php   # POST add a course (JSON)
  notes.php        # GET list of notes (JSON)
  add_note.php     # POST add a note (JSON)
schema.sql         # Database and table
```

## Prerequisites
- XAMPP installed (Apache and MySQL running)
- PHP enabled in Apache

## Setup
1. Import database and table
   - Open `http://localhost/phpmyadmin`
   - Create a database `courses_db` (or use any name you like)
   - Import `schema.sql`
2. Configure credentials
   - Edit `php/config.php` if your MySQL user/password/host/port differ
   - Default user is `root` with an empty password on XAMPP
3. Place the project in your XAMPP web root
   - On Windows: copy this folder to `C:\xampp\htdocs\course-site` (for example)
   - Access it at `http://localhost/course-site/`

## Endpoints
- `GET php/courses.php` → returns courses as JSON
- `POST php/add_course.php` with JSON body `{ "title": "...", "description": "..." }` (requires login)
- `POST php/delete_course.php` with JSON `{ "id": 123 }` (requires login)
- `POST php/update_course.php` with JSON `{ "id": 123, "title": "...", "description": "..." }` (requires login)
- `POST php/signup.php` with JSON `{ "email": "...", "password": "..." }`
- `POST php/login.php` with JSON `{ "email": "...", "password": "..." }`
- `POST php/logout.php`
- `GET php/me.php` → returns `{ user: { id, email } | null }`

### Notes endpoints
- `GET php/notes.php` → returns all notes; optional query `?subject=html|css|javascript`
- `POST php/add_note.php` with JSON `{ "subject": "html|css|javascript", "title": "...", "content": "..." }` (requires login)

## Troubleshooting
- If you see an error like "Database error":
  - Ensure MySQL is running
  - Confirm the database and table exist (run `schema.sql`)
  - Check `php/config.php` DSN, user, and password
- If PHP returns a 500 error, check `xampp\apache\logs\error.log` for details

## Notes
- Uses PDO with prepared statements
- CORS headers are enabled for local usage; remove in production
- This is intentionally simple and not meant for production use

## UI Enhancements
- Inline Edit/Delete actions on each course (requires login)
- Search box filters courses by title/description client-side
- Notes page with subject filter (HTML/CSS/JavaScript) and search, plus add note (requires login)
