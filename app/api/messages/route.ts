import { NextResponse } from 'next/server'
import { listMessages, createMessage } from '../../../../lib/server/db'

export async function GET(req: Request) {
  const url = new URL(req.url)
  const user = url.searchParams.get('user')
  const msgs = await listMessages(user || undefined)
  return NextResponse.json(msgs)
}

export async function POST(req: Request) {
  const body = await req.json()
  const m = await createMessage(body)
  return NextResponse.json(m)
}
