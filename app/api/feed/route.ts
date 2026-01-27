import { NextResponse } from 'next/server'
import { listPosts, createPost } from '../../../../lib/server/db'

export async function GET() {
  const posts = await listPosts()
  return NextResponse.json(posts)
}

export async function POST(req: Request) {
  const body = await req.json()
  const p = await createPost(body)
  return NextResponse.json(p)
}
