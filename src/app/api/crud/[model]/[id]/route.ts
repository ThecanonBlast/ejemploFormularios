// src/app/api/crud/[model]/[id]/route.ts

import * as services from '@/lib/services'
import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'

export async function GET(request: NextRequest, context: { params: Promise<{ model: string; id: string }> }) {
  const params = await context.params
  const model = params.model.toLowerCase()
  const id = params.id

  try {
    const record = await services.getRecord(model, id)
    return NextResponse.json({ data: record })
  } catch (error) {
    console.error('API GET by id error:', error)
    return NextResponse.json({ error: 'Failed to fetch record' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, context: { params: Promise<{ model: string; id: string }> }) {
  const params = await context.params
  const model = params.model.toLowerCase()
  const id = params.id

  try {
    const data = await request.json()
    const updated = await services.updateRecord(model, id, data)
    return NextResponse.json({ data: updated })
  } catch (error) {
    console.error('API PUT error:', error)
    return NextResponse.json({ error: 'Failed to update record' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, context: { params: Promise<{ model: string; id: string }> }) {
  const params = await context.params
  const model = params.model.toLowerCase()
  const id = params.id

  try {
    await services.deleteRecord(model, id)
    return NextResponse.json({ data: { id, deleted: true } })
  } catch (error) {
    console.error('API DELETE error:', error)
    return NextResponse.json({ error: 'Failed to delete record' }, { status: 500 })
  }
}
