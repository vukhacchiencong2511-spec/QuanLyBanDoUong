'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ShoppingCart, Droplets, User, LogOut } from 'lucide-react'

export default function Home() {
  const [user, setUser] = useState<any>(null)
  const [products, setProducts] = useState<any[]>([])

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('token')
    const userData = localStorage.getItem('user')
    
    if (token && userData) {
      setUser(JSON.parse(userData))
    }

    // Fetch products
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      const response = await fetch('/api/products?available=true')
      const data = await response.json()
      setProducts(data.products || [])
    } catch (error) {
      console.error('Error fetching products:', error)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-water-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Droplets className="h-8 w-8 text-water-600" />
              <h1 className="text-2xl font-bold text-gray-900">WaterStore</h1>
            </div>
            
            <nav className="flex items-center space-x-6">
              <Link href="/" className="text-gray-700 hover:text-water-600">
                Trang chủ
              </Link>
              <Link href="/products" className="text-gray-700 hover:text-water-600">
                Sản phẩm
              </Link>
              
              {user ? (
                <div className="flex items-center space-x-4">
                  <Link href="/orders" className="text-gray-700 hover:text-water-600">
                    Đơn hàng
                  </Link>
                  {user.role === 'admin' && (
                    <Link href="/admin" className="text-gray-700 hover:text-water-600">
                      Quản lý
                    </Link>
                  )}
                  <span className="text-sm text-gray-600">Xin chào, {user.full_name}</span>
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-1 text-red-600 hover:text-red-700"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Đăng xuất</span>
                  </button>
                </div>
              ) : (
                <div className="flex items-center space-x-4">
                  <Link href="/auth/login" className="text-gray-700 hover:text-water-600">
                    Đăng nhập
                  </Link>
                  <Link href="/auth/register" className="btn-primary">
                    Đăng ký
                  </Link>
                </div>
              )}
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Nước sạch cho sức khỏe của bạn
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Cung cấp các loại nước uống chất lượng cao, an toàn và tốt cho sức khỏe
          </p>
          <Link href="/products" className="btn-primary text-lg px-8 py-3">
            Xem sản phẩm
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Sản phẩm nổi bật
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.slice(0, 8).map((product) => (
              <div key={product.id} className="card hover:shadow-lg transition-shadow">
                <div className="aspect-square bg-gray-100 rounded-lg mb-4 flex items-center justify-center">
                  <Droplets className="h-16 w-16 text-water-400" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">{product.name}</h4>
                <p className="text-sm text-gray-600 mb-2">{product.volume_ml}ml</p>
                <p className="text-lg font-bold text-water-600">
                  {new Intl.NumberFormat('vi-VN', {
                    style: 'currency',
                    currency: 'VND'
                  }).format(product.price)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p>&copy; 2024 WaterStore. Tất cả quyền được bảo lưu.</p>
        </div>
      </footer>
    </div>
  )
}
