# ping-my-telegram

Worker to forward incoming messages to Telegram.

## Usage

Install wrangler. Set up secrets.

```
wrangler secret put TELEGRAM_BOT_TOKEN
wrangler secret put CONTACT_FORM_CHAT
```

Deploy.

```
wrangler deploy
```