# DeepSeek Chatbot

Streaming chatbot powered by DeepSeek and hosted on Cloudflare Pages. The API key is read only by the Pages Function and is never sent to the browser.

## Local development

1. Install Node.js and the Wrangler CLI: `npm install --global wrangler`.
2. Copy `.dev.vars.example` to `.dev.vars` and set `DEEPSEEK_API_KEY` in `.dev.vars`.
3. Start the app with `npm run dev` and open <http://localhost:8788>.

`.dev.vars` is ignored by Git. Never commit API keys.

## Deploy with Cloudflare Pages

1. In the Cloudflare dashboard, create a Pages project and connect this GitHub repository.
2. Use the `main` branch for production. Set the build command to none and the build output directory to `public`.
3. In the Pages project settings, add `DEEPSEEK_API_KEY` as an encrypted environment variable for Production (and Preview if needed).
4. Deploy. Pages serves the static files from `public/` and discovers the `/api/chat` endpoint from `functions/api/chat.js`; pushes to `main` trigger production deployments.

You can also deploy from the CLI after installing Wrangler and creating the Pages project:

```sh
npm run deploy
```

## Security

- Never commit `.dev.vars`, `.env`, or API keys. `.dev.vars.example` is intentionally blank.
- Keep `DEEPSEEK_API_KEY` only in Cloudflare Pages secrets or your local `.dev.vars` file; do not put it in frontend files.
- If an API key has been exposed, revoke it and create a replacement before deploying.
