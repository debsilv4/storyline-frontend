import { createContext, useContext, useEffect, useState } from 'react'
import { usuarioService } from '../services/usuarioService'
import { lerUsuarioIdPersistido, persistirUsuarioId } from './authStorage'
 
const AuthContext = createContext(null)
 
function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null)
  const [carregando, setCarregando] = useState(true)
 
  useEffect(() => {
    let cancelado = false
 
    async function hidratar() {
      try {
        const usuarioIdSalvo = lerUsuarioIdPersistido()
 
        if (!usuarioIdSalvo) {
          return
        }
 
        const encontrado = await usuarioService.buscarPorId(usuarioIdSalvo)
 
        if (cancelado) {
          return
        }
 
        if (encontrado) {
          setUsuario(encontrado)
        } else {
          persistirUsuarioId(null)
        }
      } catch (error) {
        console.error('Erro ao hidratar autenticação:', error)
        persistirUsuarioId(null)
      } finally {
        if (!cancelado) {
          setCarregando(false)
        }
      }
    }
 
    hidratar()
 
    return () => {
      cancelado = true
    }
  }, [])
 
  async function login(email, senha) {
    const encontrado = await usuarioService.verificarCredenciais(email, senha)
    if (!encontrado) {
      return null
    }
 
    setUsuario(encontrado)
    persistirUsuarioId(encontrado.id)
    return encontrado
  }
 
  function logout() {
    setUsuario(null)
    persistirUsuarioId(null)
  }
 
  async function cadastrar(dados) {
    const novoUsuario = await usuarioService.criar(dados)
    setUsuario(novoUsuario)
    persistirUsuarioId(novoUsuario.id)
    return novoUsuario
  }
 
  const value = {
    usuario,
    autenticado: !!usuario,
    carregando,
    login,
    logout,
    cadastrar
  }
 
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
 
function useAuth() {
  const contexto = useContext(AuthContext)
  if (!contexto) {
    throw new Error('useAuth precisa ser usado dentro de um AuthProvider.')
  }
  return contexto
}
 
// eslint-disable-next-line react-refresh/only-export-components
export { AuthProvider, useAuth }
 