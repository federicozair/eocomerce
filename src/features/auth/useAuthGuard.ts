import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppSelector } from '@app/store'

export default function useAuthGuard() {
  const token = useAppSelector(s => s.auth.token)
  const navigate = useNavigate()
  useEffect(() => {
    if (!token) navigate('/404')
  }, [token, navigate])
}
