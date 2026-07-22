'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ShoppingCart, Droplets, Filter, Search } from 'lucide-react'
import toast from 'react-hot-toast'

export default function ProductsPage() {
  const [products, setProducts] = useState<any[]>([])
  const [filteredProducts, setFilteredProducts] = useState<any[]>([])
  const [categories, setCategories] = useState<string[]>([])
  const [selectedCategory, setSelectedCategory] = useState<string>('')
  const [searchTerm, setSearchTerm] = useState('')
  const [cart, setCart] = useState<any[]>([])
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    fetchProducts()
    fetchCategories()
    checkUserAuth()
  }, [])

  useEffect(() => {
    filterProducts()
  }, [products, selectedCategory, searchTerm])

  const checkUserAuth = () => {
    const userData = localStorage.getItem('user')
    if (userData) {
      setUser(JSON.parse(userData))
    }
  }

  const fetchProducts = async () => {
    try {
      const response = await fetch('/api/products?available=true')
      const data = await response.json()
      setProducts(data.products || [])
    } catch (error) {
      toast.error('Lỗi tải sản phẩm')
    }
  }

  const fetchCategories = async () => {
    try {
      const response = await fetch('/api/products')
      const data = await response.json()
      const uniqueCategories = [...new Set(data.products?.map((p: any) => p.category))]
      setCategories(uniqueCategories || [])
    } catch (error) {
      console.error('Error fetching categories:', error)
    }
  }

  const filterProducts = () => {
    let filtered = products

    if (selectedCategory) {
      filtered = filtered.filter(p => p.category === selectedCategory)
    }

    if (searchTerm) {
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    setFilteredProducts(filtered)
  }

  const addToCart = (product: any) => {
    if (!user) {
      toast.error('Vui lòng đăng nhập để thêm vào giỏ hàng')
      return
    }

    const existingItem = cart.find(item => item.id === product.id)
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === product.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ))
    } else {
      setCart([...cart, { ...product, quantity: 1 }])
    }
    toast.success('Đã thêm vào giỏ hàng')
  }

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0)
  }

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0)
  }

  const proceedToCheckout = () => {
    if (cart.length === 0) {
      toast.error('Giỏ hàng trống')
      return
    }

    localStorage.setItem('cart', JSON.stringify(cart))
    // Navigate to checkout page (you would create this page)
    toast.success('Chuyển đến trang thanh toán...')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-2">
              <Droplets className="h-8 w-8 text-water-600" />
              <h1 className="text-2xl font-bold text-gray-900">WaterStore</h1>
            </Link>
            
            <nav className="flex items-center space-x-6">
              <Link href="/" className="text-gray-700 hover:text-water-600">
                Trang chủ
              </Link>
              <Link href="/products" className="text-water-600 font-medium">
                Sản phẩm
              </Link>
              
              {user ? (
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <ShoppingCart className="h-6 w-6 text-gray-700 cursor-pointer" />
                    {getTotalItems() > 0 && (
                      <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                        {getTotalItems()}
                      </span>
                    )}
                  </div>
                  <span className="text-sm text-gray-600">Xin chào, {user.full_name}</span>
                </div>
              ) : (
                <Link href="/auth/login" className="btn-primary">
                  Đăng nhập
                </Link>
              )}
            </nav>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-64">
            <div className="card">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
                <Filter className="h-5 w-5 mr-2" />
                Bộ lọc
              </h3>
              
              {/* Search */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tìm kiếm
                </label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Tìm sản phẩm..."
                    className="input-field pl-10"
                  />
                </div>
              </div>

              {/* Categories */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Danh mục
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="input-field"
                >
                  <option value="">Tất cả danh mục</option>
                  {categories.map(category => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Cart Summary */}
            {cart.length > 0 && (
              <div className="card mt-4">
                <h3 className="font-semibold text-gray-900 mb-4">Giỏ hàng</h3>
                <div className="space-y-2 mb-4">
                  {cart.map((item, index) => (
                    <div key={index} className="flex justify-between text-sm">
                      <span>{item.name} x{item.quantity}</span>
                      <span>{new Intl.NumberFormat('vi-VN', {
                        style: 'currency',
                        currency: 'VND'
                      }).format(item.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t pt-2">
                  <div className="flex justify-between font-semibold">
                    <span>Tổng:</span>
                    <span>{new Intl.NumberFormat('vi-VN', {
                      style: 'currency',
                      currency: 'VND'
                    }).format(getTotalPrice())}</span>
                  </div>
                  <button
                    onClick={proceedToCheckout}
                    className="w-full btn-primary mt-2"
                  >
                    Thanh toán
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Sản phẩm ({filteredProducts.length})
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <div key={product.id} className="card hover:shadow-lg transition-shadow">
                  <div className="aspect-square bg-gray-100 rounded-lg mb-4 flex items-center justify-center">
                    <Droplets className="h-16 w-16 text-water-400" />
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="font-semibold text-gray-900">{product.name}</h3>
                    <p className="text-sm text-gray-600">{product.description}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500">{product.volume_ml}ml</span>
                      <span className="text-sm bg-water-100 text-water-800 px-2 py-1 rounded">
                        {product.category}
                      </span>
                    </div>
                    <div className="flex justify-between items-center pt-2">
                      <span className="text-lg font-bold text-water-600">
                        {new Intl.NumberFormat('vi-VN', {
                          style: 'currency',
                          currency: 'VND'
                        }).format(product.price)}
                      </span>
                      <button
                        onClick={() => addToCart(product)}
                        className="btn-primary text-sm px-3 py-1"
                      >
                        Thêm vào giỏ
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-12">
                <Droplets className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Không tìm thấy sản phẩm
                </h3>
                <p className="text-gray-600">
                  Thử thay đổi bộ lọc hoặc tìm kiếm với từ khóa khác
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
