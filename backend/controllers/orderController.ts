import { Request, Response } from 'express'

export async function createOrder(req: Request, res: Response) {
  // Placeholder
  res.status(201).json({ message: 'Orden creada (demo)' })
}
