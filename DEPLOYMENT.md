# Vinayaka Institution Deployment Guide

This project is split into two parts:

- Frontend: `frontend/`
- Backend: `backend/`

The backend handles the enquiry form and sends emails through Resend. The frontend is a static website.

## 1. Prepare the Repository

1. Push the project to a GitHub repository.
2. Keep the folder structure exactly as it is now.
3. Make sure `backend/.env.example` stays in the repo and `backend/.env` is not committed.

## 2. Deploy the Backend on Render

### Render service settings

1. Log in to Render.
2. Create a new **Web Service**.
3. Connect your GitHub repository.
4. Set the **Root Directory** to `backend`.
5. Set the **Build Command** to:

```bash
npm install
```

6. Set the **Start Command** to:

```bash
node server.js
```

7. Choose the free or paid instance you want.

### Render environment variables

Add these in the Render dashboard:

```bash
PORT=3000
ENQUIRY_TO_EMAIL=lovespapa121@gmail.com
RESEND_API_KEY=your_real_resend_api_key
RESEND_FROM_EMAIL=Vinayaka Institution <onboarding@resend.dev>
MAIL_REPLY_TO=lovespapa121@gmail.com
FRONTEND_ORIGIN=https://your-vercel-app.vercel.app
```

### After deploy

1. Deploy the service.
2. Copy the Render service URL.
3. Keep that URL for the frontend configuration in step 3.

## 3. Deploy the Frontend on Vercel

### Vercel project settings

1. Log in to Vercel.
2. Create a new project and connect the same GitHub repository.
3. Set the **Root Directory** to `frontend`.
4. Import the project as a **Static Site**.
5. No build command is required for plain HTML/CSS/JS.

### Frontend API configuration

Before deploying, open `frontend/index.html` and set:

```html
window.API_BASE_URL = "https://your-render-backend-url";
```

Use the exact Render service URL from step 2.

### CORS note

If you set `FRONTEND_ORIGIN` on Render, use your exact Vercel URL. If you leave it unset, the backend allows requests from any origin.

### If you prefer to keep it editable after deployment

You can leave `window.API_BASE_URL` empty while testing locally, but for production the frontend must point to the Render backend URL.

## 4. Test the Deployed Setup

1. Open the Vercel frontend URL.
2. Fill in the enquiry form.
3. Submit the form.
4. Confirm that:
   - the toast shows success,
   - the backend receives the request,
   - the email is delivered to `lovespapa121@gmail.com`.

## 5. Local Development Notes

### Backend locally

```bash
cd backend
npm install
npm start
```

### Frontend locally

Open `frontend/index.html` in a browser, or serve it with any static server.

If the frontend is running separately from the backend, update `window.API_BASE_URL` to the backend URL.

## 6. Common Issues

- If the form shows a config error, check that `backend/.env` exists and contains a valid `RESEND_API_KEY`.
- If the form submits but no email arrives, check the Resend dashboard logs.
- If the frontend cannot reach the backend, confirm `window.API_BASE_URL` matches the Render URL exactly.
- If Render fails to start, verify the root directory is `backend` and the start command is `node server.js`.