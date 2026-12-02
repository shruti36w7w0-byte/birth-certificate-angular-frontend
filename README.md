# Birth Certificate Portal — Angular Frontend

Angular standalone frontend for the Laravel API in the supplied backend ZIP.

## Requirements
- Node.js 20.19+ (or a version supported by Angular 19)
- PHP/Laravel backend running at `http://127.0.0.1:8000`
- Backend database migrated and states/districts populated

## Run
Open a terminal in this folder and run:

```bash
npm install
npm start
```

Open `http://localhost:4200`.

## API URL
Configured in `src/app/api.service.ts`:
`http://127.0.0.1:8000/api`

Change `API_URL` there if your Laravel server uses another host/port.

## Features
- Citizen registration and username/password login using backend JWT
- Bearer token interceptor and logout
- State list and dependent district dropdown
- Submit and list citizen applications
- Clerk/Admin application review queue; approve or reject with reason
- Download approved certificate PDF
- Admin creates clerk accounts

## Important backend notes
- Public registration creates `ROLE_USER` citizens only. Admin and clerk users must be created by the backend/admin workflow.
- For the frontend to call the API from `localhost:4200`, configure Laravel CORS to allow that origin and the `Authorization` header.
- The API uses `auth:api` and expects JWT in `Authorization: Bearer <token>`.
- The rejected-application resubmit endpoint in this frontend currently needs a small workflow adjustment if you want users to edit before submitting: the backend route accepts PUT `/applications/{id}/resubmit`. Update the form flow to stage changes before calling it; the provided UI is a starter integration.
