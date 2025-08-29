import express from 'express'
import cors from 'cors'
import { env } from './config/env'
import { connectDB } from './database/connection'
import products from './routes/products'
import users from './routes/users'
import orders from './routes/orders'
import cart from './routes/cart'
import reviews from './routes/reviews'

async function bootstrap() {
  await connectDB()

  const app = express()
  app.use(cors())
  app.use(express.json())

  app.get('/api/health', (_req, res) => res.json({ ok: true }))
  app.use('/api/products', products)
  app.use('/api/users', users)
  app.use('/api/orders', orders)
  app.use('/api/cart', cart)
  app.use('/api/reviews', reviews)

  app.listen(env.PORT, () => {
    console.log(`API escuchando en http://localhost:${env.PORT}`)
  })
}

bootstrap().catch(err => {
  console.error('Error al iniciar el servidor:', err)
  process.exit(1)
})
