
import { useState, useCallback, useEffect } from 'react'

export function useAsync(asyncFunction) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const execute = useCallback(
    async (...args) => {
      setLoading(true)
      setError(null)

      try {
        const response = await asyncFunction(...args)
        setData(response)
        return response
      } catch (err) {
        setError(err)
        throw err
      } finally {
        setLoading(false)
      }
    },
    [asyncFunction],
  )

  useEffect(() => {
    let cancelado = false

    async function carregar() {
      await Promise.resolve()

      if (cancelado) return

      try {
        await execute()
      } catch {
        // O erro fica disponível no estado error.
      }
    }

    carregar()

    return () => {
      cancelado = true
    }
  }, [execute])

  return {
    data,
    loading,
    error,
    execute,
  }
}
