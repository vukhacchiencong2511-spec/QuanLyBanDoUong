import { NextRequest, NextResponse } from 'next/server'
import { executeQuery } from '@/lib/db'
import { verifyToken } from '@/lib/auth'

export async function GET(request: NextRequest) {
  try {
    const token = request.headers.get('authorization')?.replace('Bearer ', '')
    
    if (!token) {
      return NextResponse.json(
        { error: 'Authorization token required' },
        { status: 401 }
      )
    }

    const decoded = verifyToken(token)
    
    if (!decoded) {
      return NextResponse.json(
        { error: 'Invalid token' },
        { status: 401 }
      )
    }

    let query = `
      SELECT o.*, u.full_name as customer_name, u.email as customer_email
      FROM Orders o
      JOIN Users u ON o.user_id = u.id
    `

    if (decoded.role === 'customer') {
      query += ` WHERE o.user_id = @userId`
    }

    query += ` ORDER BY o.created_at DESC`

    const orders = await executeQuery(query, [{ userId: decoded.id }])

    // Get order items for each order
    for (const order of orders) {
      const itemsQuery = `
        SELECT oi.*, p.name as product_name, p.volume_ml
        FROM OrderItems oi
        JOIN Products p ON oi.product_id = p.id
        WHERE oi.order_id = @orderId
      `
      
      order.items = await executeQuery(itemsQuery, [{ orderId: order.id }])
    }

    return NextResponse.json({ orders })

  } catch (error) {
    console.error('Get orders error:', error)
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
    
    if (!decoded) {
      return NextResponse.json(
        { error: 'Invalid token' },
        { status: 401 }
      )
    }

    const { items, delivery_address, delivery_phone, notes } = await request.json()

    if (!items || items.length === 0) {
      return NextResponse.json(
        { error: 'Order items are required' },
        { status: 400 }
      )
    }

    // Calculate total amount
    let totalAmount = 0
    for (const item of items) {
      totalAmount += item.quantity * item.unit_price
    }

    // Create order
    const orderQuery = `
      INSERT INTO Orders (user_id, total_amount, status, delivery_address, delivery_phone, notes)
      OUTPUT INSERTED.id
      VALUES (@userId, @totalAmount, 'pending', @delivery_address, @delivery_phone, @notes)
    `

    const orderResult = await executeQuery(orderQuery, [
      { userId: decoded.id },
      { totalAmount },
      { delivery_address },
      { delivery_phone },
      { notes }
    ])

    const orderId = orderResult[0].id

    // Create order items
    for (const item of items) {
      const itemQuery = `
        INSERT INTO OrderItems (order_id, product_id, quantity, unit_price, subtotal)
        VALUES (@orderId, @productId, @quantity, @unitPrice, @subtotal)
      `
      
      await executeQuery(itemQuery, [
        { orderId },
        { productId: item.product_id },
        { quantity: item.quantity },
        { unitPrice: item.unit_price },
        { subtotal: item.quantity * item.unit_price }
      ])

      // Update product stock
      const updateStockQuery = `
        UPDATE Products 
        SET stock_quantity = stock_quantity - @quantity
        WHERE id = @productId
      `
      
      await executeQuery(updateStockQuery, [
        { quantity: item.quantity },
        { productId: item.product_id }
      ])
    }

    return NextResponse.json(
      { message: 'Order created successfully', orderId },
      { status: 201 }
    )

  } catch (error) {
    console.error('Create order error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
