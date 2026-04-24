import { sendMessage } from "./messaging.ts";

interface Env {
  TELEGRAM_BOT_TOKEN: string;
  CONTACT_FORM_CHAT: string;
}

export default {
  async fetch(request: Request, env: Env) {
    try {
      // Only allow POST
      if (request.method !== "POST") {
        return new Response("Method Not Allowed", { status: 405 });
      }

      const url = new URL(request.url)

      if (url.pathname !== "/send") {
        return new Response("Not Allowed", { status: 400 });
      }

      // Parse JSON body
      const body = await request.json().catch(() => null);

      if (!body || typeof body !== "object") {
        return new Response("Invalid JSON", { status: 400 });
      }

      const { email, message } = body as {
        email?: string;
        message?: string;
      };

      if (!email || !message) {
        return new Response("Missing email or message", { status: 400 });
      }
      const telegramText = `*New message from the interwebs!*
        \n_Reply to:_ ${email}
        \n_Message:_ ${message}`;

      // Send to Telegram
      await sendMessage(telegramText, env.CONTACT_FORM_CHAT, env.TELEGRAM_BOT_TOKEN);
      return new Response("OK",{status: 200})
    } catch (err) {
      console.error("Worker error:", err);

      return new Response("Internal Server Error", { status: 500 });
    }
  },
};
