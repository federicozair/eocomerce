import { Request, Response } from 'express'

export async function login(req: Request, res: Response) {
  
  res.json({ user: { id: '1', name: 'Demo', email: 'demo@email'},
    token: 'fake-token' })
}

export async function me(req: Request, res: Response) {
  res.json({ user: { id: '1', name: 'Demo', email: 'demo@email'} })
}
