import { promises as fs } from 'fs'
import path from 'path'

type Profile = { username: string; [key: string]: any }
type Post = { id: string; ts: number; author?: string; content?: string }
type Message = { id: string; ts: number; from: string; to: string; content: string }
type Follows = Record<string, string[]>

// Allow writable storage on serverless (e.g., Vercel) by defaulting to /tmp
const DATA_DIR = process.env.DATA_DIR || (process.env.VERCEL ? '/tmp/vme-data' : path.join(process.cwd(), 'data'))

async function ensureFile(name: string, initial: string) {
  const p = path.join(DATA_DIR, name)
  try { await fs.access(p) } catch (e) { await fs.mkdir(DATA_DIR, { recursive: true }); await fs.writeFile(p, initial) }
  return p
}

// File-based fallback implementation (used when DATABASE_URL not set)
async function readJsonFile<T = any>(name: string, fallback: T) {
  const p = await ensureFile(name, JSON.stringify(fallback, null, 2))
  const raw = await fs.readFile(p, 'utf8')
  try { return JSON.parse(raw) as T } catch { return fallback }
}

async function writeJsonFile(name: string, data: any) {
  const p = path.join(DATA_DIR, name)
  await fs.mkdir(DATA_DIR, { recursive: true })
  await fs.writeFile(p, JSON.stringify(data, null, 2))
}

// If DATABASE_URL is present, use Prisma; otherwise fall back to file-based store
const USE_PRISMA = Boolean(process.env.DATABASE_URL)
let prismaClient: any = null
if (USE_PRISMA) {
  try {
    // lazy import to avoid resolving @prisma/client in environments without it
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { prisma } = require('./prisma')
    prismaClient = prisma
  } catch (e) {
    console.warn('Prisma client not available, falling back to file store')
  }
}

// Profiles
export async function getProfile(username: string) {
  if (prismaClient) {
    const p = await prismaClient.profile.findUnique({ where: { username } })
    return p || { username }
  }
  const profiles = await readJsonFile<Record<string, Profile>>('profiles.json', {})
  return profiles[username] || { username }
}

export async function upsertProfile(username: string, data: any) {
  if (prismaClient) {
    const p = await prismaClient.profile.upsert({ where: { username }, update: data, create: { username, ...data } })
    return p
  }
  const profiles = await readJsonFile<Record<string, Profile>>('profiles.json', {})
  profiles[username] = { ...(profiles[username] || { username }), ...data }
  await writeJsonFile('profiles.json', profiles)
  return profiles[username]
}

// Feed posts
export async function listPosts() {
  if (prismaClient) {
    return prismaClient.post.findMany({ orderBy: { ts: 'desc' } })
  }
  const posts = await readJsonFile<Post[]>('posts.json', [])
  posts.sort((a:any,b:any)=>b.ts - a.ts)
  return posts
}

export async function createPost(body: any) {
  if (prismaClient) {
    return prismaClient.post.create({ data: { author: body.author, content: body.content, ts: new Date() } })
  }
  const posts = await readJsonFile<Post[]>('posts.json', [])
  const p = { id: String(Date.now()), ts: Date.now(), ...body }
  posts.unshift(p)
  await writeJsonFile('posts.json', posts)
  return p
}

// Follows
export async function getFollows(user?: string) {
  if (prismaClient) {
    if (!user) return prismaClient.follow.findMany()
    const list = await prismaClient.follow.findMany({ where: { actor: user } })
    return list.map((f:any)=>f.target)
  }
  const follows = await readJsonFile<Follows>('follows.json', {})
  if (!user) return follows
  return follows[user] || []
}

export async function toggleFollow(actor: string, target: string, action: string) {
  if (prismaClient) {
    if (action === 'follow') {
      try { await prismaClient.follow.create({ data: { actor, target } }) } catch (e) {}
    } else {
      await prismaClient.follow.deleteMany({ where: { actor, target } })
    }
    return { ok: true }
  }
  const follows = await readJsonFile<Follows>('follows.json', {})
  follows[actor] = follows[actor] || []
  if (action === 'follow') {
    if (!follows[actor].includes(target)) follows[actor].push(target)
  } else if (action === 'unfollow') {
    follows[actor] = follows[actor].filter((t:any)=>t!==target)
  }
  await writeJsonFile('follows.json', follows)
  return { ok: true }
}

// Messages
export async function listMessages(user?: string) {
  if (prismaClient) {
    if (!user) return prismaClient.message.findMany()
    return prismaClient.message.findMany({ where: { OR: [{ from: user }, { to: user }] }, orderBy: { ts: 'asc' } })
  }
  const msgs = await readJsonFile<Message[]>('messages.json', [])
  if (!user) return msgs
  return msgs.filter((m:any)=>m.from===user || m.to===user)
}

export async function createMessage(body: any) {
  if (prismaClient) {
    return prismaClient.message.create({ data: { from: body.from, to: body.to, content: body.content, ts: new Date() } })
  }
  const msgs = await readJsonFile<Message[]>('messages.json', [])
  const m = { id: String(Date.now()), ts: Date.now(), ...body }
  msgs.push(m)
  await writeJsonFile('messages.json', msgs)
  return m
}

