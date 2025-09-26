
// const BOT_TOKEN = "8281754931:AAETSxewKqZo3HzY6HjpmSXPS0wxDAyJAqI";
// const CHAT_ID = "6721206231";

const express = require("express");
const bodyParser = require("body-parser");
const { Telegraf } = require("telegraf");
const cors = require("cors");

const BOT_TOKEN = "8281754931:AAETSxewKqZo3HzY6HjpmSXPS0wxDAyJAqI";  // 🔹 вставь сюда токен бота
const CHAT_ID = "6721206231";          // 🔹 вставь ID куда бот пишет
const PORT = process.env.PORT || 3000;

const bot = new Telegraf(BOT_TOKEN);
const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public")); // отдаём фронт


// 🔹 endpoint для приёма данных
app.post("/register", async (req, res) => {
  const { name, email, phone, course } = req.body;

  if (!name || !email || !phone || !course) {
    return res.status(400).json({ success: false, error: "Все поля обязательны!" });
  }

  try {
    await bot.telegram.sendMessage(
      CHAT_ID,
      `📌 Новая регистрация на курс:\n\n👤 Имя: ${name}\n📧 Email: ${email}\n📱 Телефон: ${phone}\n💻 Направление: ${course}`
    );

    res.json({ success: true, message: "Регистрация успешна!" });
  } catch (err) {
    console.error("Ошибка Telegram:", err);
    res.status(500).json({ success: false, error: "Не удалось отправить сообщение" });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Сервер запущен: http://localhost:${PORT}`);
});
