import { NextRequest, NextResponse } from 'next/server'
import { hashPassword } from '@/lib/auth'
import { executeQuery } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    const { username, email, password, full_name, phone, address } = await request.json()

    if (!username || !email || !password || !full_name) {
      return NextResponse.json(
        { error: 'Username, email, password, and full name are required' },
        { status: 400 }
      )
    }

    // Check if user already exists
    const checkQuery = `
      SELECT id FROM Users 
      WHERE username = @username OR email = @email
    `
    
    const existingUsers = await executeQuery(checkQuery, [{ username }, { email }])
    
    if (existingUsers.length > 0) {
      return NextResponse.json(
        { error: 'Username or email already exists' },
        { status: 409 }
      )
    }

    // Hash password
    const passwordHash = await hashPassword(password)

    // Insert new user
    const insertQuery = `
      INSERT INTO Users (username, email, password_hash, full_name, phone, address, role)
      VALUES (@username, @email, @passwordHash, @full_name, @phone, @address, 'customer')
    `
    
    await executeQuery(insertQuery, [
      { username },
      { email },
      { passwordHash },
      { full_name },
      { phone },
      { address }
    ])

    return NextResponse.json(
      { message: 'User registered successfully' },
      { status: 201 }
    )

  } catch (error) {
    console.error('Registration error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
