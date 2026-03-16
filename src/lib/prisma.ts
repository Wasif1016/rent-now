import { PrismaClient } from '@prisma/client'
import { Pool } from 'pg'
import { PrismaPg } from '@prisma/adapter-pg'
import { cache } from 'react'

declare global {
  var prisma: PrismaClient | undefined
}

const DATABASE_URL = process.env.DATABASE_URL || process.env.DIRECT_URL

if (!DATABASE_URL && process.env.NODE_ENV !== 'production') {
  console.warn('⚠️ Warning: DATABASE_URL is not set')
}

const createPrismaClient = () => {
  if (!DATABASE_URL) return new PrismaClient()
  
  const pool = new Pool({ connectionString: DATABASE_URL })
  const adapter = new PrismaPg(pool)
  return new PrismaClient({ adapter })
}

export const prisma = global.prisma || createPrismaClient()

if (process.env.NODE_ENV !== 'production') global.prisma = prisma

export { cache }
