# Setup and admin guide

## Run SkillLive locally

Requirements: Node.js 20 or newer, PostgreSQL running locally, and the project database/role configured.

### 1. Start the backend

Open Command Prompt:

    cd /d "D:\Parul Hackthon\skilllive\server"
    npm ci
    if not exist .env copy .env.example .env
    npm run dev

Keep this terminal open. With AUTO_MIGRATE=true, the server applies pending SQL migrations during startup. Wait for the message that the API is listening on port 4000.

If PostgreSQL reports an authentication or database error, check the values in server/.env against your local PostgreSQL setup. Do not use development credentials in production.

### 2. Start the frontend

Open a second Command Prompt:

    cd /d "D:\Parul Hackthon\skilllive"
    npm ci
    npm run dev

Open the Vite address shown in the terminal, usually http://localhost:5173.

## Bootstrap the first admin

New registrations are students. After registering the account you want to use as the project owner, open another Command Prompt:

    cd /d "D:\Parul Hackthon\skilllive\server"
    npm run set-role -- your-email@example.com admin

Replace the example email with the registered account's email. Sign out and back in so the browser reloads the account role. The Admin link should then appear.

This command changes a role in the local database. Only run it for an account you control. For a deployed environment, use its server-side database/configuration process instead of exposing a role-changing command to public users.

## Delegate reviews to moderators

1. The admin signs into SkillLive and opens Admin.
2. Under Review Team, enter the email of an existing student account and select Add moderator.
3. The moderator signs out and back in to load the new role.
4. Moderators can review faculty applications. The backend has report review endpoints, but the current Admin page has no report review screen. Moderators cannot add or remove moderators.
5. To remove review access, select Remove beside the moderator. Their role returns to Student.

Moderator and faculty are separate roles in this version. Use a dedicated account for moderation.

## Review faculty applications

1. Applicants register as students and submit the faculty form from Profile.
2. The Admin page lists pending applications and shows institution, department, institutional email, and verification details.
3. Verify the affiliation using trustworthy evidence, then choose Approve faculty or Reject.
4. On approval, the server changes the user role to faculty. Ask the faculty member to sign out and choose Faculty on the login page.

Institutional email is collected but not independently verified by the application. Do not approve based only on an email string.

## Create a class

1. The approved faculty member signs in with the Faculty login choice.
2. Select Switch to Faculty Mode in the navigation.
3. Choose Create Class, fill in title, category, level, description, date, time, and duration, then publish.
4. Students can find the class in Explore and enroll.
5. In a live classroom, allow camera/microphone permissions. Students cannot create classes; the backend rejects class creation from accounts without the faculty/admin role.

## Roles

| Role | Main access |
|---|---|
| Student (user) | Browse, enroll, join classes, update profile, and apply for faculty access. |
| Faculty (faculty) | Student features plus class creation and hosting access. Does not get platform admin powers. |
| Moderator (moderator) | Review faculty requests. Report review endpoints exist but have no dashboard screen yet. Cannot manage moderators or grant admin rights. |
| Admin (admin) | Platform-level review and moderator management. Keep this role limited to trusted owners. |

The first admin is configured through the command above. Later admins can also be assigned through the server's set-role command; there is no public admin self-registration.