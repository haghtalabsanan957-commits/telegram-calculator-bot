export default {
  async fetch(request, env) {
    if (request.method !== "POST") return new Response("Telegram calculator is running.");
    const secret = request.headers.get("X-Telegram-Bot-Api-Secret-Token");
    if (env.WEBHOOK_SECRET && secret !== env.WEBHOOK_SECRET) {
      return new Response("Forbidden", { status: 403 });
    }

    let update;
    try { update = await request.json(); }
    catch { return new Response("Bad Request", { status: 400 }); }

    const message = update.message;
    if (!message?.chat?.id) return new Response("ok");
    const chatId = message.chat.id;
    const text = (message.text || "").trim();

    let reply;
    if (text === "/start" || text === "/help") {
      reply = "سلام! مبلغ را به عدد بفرست تا در سه ضریب محاسبه کنم.\nمثال: 100000";
    } else {
      const normalized = text.replace(/[۰-۹]/g, d => "۰۱۲۳۴۵۶۷۸۹".indexOf(d))
                             .replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d))
                             .replace(/[,،٬\s]/g, "");
      const amount = Number(normalized);
      if (!normalized || !Number.isFinite(amount) || amount < 0) {
        reply = "لطفاً فقط یک مبلغ معتبر و مثبت بفرست.";
      } else {
        const coefficients = [0.102564, 0.256410, 0.641026];
        reply = coefficients.map((c, i) =>
          `راند ${i + 1}: <code>${Math.trunc(amount * c)}</code>`
        ).join("\n");
      }
    }

    const response = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text: reply, parse_mode: "HTML" })
    });
    if (!response.ok) return new Response("Telegram API error", { status: 502 });
    return new Response("ok");
  }
};