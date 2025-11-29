
export async function sendMessage(chatId: string, message: string) {
    const token = Bun.env.TELEGRAM_TOKEN;
    if (!token) {
        throw new Error("Missing token.");
    }
    const url = `https://api.telegram.org/bot${token}/sendMessage?chat_id=${chatId}&text=${message}&parse_mode=markdown`
    const response = await fetch(url, { method: "POST"});
    
    if (!response.ok) {
        throw new Error(response.statusText);
    }
}