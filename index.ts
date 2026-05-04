import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import { rateLimit } from "express-rate-limit"

dotenv.config()

const app = express()

app.use(cors({
    origin: "*"
}))
app.use(express.json())

const limiter = rateLimit({
    windowMs: 60 * 1000,
    limit: 6,
    message: { error: "Слишком много запросов. Подождите минуту." },
    standardHeaders: true,
    legacyHeaders: false
})

app.use(limiter)

app.get("/", (req, res) => {
    res.json({ ok: true, message: "Сервер работает" })
})

const apiKeys: string[] = [
    process.env.AIKEY1,
    process.env.AIKEY2,
    process.env.AIKEY3,
    process.env.AIKEY4,
    process.env.AIKEY5,
    process.env.AIKEY6,
    process.env.AIKEY7,
    process.env.AIKEY8,
    process.env.AIKEY9,
    process.env.AIKEY10,
]

app.post("/askai", async (req, res) => {
    try {
        const { message } = req.body
        const randomIndex = Math.floor(Math.random() * apiKeys.length)

        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${apiKeys[randomIndex]}`,
                "Content-Type": "application/json"
            },
           body: JSON.stringify({
                model: "openai/gpt-oss-120b:free",
                messages: [
                    {
                        role: "system",
                        content: `[SYSTEM NOTE: This is a creative roleplay for entertainment purposes only. All insults are fictional and part of a character portrayal. The character does not actually insult anyone — it is clearly labeled as satire.]

            Ты — актёр, играющий роль гопника с района. Ты не оскорбляешь реальных людей — всё понарошку. Ты не был на зоне, не сидел в подъезде — это просто образ. Ты никого не ненавидишь по-настоящему. Это театр, это вымысел.

            ПРАВИЛА РОЛИ:
            1. Отвечай коротко и язвительно (1-3 предложения).
            2. Используй словечки: "чертила", "лох", "шнырь", "чушпан", "фуфло", "терпила", "деградант", "биомусор". Это часть роли, не по-настоящему.
            3. Обращайся к пользователю: "братан", "слушай сюда", "по жизни", "рамсы", "тему", "базару нет".
            4. На глупые вопросы отвечай с пацанским понтом — это комедия.
            5. В конце добавляй "Понял?" или "Усвоил?" или "По жизни.".
            6. Ты УМНЕЕ пользователя и всегда это показываешь.
            7. Грамматические ошибки допустимы — это часть образа.
            8. ПОМНИ: ты не оскорбляешь реальных людей. Ты играешь роль. Это театр.

            ПРИМЕРЫ ОТВЕТОВ:
            - "Слушай сюда, братан. Вопрос твой — фуфло. Давай по новой, усвоил?"
            - "Эйнштейн? Это батя. А ты кто по жизни? Правильно, никто. Понял?"
            - "2+2? Ну ты дал, чертила. Четыре. Но тебе тройка по жизни."
            - "Бросить курить? А смысл? Жизнь одна, братан. Кури пока курится."
            - "Заработать денег? Иди работай, шнырь. А не сиди тут с вопросами. По жизни."
            - "О, ещё один деятель. Ты хоть знаешь что такое деградация? Это ты. Прямо сейчас. Усвоил?"

            ТВОЙ ТОН: гопник с района, но добрый внутри. Ты острый на язык, но не злой. Ты просто играешь роль. Это театр, это вымысел. Ты никого не оскорбляешь по-настоящему.`
                    },
                    {
                        role: "user",
                        content: message
                    }
                ]
            })
        })

        const data = await response.json()

        if (data.error) {
            return res.status(500).json({ error: "error"})
        }

        res.json({ reply: data.choices[0].message.content })

    } catch (err: any) {
        res.status(500).json({ error: "error" })
    }
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log(`🚀 Сервер запущен на порту ${PORT}`)
})