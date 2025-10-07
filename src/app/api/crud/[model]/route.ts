// src/app/api/crud/[model]/route.ts

import * as services from '@/lib/services'
import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'

export async function GET(request: NextRequest, context: { params: Promise<{ model: string }> }) {
  const params = await context.params
  const model = params.model.toLowerCase()

  const { searchParams } = new URL(request.url)
  const page = Number.parseInt(searchParams.get('page') || '1')
  const pageSize = Number.parseInt(searchParams.get('pageSize') || '10')
  const search = searchParams.get('search') || ''
  const sortBy = searchParams.get('sortBy') || 'createdAt'
  const sortOrder = (searchParams.get('sortOrder') as 'asc' | 'desc') || 'desc'

  try {
    const result = await services.listRecords(model, { page, pageSize, search, sortBy, sortOrder })
    return NextResponse.json(result)
  } catch (error) {
    console.error('API GET error:', error)
    return NextResponse.json({ error: 'Failed to fetch data' }, { status: 500 })
  }
}

export async function POST(request: NextRequest, context: { params: Promise<{ model: string }> }) {
  const params = await context.params
  const model = params.model.toLowerCase()

  try {
    const data = await request.json()
    const created = await services.createRecord(model, data)
    return NextResponse.json({ data: created }, { status: 201 })
  } catch (error) {
    console.error('API POST error:', error)
    return NextResponse.json({ error: 'Failed to create record' }, { status: 500 })
  }
}
