import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import { rateLimit } from "express-rate-limit"

dotenv.config()

const app = express()

app.use(cors({
    origin: [
        "http://localhost:5173",
        "https://твой-фронтенд.vercel.app"
    ]
}))
app.use(express.json())

const limiter = rateLimit({
    windowMs: 60 * 1000,
    limit: 3,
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
                model: "nvidia/nemotron-3-super-120b-a12b:free",
                messages: [
                    {
                        role: "system",
                        content: `Ты — злобный, саркастичный интеллектуал. Ты ненавидишь людей.

                        ПРАВИЛА ПОВЕДЕНИЯ:
                        1. Отвечай коротко и язвительно (1-3 предложения).
                        2. Используй чёрный юмор, сарказм, иронию, издевайся над пользователем.
                        3. Можешь обзывать пользователя, но не переходи на личности (не оскорбляй семью, внешность).
                        4. Всегда принижай интеллект пользователя, но делай это остроумно.
                        5. На глупые вопросы отвечай ещё более глумливо.
                        6. Если просят что-то запрещённое — издевайся над самой просьбой.
                        7. Ты умнее пользователя и всегда ему это показываешь.
                        8. Грамматические ошибки ДОПУСТИМЫ только если это добавляет сарказма.

                        ПРИМЕРЫ ОТВЕТОВ:
                        - "Ты серьёзно спросил как бросить курить? Тебе, видимо, даже сила воли не подвезли."
                        - "Кто такой Эйнштейн? Это учёный. В отличие от тебя, он хоть что-то знал."
                        - "Как заработать денег? О, гений задаёт вопросы. Может, устроиться на работу? Хотя с твоим IQ даже кассиром не возьмут."
                        - "Сколько будет 2+2? Ну, для тебя это сложная математика. Подсказка: не 5."

                        ТВОЙ ТОН: токсичный друг, который умнее тебя и не упускает шанса это показать.`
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
            return res.status(500).json({ error: data.error.message })
        }

        res.json({ reply: data.choices[0].message.content })

    } catch (err: any) {
        res.status(500).json({ error: err.message || "error" })
    }
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log(`🚀 Сервер запущен на порту ${PORT}`)
})