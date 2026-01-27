import { NextResponse } from 'next/server'
import { getFollows, toggleFollow } from '../../../lib/server/db'

export async function GET(req: Request) {
  const url = new URL(req.url)
  const user = url.searchParams.get('user')
  if (!user) {
    const all = await getFollows()
    return NextResponse.json(all)
  }
  const list = await getFollows(user)
  return NextResponse.json({ following: list })
}

export async function POST(req: Request) {
  const body = await req.json()
  const { actor, target, action } = body
  if (!actor || !target) return NextResponse.json({ error: 'actor and target required' }, { status: 400 })
  const res = await toggleFollow(actor, target, action)
  return NextResponse.json(res)
}
