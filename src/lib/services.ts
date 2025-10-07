// src/lib/services.ts
import * as dal from './dal'
import { isValidModel } from './dal'

export async function listRecords(
  model: string,
  params: {
    page?: number
    pageSize?: number
    search?: string
    sortBy?: string
    sortOrder?: 'asc' | 'desc'
  },
) {
  if (!isValidModel(model)) {
    throw new Error(`Invalid model: ${model}`)
  }

  const { page = 1, pageSize = 10, search = '', sortBy = 'createdAt', sortOrder = 'desc' } = params

  const where = search
    ? {
        OR: [{ name: { contains: search, mode: 'insensitive' } }, { email: { contains: search, mode: 'insensitive' } }],
      }
    : {}

  const total = await dal.count(model, where)
  const data = await dal.findMany(model, {
    where,
    orderBy: { [sortBy]: sortOrder },
    skip: (page - 1) * pageSize,
    take: pageSize,
  })

  return { data, pagination: { page, pageSize, total, totalPages: Math.ceil(total / pageSize) } }
}

export async function getRecord(model: string, id: string) {
  if (!isValidModel(model)) throw new Error(`Invalid model: ${model}`)
  return await dal.findUnique(model, id)
}

export async function createRecord(model: string, data: any) {
  if (!isValidModel(model)) throw new Error(`Invalid model: ${model}`)
  return await dal.create(model, data)
}

export async function updateRecord(model: string, id: string, data: any) {
  if (!isValidModel(model)) throw new Error(`Invalid model: ${model}`)
  return await dal.update(model, id, data)
}

export async function deleteRecord(model: string, id: string) {
  if (!isValidModel(model)) throw new Error(`Invalid model: ${model}`)
  return await dal.remove(model, id)
}

export async function bulkDeleteRecords(model: string, ids: string[]) {
  if (!isValidModel(model)) throw new Error(`Invalid model: ${model}`)
  return await dal.bulkDelete(model, ids)
}
