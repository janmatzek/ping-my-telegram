# ping-my-telegram

Small server to forward incoming messages to Telegram.

## Quick start

Set the environment variables and run

```bash
docker compose up
```

## Runing locally

To install dependencies:

```bash
bun install
```

To run:

```bash
bun run src/index.ts
```

## Environtment variables

The script uses following environment variables:

| Name              | Description                                                                                |
| ----------------- | ------------------------------------------------------------------------------------------ |
| ALLOWED_ORIGINS   | Allowed origin URL for CORS. If you want ot use multiple values, separate them by a comma. |
| TELEGRAM_TOKEN    | Telegram API token.                                                                        |
| CONTACT_FORM_CHAT | Chat ID.                                                                                   |
| EXPOSED_PORT      | Port that will be exposed to the containerized app.                                        |
