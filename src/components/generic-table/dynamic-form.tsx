// src/components/generic-table/dynamic-form.tsx
'use client'

import type React from 'react'

import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import type { ColumnConfig } from '@/types/table-config'
import { useState } from 'react'

interface DynamicFormProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  columns: ColumnConfig[]
  initialData?: any
  onSubmit: (data: any) => void
  title: string
  description?: string
}

export function DynamicForm({ open, onOpenChange, columns, initialData, onSubmit, title, description }: DynamicFormProps) {
  const [formData, setFormData] = useState<Record<string, any>>(initialData || {})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const editableColumns = columns.filter(col => col.key !== 'id' && col.key !== 'createdAt' && col.key !== 'updatedAt')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      await onSubmit(formData)
      onOpenChange(false)
      setFormData({})
    } catch (error) {
      console.error('[v0] Form submission error:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (key: string, value: any) => {
    setFormData(prev => ({ ...prev, [key]: value }))
  }

  const renderField = (column: ColumnConfig) => {
    const value = formData[column.key] ?? ''

    switch (column.type) {
      case 'text':
      case 'email':
        return (
          <Input
            id={column.key}
            type={column.type}
            value={value}
            onChange={e => handleChange(column.key, e.target.value)}
            placeholder={`Enter ${column.title.toLowerCase()}`}
          />
        )

      case 'number':
      case 'currency':
        return (
          <Input
            id={column.key}
            type='number'
            step={column.type === 'currency' ? '0.01' : '1'}
            value={value}
            onChange={e => handleChange(column.key, Number(e.target.value))}
            placeholder={`Enter ${column.title.toLowerCase()}`}
          />
        )

      case 'boolean':
        return (
          <div className='flex items-center space-x-2'>
            <Checkbox
              id={column.key}
              checked={value}
              onCheckedChange={checked => handleChange(column.key, checked)}
            />
            <label
              htmlFor={column.key}
              className='text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70'>
              {column.title}
            </label>
          </div>
        )

      case 'select':
      case 'badge':
        return (
          <Select
            value={value}
            onValueChange={val => handleChange(column.key, val)}>
            <SelectTrigger id={column.key}>
              <SelectValue placeholder={`Select ${column.title.toLowerCase()}`} />
            </SelectTrigger>
            <SelectContent>
              {column.options?.map(option => (
                <SelectItem
                  key={option}
                  value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )

      case 'date':
        return (
          <Input
            id={column.key}
            type='date'
            value={value ? new Date(value).toISOString().split('T')[0] : ''}
            onChange={e => handleChange(column.key, e.target.value)}
          />
        )

      default:
        return (
          <Textarea
            id={column.key}
            value={value}
            onChange={e => handleChange(column.key, e.target.value)}
            placeholder={`Enter ${column.title.toLowerCase()}`}
            rows={3}
          />
        )
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}>
      <DialogContent className='max-w-2xl max-h-[80vh] overflow-y-auto'>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>

        <form
          onSubmit={handleSubmit}
          className='space-y-4'>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            {editableColumns.map(column => (
              <div
                key={column.key}
                className={column.type === 'boolean' ? 'col-span-full' : ''}>
                {column.type !== 'boolean' && (
                  <Label
                    htmlFor={column.key}
                    className='mb-2 block'>
                    {column.title}
                  </Label>
                )}
                {renderField(column)}
              </div>
            ))}
          </div>

          <div className='flex justify-end gap-2 pt-4'>
            <Button
              type='button'
              variant='outline'
              onClick={() => onOpenChange(false)}
              disabled={isSubmitting}>
              Cancel
            </Button>
            <Button
              type='submit'
              disabled={isSubmitting}>
              {isSubmitting ? 'Saving...' : initialData ? 'Update' : 'Create'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
