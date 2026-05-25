import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import cookieParser from 'cookie-parser'
import rateLimit from 'express-rate-limit'
import connectDB from './src/config/db.js'
import { corsOptions } from './src/config/corsOptions.js'
import router from './src/routes/index.js'
import { errorHandler } from './src/middleware/errorHandler.js'
import { notFound } from './src/middleware/notFound.js'

const app = express()
const PORT = process.env.PORT || 5000

app.use(helmet())
app.use(cors(corsOptions))
app.use(rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: { success: false, message: 'Too many requests.' },
}))
app.use(express.json({ limit: '10kb' }))
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser(process.env.COOKIE_SECRET))
app.use(morgan(process.env.NODE_ENV === 'development' ? 'dev' : 'combined'))

app.use('/api', router)

app.use(notFound)
app.use(errorHandler)

const start = async () => {
    await connectDB()
    app.listen(PORT, () => {
        console.log(`🚀 Server running → http://localhost:${PORT}`)
        console.log(`📡 Environment: ${process.env.NODE_ENV}`)
    })
}

start()