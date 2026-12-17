'use server'

import crypto from 'node:crypto'
import bcrypt from 'bcryptjs'
import { eq } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { db } from '@/db'
import { users } from '@/db/schema'
import { getCurrentUser } from '@/app/services/session'

export interface RegisterState {
  errors: {
    username?: string
    name?: string
    password?: string
    passwordConfirm?: string
  }
  values: {
    username: string
    name: string
  }
}

export const registerUser = async (
  _prevState: RegisterState,
  formData: FormData
): Promise<RegisterState> => {
  const username = ((formData.get('username') as string) || '').trim()
  const name = ((formData.get('name') as string) || '').trim()
  const password = (formData.get('password') as string) || ''
  const passwordConfirm = (formData.get('passwordConfirm') as string) || ''

  const errors: RegisterState['errors'] = {}

  if (username.length < 4) {
    errors.username = 'Username must be at least 4 characters'
  }
  if (!name) {
    errors.name = 'Name is required'
  }
  if (password.length < 4) {
    errors.password = 'Password must be at least 4 characters'
  }
  if (password !== passwordConfirm) {
    errors.passwordConfirm = 'Passwords do not match'
  }

  if (Object.keys(errors).length > 0) {
    return {
      errors,
      values: { username, name },
    }
  }

  const existing = await db.query.users.findFirst({
    where: eq(users.username, username),
  })

  if (existing) {
    return {
      errors: { username: 'Username already exists' },
      values: { username, name },
    }
  }

  const passwordHash = await bcrypt.hash(password, 10)
  await db.insert(users).values({ username, name, passwordHash })

  revalidatePath('/users')
  redirect('/login')
}

export const generateApiTokenAction = async () => {
  const user = await getCurrentUser()
  if (!user) {
    return
  }

  const newToken = crypto.randomUUID()
  await db
    .update(users)
    .set({ token: newToken })
    .where(eq(users.id, user.id))

  revalidatePath('/me')
}
