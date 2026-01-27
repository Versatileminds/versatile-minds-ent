import { NextResponse } from 'next/server'
import { getProfile, upsertProfile } from '../../../../../../lib/server/db'

export async function GET(req: Request, { params }: { params: { username: string } }) {
  const { username } = params
  const profile = await getProfile(username)
  return NextResponse.json(profile)
}

export async function POST(req: Request, { params }: { params: { username: string } }) {
  const { username } = params
  const body = await req.json()
  const profile = await upsertProfile(username, body)
  return NextResponse.json(profile)
}
