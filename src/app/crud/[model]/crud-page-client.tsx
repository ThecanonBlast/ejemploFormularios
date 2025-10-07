// src/app/crud/[model]/crud-page-client.tsx
'use client'

import { DynamicForm } from '@/components/generic-table/dynamic-form'
import { GenericTable } from '@/components/generic-table/generic-table'
import { useCreateItem, useDeleteItem, useFetchItems, useUpdateItem } from '@/lib/api-client'
import { TableConfig } from '@/types/table-config'
import { useEffect, useRef, useState } from 'react'
import { toast } from 'sonner'

interface CrudPageClientProps {
  config: TableConfig
  model: string
}

export function CrudPageClient({ config, model }: CrudPageClientProps) {
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState('createdAt')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc')
  const [formOpen, setFormOpen] = useState(false)
  const [editingRow, setEditingRow] = useState<any | null>(null)

  const abortControllerRef = useRef<AbortController | null>(null)

  useEffect(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort()
    }
    abortControllerRef.current = new AbortController()
  }, [page, search, sortBy, sortOrder, model])

  const { data, isLoading, error } = useFetchItems(
    model,
    { page, pageSize: config.pageSize, search, sortBy, sortOrder },
    abortControllerRef.current?.signal,
  )

  const createMutation = useCreateItem(model)
  const updateMutation = useUpdateItem(model, editingRow?.id || '')
  const deleteMutation = useDeleteItem(model)

  const handleRowAction = (action: string, row: any) => {
    if (action === 'edit') {
      setEditingRow(row)
      setFormOpen(true)
    } else if (action === 'delete') {
      if (confirm('¿Estás seguro?')) {
        deleteMutation.mutate(row.id, {
          onSuccess: () => toast.success('Eliminado correctamente'),
          onError: () => toast.error('Error al eliminar'),
        })
      }
    }
  }

  const handleFormSubmit = (formData: any) => {
    if (editingRow) {
      updateMutation.mutate(formData, {
        onSuccess: () => {
          toast.success('Actualizado correctamente')
          setFormOpen(false)
          setEditingRow(null)
        },
        onError: () => toast.error('Error al actualizar'),
      })
    } else {
      createMutation.mutate(formData, {
        onSuccess: () => {
          toast.success('Creado correctamente')
          setFormOpen(false)
        },
        onError: () => toast.error('Error al crear'),
      })
    }
  }

  if (error) return <div>Error al cargar los datos</div>

  return (
    <>
      <GenericTable
        config={config}
        data={data?.data || []}
        isLoading={isLoading}
        onRowAction={handleRowAction}
        onAdd={() => {
          setEditingRow(null)
          setFormOpen(true)
        }}
        onSearchChange={setSearch}
        onPageChange={setPage}
        onSortChange={(column: string, direction: 'asc' | 'desc') => {
          setSortBy(column)
          setSortOrder(direction)
        }}
      />
      <DynamicForm
        open={formOpen}
        onOpenChange={setFormOpen}
        columns={config.columns}
        initialData={editingRow}
        onSubmit={handleFormSubmit}
        title={editingRow ? `Editar ${config.model}` : `Crear ${config.model}`}
      />
    </>
  )
}
