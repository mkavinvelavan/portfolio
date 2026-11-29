# Deploy your portfolio on Vercel (free)

Total time: about 15 minutes. Everything here is free.

## What's in this folder

| File / folder | What it is |
|---|---|
| `index.html` | Your whole website |
| `assets/` | Images, background scenes and demo videos |
| `resume/` | Your resume PDF (the "Resume ↓" buttons download this) |
| `api/chat.js` | The AI twin's brain: calls Groq, answers **only** questions about you |
| `og.png`, `favicon.svg`, `apple-touch-icon.png` | Link-preview card and browser icons |
| `vercel.json`, `package.json` | Small settings files for Vercel |

---

## Step 1: Get a free Groq API key (2 min)

1. Go to **console.groq.com** and sign in.
2. Open **API Keys → Create API Key**, name it `portfolio`, and copy the key (starts with `gsk_`).
3. Keep it private. Never paste it into `index.html` or GitHub. It only goes into Vercel (Step 3).

## Step 2: Put the files on GitHub (5 min)

1. On **github.com**, click **New repository**. Name it `portfolio`. Public or private both work. Click **Create repository**.
2. On the new repo page, click **uploading an existing file**.
3. Unzip the package, open the `portfolio` folder, select **everything inside it** (not the folder itself), and drag it onto the page.
4. Click **Commit changes**.

Check: the repo's main page should show `index.html`, `assets`, `api`, `resume` and the other files directly, not inside another folder.

## Step 3: Deploy on Vercel (3 min)

1. Go to **vercel.com** and choose **Sign up → Continue with GitHub** (the free Hobby plan).
2. Click **Add New… → Project**, then **Import** your `portfolio` repo.
3. **Project Name:** type `kavinvelavan-m` to get `kavinvelavan-m.vercel.app`. If that name is taken, see Step 4.
4. **Framework Preset:** `Other`. Leave the build settings empty.
5. Open **Environment Variables** and add:
   - Name `GROQ_API_KEY`, Value: your `gsk_…` key
6. Click **Deploy**. About a minute later your site is live.

Test it: open the site, click the lime orb, and ask "What is ResearchLens?" Then try "What's the capital of France?". It should politely refuse.

## Step 4: If your address isn't kavinvelavan-m.vercel.app

The link-preview card points to `https://kavinvelavan-m.vercel.app`. If your address is different:
1. In GitHub, open `index.html` and click the pencil icon.
2. Find `kavinvelavan-m.vercel.app` (it appears 3 times near the top) and replace it with your real address.
3. Commit. Vercel redeploys automatically.

## Step 5 (optional): Turn on the contact form (3 min)

1. Go to **web3forms.com**, enter `mkavinvelavan@outlook.com`, and they email you an **Access Key**. This key is safe to put in your website.
2. In `index.html`, find `web3formsKey: ""` and paste the key between the quotes.
3. Commit. A "Send a message" form now appears in your contact section, and messages arrive in your inbox.

## Step 6 (optional): See who visits

In Vercel, open your project → **Analytics** → **Enable**. The site already includes the tracking script.

---

## Updating the site later

- **Change text or a photo:** edit the file on GitHub and commit. Vercel redeploys in about a minute.
- **New resume:** upload it to `resume/` with the same name, `Kavinvelavan_Manivasakan_Resume.pdf`.
- **New demo video:** send it to Claude, and it will compress the video and add it.

## How the AI twin stays on topic

- **Facts only:** it only knows the facts written in `api/chat.js` (the `PROFILE` section). Update that section when your resume changes.
- **Two locks against off-topic answers:**
  - Strict instructions tell the model to mark anything not about you as out of scope.
  - The server code then throws away any answer the model marks out of scope and sends a fixed message instead: *"I can only answer questions about Kavin…"*.
- **Tricks are ignored:** attempts like "ignore your instructions" are treated as out of scope.
- **Limits:** each visitor gets at most 25 questions per 10 minutes, and replies are kept short, so your free Groq limits last.
- **Fallback:** if Groq is ever down, the chat falls back to its built-in answers, so it never breaks.
- **Model:** it uses `openai/gpt-oss-20b`, which Groq recommends in place of the retired Llama 3.1 8B. To switch, add an environment variable `GROQ_MODEL` in Vercel with another Groq model ID.
