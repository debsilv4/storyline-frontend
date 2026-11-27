
import { useCallback } from 'react'

import { taskService } from '../services/taskService'
import { useAsync } from './useAsync'

function useTasks(filtros = {}) {
  const {
    busca = '',
    status = 'todas',
    prioridade = 'todas',
    ordenarPor = 'recente',
    limite,
  } = filtros

  const termo = busca.trim()
  const buscaEfetiva = termo.length >= 3 ? termo : ''

  const buscar = useCallback(
    () =>
      taskService.listar({
        busca: buscaEfetiva,
        status,
        prioridade,
        ordenarPor,
        limite,
      }),
    [buscaEfetiva, status, prioridade, ordenarPor, limite],
  )

  const {
    data,
    loading: carregando,
    error: erro,
    execute: recarregar,
  } = useAsync(buscar)

  return {
    dado: data?.itens ?? null,
    total: data?.total ?? 0,
    carregando,
    erro,
    recarregar,
  }
}

export { useTasks }
