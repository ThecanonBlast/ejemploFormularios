// src/app/crud/[model]/page.tsx
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { getTableConfig } from '@/lib/config-loader'
import { CrudPageClient } from './crud-page-client'

export default async function CrudPage({ params }: { params: Promise<{ model: string }> }) {
  const { model } = await params
  const config = getTableConfig(model)

  if (!config) {
    return (
      <div className='container mx-auto py-10'>
        <Card>
          <CardHeader>
            <CardTitle>Model Not Found</CardTitle>
            <CardDescription>The model "{model}" does not have a configuration file.</CardDescription>
          </CardHeader>
        </Card>
      </div>
    )
  }

  return (
    <CrudPageClient
      config={config}
      model={model}
    />
  )
}
