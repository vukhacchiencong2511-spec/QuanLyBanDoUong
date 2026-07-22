import { NextRequest, NextResponse } from 'next/server'
import { executeQuery } from '@/lib/db'
import { verifyToken } from '@/lib/auth'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')
    const available = searchParams.get('available')

    let query = `
      SELECT p.*, c.name as category_name
      FROM Products p
      LEFT JOIN Categories c ON p.category = c.name
      WHERE 1=1
    `
    
    const params: any[] = []

    if (category) {
      query += ` AND p.category = @category`
      params.push({ category })
    }

    if (available === 'true') {
      query += ` AND p.is_available = 1 AND p.stock_quantity > 0`
    }

    query += ` ORDER BY p.created_at DESC`

    const products = await executeQuery(query, params)

    return NextResponse.json({ products })

  } catch (error) {
    console.error('Get products error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const token = request.headers.get('authorization')?.replace('Bearer ', '')
    
    if (!token) {
      return NextResponse.json(
        { error: 'Authorization token required' },
        { status: 401 }
      )
    }

    const decoded = verifyToken(token)
    
    if (!decoded || decoded.role !== 'admin') {
      return NextResponse.json(
        { error: 'Admin access required' },
        { status: 403 }
      )
    }

    const { name, description, price, volume_ml, category, brand, image_url, stock_quantity } = await request.json()

    if (!name || !price || !volume_ml || !category) {
      return NextResponse.json(
        { error: 'Name, price, volume, and category are required' },
        { status: 400 }
      )
    }

    const query = `
      INSERT INTO Products (name, description, price, volume_ml, category, brand, image_url, stock_quantity)
      VALUES (@name, @description, @price, @volume_ml, @category, @brand, @image_url, @stock_quantity)
    `

    await executeQuery(query, [
      { name },
      { description },
      { price },
      { volume_ml },
      { category },
      { brand },
      { image_url },
      { stock_quantity: stock_quantity || 0 }
    ])

    return NextResponse.json(
      { message: 'Product created successfully' },
      { status: 201 }
    )

  } catch (error) {
    console.error('Create product error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
