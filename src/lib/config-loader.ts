// src
import productsConfig from '@/config/models/products.json'
import usersConfig from '@/config/models/users.json'
import { TableConfig } from '@/types/table-config'

const configs: Record<string, TableConfig> = {
  User: usersConfig as TableConfig,
  Product: productsConfig as TableConfig,
}

export function getTableConfig(modelName: string): TableConfig | null {
  return configs[modelName] || null
}

export function getAllConfigs(): Record<string, TableConfig> {
  return configs
}

export function getAvailableModels(): string[] {
  return Object.keys(configs)
}
