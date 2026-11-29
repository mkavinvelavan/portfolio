# Deploying the portfolio (free, Netlify)

1. Go to **app.netlify.com** and sign up with **GitHub**.
2. **Add new site → Import an existing project → GitHub**, then pick **mkavinvelavan/portfolio**.
3. Leave the build command empty and the publish directory as `.` (netlify.toml sets this).
4. Before deploying, open **Add environment variables** and add:
   - Key `GROQ_API_KEY`, value: your Groq key (starts with `gsk_`). Never put it in index.html or GitHub.
5. Click **Deploy**.
6. In **Site configuration → Change site name**, set it to `kavinvelavan`, so the address becomes `kavinvelavan.netlify.app`.
   If that name is taken, pick another and replace `kavinvelavan.netlify.app` in the three meta tags near the top of index.html.

The AI twin runs from `netlify/functions/chat.mjs`, which wraps `api/chat.js`. The site still deploys on Vercel too (vercel.json + api/chat.js).

## Updating later
Change files on GitHub (or ask Claude to push), and Netlify redeploys automatically.
