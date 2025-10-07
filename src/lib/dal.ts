// src/lib/dal.ts
import { prisma } from './prisma'

// Define explícitamente los modelos que tienes en Prisma
export type ModelName = 'user' | 'post' | 'category' | 'product'

// Validación opcional para uso interno
const validModels: ModelName[] = ['user', 'post', 'category', 'product']

function isValidModel(model: string): model is ModelName {
  return validModels.includes(model as ModelName)
}

// Funciones DAL genéricas
export async function findMany(
  model: ModelName,
  params: {
    skip?: number
    take?: number
    where?: any
    orderBy?: any
  },
) {
  return await (prisma[model] as any).findMany(params)
}

export async function count(model: ModelName, where?: any) {
  return await (prisma[model] as any).count({ where })
}

export async function findUnique(model: ModelName, id: string) {
  return await (prisma[model] as any).findUnique({ where: { id } })
}

export async function create(model: ModelName, data: any) {
  return await (prisma[model] as any).create({ data })
}

export async function update(model: ModelName, id: string, data: any) {
  return await (prisma[model] as any).update({ where: { id }, data })
}

export async function remove(model: ModelName, id: string) {
  return await (prisma[model] as any).delete({ where: { id } })
}

export async function bulkDelete(model: ModelName, ids: string[]) {
  return await (prisma[model] as any).deleteMany({ where: { id: { in: ids } } })
}

export { isValidModel }
