import { Request, Response } from 'express'

export async function getCart(req: Request, res: Response) {
  res.json({ items: [] })
}
