# SkillLive system overview

## What SkillLive does

SkillLive is a web app for people to find and join live learning classes. Students can create accounts, browse classes, enroll, and join a live classroom. Approved faculty can publish classes and manage the sessions they host. Admins and moderators review faculty requests and help enforce platform rules.

## How the main flows work

### Student account and login

1. A new user registers with a username, email, and password. New accounts start with the database role `user` (shown as Student in the UI).
2. The backend hashes passwords with bcrypt. It never stores the submitted password as plain text.
3. On successful login, the server issues a signed JWT. The frontend stores it in browser local storage and sends it as a Bearer token for protected API calls.
4. The login page has Student and Faculty choices. Faculty login succeeds only for an approved `faculty` or `admin` account. Selecting Faculty does not grant that role.

### Request and receive faculty access

1. A signed-in student opens Profile and submits their institution, department, institutional email, and verification details.
2. The server stores the request with `pending` status. A user can have only one pending request at a time.
3. An admin or moderator reviews the details from the Admin page and approves or rejects the request.
4. Approval changes the account role to `faculty`. The applicant signs out and logs in with the Faculty choice to load the new role.
5. Only approved faculty (and admins) see the Faculty Mode switch. Switching modes changes the interface; the server role remains the source of permission.

The app does not automatically verify institutional email ownership or faculty employment. Reviewers must check the submitted evidence.

### Create and join a class

1. An approved faculty member switches to Faculty Mode and selects Create Class.
2. The frontend validates the class form and sends it to the API.
3. The backend checks the user's role before accepting a class creation request. It stores the class in PostgreSQL.
4. Students browse available classes and enroll. Protected class actions require a signed-in account.
5. The classroom page embeds Jitsi at meet.jit.si for video, microphone, camera, screen sharing, and room chat. The browser must be allowed to use the camera and microphone.

### Profile picture

The browser crops a selected image to a square and compresses it to JPEG. The backend validates the data URL and saves it in the user's PostgreSQL profile record. The profile page can change or remove it.

## Architecture

```mermaid
flowchart LR
  Student[Student browser] -->|React pages and JWT| Vite[React + Vite frontend]
  Faculty[Approved faculty browser] -->|Create class| Vite
  Vite -->|JSON API /api| Express[Express backend]
  Express -->|SQL queries and migrations| DB[(PostgreSQL)]
  Admin[Admin or moderator] -->|Review requests| Vite
  Vite -->|Meeting embed| Jitsi[Jitsi public meeting service]
```

## Technology used

### Frontend

- React 19 for the interface.
- Vite 8 for local development and production builds.
- React Router 7 for page navigation and protected routes.
- CSS for the visual design.
- @jitsi/react-sdk to embed the live classroom video meeting.

### Backend

- Node.js 20 or newer.
- Express 5 for HTTP API routes.
- PostgreSQL accessed with pg; schema changes are SQL migrations.
- bcryptjs for password hashing.
- JSON Web Tokens for signed-in sessions.
- Zod for request validation.
- Helmet, CORS, and express-rate-limit for baseline security controls.
- Socket.IO for realtime server features included in the backend.
- LiveKit and Nodemailer packages are included, but need external credentials. The current classroom interface uses Jitsi rather than LiveKit.

## Challenges and how they were addressed

| Challenge | What changed |
|---|---|
| The login page and real account flow were missing or only represented by demo controls. | Added real registration and login pages connected to the API. |
| A student could reach class creation too easily. | Added separate student and faculty login choices, a faculty application/review flow, and role checks in both the frontend route and backend API. |
| One trusted person could become the review bottleneck. | Admins can add or remove trusted moderators from the Admin page. Moderators can share faculty application reviews but cannot manage moderators. The backend includes report APIs, but report review is not surfaced as a dashboard in this version. |
| Profile photos could not be selected or edited. | Added an optional signup photo picker and profile edit/remove controls; images are resized before saving. |
| The classroom showed an initials avatar and students lacked camera controls. | Changed the Jitsi setup so video starts enabled and all participants have camera, microphone, chat, and screen-share controls. Browser permissions and a working camera are still required. |
| PostgreSQL setup and starting the app were confusing. | Added local run steps and a first-admin setup command in the admin guide. |

## Current project limits

- Faculty requests are reviewed manually; there is no email OTP or automatic institution verification yet.
- Moderators share a single global faculty review queue. Report review endpoints exist in the backend, but the current Admin page does not include a report queue. This is suitable for a prototype, not an institution-scale production service.
- The Jitsi room is a public Jitsi meeting embed. For production, use a managed/private video setup and secure room tokens.
- SMTP and LiveKit are optional and are not configured by default.
- Featured cards on the home page may be sample UI content; check Explore for API-loaded classes.
- The policy document is a project policy draft. The app does not yet enforce every policy through automated workflows.