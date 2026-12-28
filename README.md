# Telegram Calculator Bot

Cloudflare Worker webhook for a Telegram calculator bot.

## Deploy
1. Create a Worker named `telegram-calculator-bot` in Cloudflare Workers.
2. Paste the contents of `src/index.js` into the Worker editor and deploy.
3. Add Worker secrets `BOT_TOKEN` (your Telegram bot token) and optionally `WEBHOOK_SECRET`.
4. Set the Telegram webhook to:
   `https://api.telegram.org/bot<YOUR_BOT_TOKEN>/setWebhook?url=https://<YOUR_WORKER_SUBDOMAIN>.workers.dev&secret_token=<YOUR_WEBHOOK_SECRET>`

The bot accepts a numeric amount and returns the truncated results for 0.102564, 0.256410, and 0.641026.
