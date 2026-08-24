# FORGE Tracker — private Vercel deploy

## 1. Push to GitHub
Create a new repo (public or private, doesn't matter — middleware.js
protects it either way) and upload BOTH files preserving this exact
structure at the repo root:

    index.html
    middleware.js

## 2. Deploy to Vercel
1. Go to vercel.com -> sign up free (GitHub login is easiest)
2. "Add New Project" -> Import the repo you just created
3. Framework preset: "Other" (no build step needed) -> Deploy

## 3. Set your password
In the Vercel dashboard: Project -> Settings -> Environment Variables, add:

    BASIC_AUTH_USER = pick-a-username
    BASIC_AUTH_PASS = pick-a-strong-password

Then go to Deployments -> click the "..." on the latest deploy -> Redeploy
(env vars only apply after a redeploy).

## 4. Use it
Visit your https://your-project.vercel.app URL on your phone in Chrome.
It will show a native login prompt (browser-level, not a webpage) — enter
the username/password you set. Once in, tap Chrome's menu (⋮) -> "Add to
Home screen". Notifications and offline caching now work fully since this
is a real https:// origin.

## Changing the password later
Just update the two Environment Variables in Vercel and redeploy — no
code changes needed.
