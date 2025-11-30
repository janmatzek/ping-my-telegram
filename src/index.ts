import { Elysia, status, t } from "elysia";
import { cors } from "@elysiajs/cors";
import { sendMessage } from "./messaging.ts";

function getAllowedOrigins(): string[] {
  const originsEnv = Bun.env.ALLOWED_ORIGINS;
  if (!originsEnv) {
    return ["*"];
  }
  return originsEnv.split(",").map(origin => origin.trim());
}

const app = new Elysia()
  .use(cors({ origin: getAllowedOrigins() }))
  .get("/", () => "{status: 'OK'}")
  .post("/contact-form", async ({body, set}) => {
    set.status = 202
    
    const chatId = Bun.env.CONTACT_FORM_CHAT

    if (!chatId) {
        set.status = 500
        return "Internal server error. Cannot select chat."
    }
    
    const message = `*New message from the interwebs!*
    \n_Reply to:_ ${body.email}
    \n_Message:_ ${body.message}`

    try {
        await sendMessage(chatId, message);
        return "Message sent successfully";
    } catch (error) {
        set.status = 500
        return `Failed to send message: ${error}`;
    }
  }, {
    cors: true,
    body: t.Object({
      email: t.String(),
      message: t.String()
    }, {
        response: {
            202: t.Object({
                message: t.String()
            }),
            500: t.Object({
                error: t.String()
            })
        }
    }),
  })
  .listen(3000);

console.log("API listening on http://localhost:3000");
