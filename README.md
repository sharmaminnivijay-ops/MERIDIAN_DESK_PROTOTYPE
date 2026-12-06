<<<<<<< HEAD
# Campus Department Management System Prototype

A frontend-only React + Vite prototype for a campus department management portal, including Admin, Faculty, and Student role previews and a secure QR attendance workflow concept.

## Run locally
1. Install Node.js (LTS).
2. Extract this project folder.
3. Open a terminal in the folder.
4. Run:
   ```bash
   npm install
   npm run dev
   ```
5. Open the localhost URL printed by Vite.

## Prototype functionality
- Switch between Admin, Faculty, Student preview roles
- Dashboard cards and overview screens
- Navigation for Dashboard, QR Attendance, Students, Courses, Reports
- Faculty session controls (demo state), illustrative QR pattern
- Student scan simulation
- Add sample student, search/filter student table
- Export sample attendance report to CSV

## Important security note
This is a UI prototype only. The QR graphic is decorative and not scannable. There is no backend, authentication, database, camera integration, or cryptographic token verification.

For a production implementation, generate a cryptographically random, short-lived token server-side; store only a hash or securely validate it; bind it to a session/course; authenticate the student; validate expiration; enforce a unique attendance record per student/session; rate-limit endpoints; and never trust client-provided attendance status. QR refresh and server validation should be backed by the API.
=======
# MERIDIAN_DESK_PROTOTYPE
>>>>>>> 99f37e22ce839fcca8204aa0791e6f4f2ccd9e99
