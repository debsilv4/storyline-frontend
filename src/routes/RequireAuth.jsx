import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function RequireAuth() {
  const { usuario, carregando } = useAuth()

  if (carregando) {
    return <div style={{ display: 'grid', placeItems: 'center', height: '100vh' }}>Carregando...</div>
  }

  if (!usuario) {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}

export { RequireAuth }