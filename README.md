# SkillLive

SkillLive is a live-learning platform where students discover and join classes, and approved faculty can create and host them.

## What it includes

- Student registration and sign-in, plus a separate Faculty sign-in choice.
- Faculty applications reviewed by an admin or moderator.
- Admin tools to approve faculty and add/remove trusted moderators.
- Faculty Mode and class creation restricted to approved faculty on both the frontend and backend.
- PostgreSQL-backed class and profile data, including editable profile photos.
- Live classroom video and room chat through the Jitsi React SDK.

## Project structure

- `skilllive/` — React frontend and Express/PostgreSQL backend.
- `documentation/` — system overview, local setup/admin guide, and community policy draft.

Start with the [documentation index](documentation/README.md).

## Run locally

Requirements: Node.js 20+ and a running PostgreSQL database configured for the backend.

### Backend

Open a terminal:

```cmd
cd /d "D:\Parul Hackthon\skilllive\server"
npm ci
if not exist .env copy .env.example .env
npm run dev
```

Keep the backend terminal open. On startup it applies pending SQL migrations when AUTO_MIGRATE=true.

### Frontend

Open a second terminal:

```cmd
cd /d "D:\Parul Hackthon\skilllive"
npm ci
npm run dev
```

Open the Vite address printed in the terminal, usually http://localhost:5173.

Update `skilllive/server/.env` if your PostgreSQL connection differs from the example. Do not use development secrets or example database credentials in a production deployment.

## Faculty and admin access

New accounts are students. Students request faculty access from their Profile page. An admin or moderator reviews the request. After approval, the user signs out and chooses Faculty on the login page; the account can then switch to Faculty Mode and create classes.

To set up the first local admin, register the account first, then run this from the server folder:

```cmd
npm run set-role -- your-email@example.com admin
```

Replace the example email with the registered account email. Admins can add trusted existing student accounts as moderators from the Admin page. Keep admin access limited to trusted project owners.

## Current limitations

- Faculty affiliation is reviewed manually; institutional email is not automatically verified.
- Moderators share a global faculty review queue. Institution-level delegated review is a future scaling step.
- The classroom currently uses the public Jitsi meeting service. Configure a private/managed meeting service before production use.
- SMTP and LiveKit integrations need provider credentials. See the [system overview](documentation/SYSTEM_OVERVIEW.md) for details.
- The [policy](documentation/POLICY.md) is a project draft and should be reviewed before public adoption.