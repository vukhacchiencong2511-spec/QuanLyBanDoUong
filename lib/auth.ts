import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { executeQuery } from './db'

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key'

export interface User {
  id: number
  username: string
  email: string
  full_name: string
  phone?: string
  address?: string
  role: 'admin' | 'customer'
  is_active: boolean
}

export async function hashPassword(password: string): Promise<string> {
  return await bcrypt.hash(password, 10)
}

export async function comparePassword(password: string, hash: string): Promise<boolean> {
  return await bcrypt.compare(password, hash)
}

export function generateToken(user: User): string {
  return jwt.sign(
    { 
      id: user.id, 
      username: user.username, 
      email: user.email, 
      role: user.role 
    },
    JWT_SECRET,
    { expiresIn: '7d' }
  )
}

export function verifyToken(token: string): any {
  try {
    return jwt.verify(token, JWT_SECRET)
  } catch (error) {
    return null
  }
}

export async function authenticateUser(username: string, password: string): Promise<User | null> {
  try {
    const query = `
      SELECT id, username, email, password_hash, full_name, phone, address, role, is_active
      FROM Users 
      WHERE username = @username AND is_active = 1
    `
    
    const result = await executeQuery(query, [{ username }])
    
    if (result.length === 0) {
      return null
    }
    
    const user = result[0]
    const isPasswordValid = await comparePassword(password, user.password_hash)
    
    if (!isPasswordValid) {
      return null
    }
    
    return {
      id: user.id,
      username: user.username,
      email: user.email,
      full_name: user.full_name,
      phone: user.phone,
      address: user.address,
      role: user.role,
      is_active: user.is_active
    }
  } catch (error) {
    console.error('Authentication error:', error)
    return null
  }
}

export async function getUserById(id: number): Promise<User | null> {
  try {
    const query = `
      SELECT id, username, email, full_name, phone, address, role, is_active
      FROM Users 
      WHERE id = @id AND is_active = 1
    `
    
    const result = await executeQuery(query, [{ id }])
    
    if (result.length === 0) {
      return null
    }
    
    return result[0]
  } catch (error) {
    console.error('Get user error:', error)
    return null
  }
}
