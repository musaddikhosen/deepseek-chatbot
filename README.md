# DeepSeek Chatbot

Streaming chatbot powered by DeepSeek, deployed via GitHub and Vercel. The API key stays on the server in environment variables and is never sent to the browser.

## Local development

1. Install the Vercel CLI: `npm install --global vercel`.
2. Run `vercel login` and `vercel link`.
3. Add your key with `vercel env add DEEPSEEK_API_KEY` (or use a local `.env.local`, which is gitignored).
4. Start the app with `npm run dev` and open <http://localhost:3000>.

## Deploy with Vercel

1. Import this repository at <https://vercel.com/new>.
2. Add `DEEPSEEK_API_KEY` under Project Settings → Environment Variables.
3. Deploy the project. Subsequent pushes to `main` deploy automatically through Vercel's GitHub integration, if enabled.

## Deploy with GitHub Actions (optional)

To use the included workflow instead of Vercel's GitHub integration:

1. Create a Vercel token.
2. Add these repository Actions secrets: `VERCEL_TOKEN`, `VERCEL_ORG_ID`, and `VERCEL_PROJECT_ID` (the IDs are in `.vercel/project.json` after linking the project).
3. Add `DEEPSEEK_API_KEY` as a Vercel environment variable, then push to `main` or run the workflow manually.

## Security

- Never commit `.env`, `.env.local`, or API keys. `.env.example` is intentionally blank.
- Keep `DEEPSEEK_API_KEY` configured only in Vercel or your local environment; do not put it in frontend files.
- If an API key has been exposed, revoke it and create a replacement before deploying.
