# Water Sales Management - Simple Version

🚀 **Phiên bản đơn giản - Chỉ cần Node.js, không cần npm install!**

## 🎯 **Tính năng**

### ✅ **Khách hàng**
- Đăng nhập/Đăng ký
- Xem danh sách sản phẩm
- Lọc sản phẩm theo danh mục
- Đặt hàng online
- Xem lịch sử đơn hàng

### ✅ **Admin**
- Dashboard với thống kê
- Quản lý sản phẩm (thêm, xem)
- Quản lý đơn hàng
- Xem tất cả khách hàng

## 🚀 **Cách chạy (3 bước đơn giản)**

### **Bước 1: Kiểm tra Node.js**
```powershell
node --version
# Nếu chưa có, tải từ: https://nodejs.org
```

### **Bước 2: Chạy server**
```powershell
# Di chuyển đến thư mục dự án
cd d:\BTL_CongNgheWebUngDung

# Chạy server
node simple-server.js
```

### **Bước 3: Mở trình duyệt**
```
http://localhost:3000
```

## 📱 **Tài khoản demo**

### **Admin**
- Username: `admin`
- Password: `admin123`

### **Khách hàng**
- Username: `customer`
- Password: `password`

## 🏗️ **Cấu trúc**

```
BTL_CongNgheWebUngDung/
├── simple-server.js          # Server chính (không cần npm)
├── index.html              # Giao diện người dùng
├── package-simple.json      # Package config tối giản
├── database/
│   └── schema.sql          # Database schema (cho phiên bản đầy đủ)
└── lib/                    # Utilities (cho phiên bản đầy đủ)
    ├── auth.ts
    └── db.ts
```

## 🔧 **API Endpoints**

### **Authentication**
- `POST /api/auth/login` - Đăng nhập
- `POST /api/auth/register` - Đăng ký

### **Products**
- `GET /api/products` - Lấy danh sách sản phẩm
- `POST /api/products` - Thêm sản phẩm (Admin only)

### **Orders**
- `GET /api/orders` - Lấy danh sách đơn hàng
- `POST /api/orders` - Tạo đơn hàng mới

## 💾 **Data Storage**

### **Phiên bản này**
- Sử dụng in-memory storage
- Dữ liệu sẽ mất khi restart server
- Phù hợp cho demo và testing

### **Phiên bản đầy đủ**
- Sử dụng SQL Server
- Dữ liệu persist
- Sử dụng Next.js + TypeScript

## 🎨 **Giao diện**

### **Responsive Design**
- Tương thích mobile, tablet, desktop
- Modern UI với CSS3
- Smooth animations

### **Features**
- Real-time updates
- Toast notifications
- Form validation
- Interactive dashboard

## 🔄 **Từ Simple sang Full Version**

Khi có đủ dung lượng và môi trường:

1. **Cài đặt dependencies**:
   ```powershell
   npm install
   ```

2. **Cấu hình SQL Server**:
   - Tạo database `WaterSalesDB`
   - Chạy `database/schema.sql`

3. **Cấu hình môi trường**:
   - Copy `.env.local.example` sang `.env.local`
   - Update database credentials

4. **Chạy full version**:
   ```powershell
   npm run dev
   ```

## 🛠️ **Customization**

### **Thêm sản phẩm mới**
```javascript
// Trong simple-server.js
const products = [
    // ... existing products
    {
        id: 5,
        name: 'Nước mới',
        description: 'Mô tả sản phẩm',
        price: 10000,
        volume_ml: 500,
        category: 'New Category',
        brand: 'BrandName',
        stock_quantity: 50,
        is_available: true
    }
];
```

### **Thêm user mới**
```javascript
// Trong simple-server.js
const users = [
    // ... existing users
    {
        id: 3,
        username: 'newuser',
        password: 'password123',
        email: 'newuser@example.com',
        full_name: 'New User',
        role: 'customer',
        is_active: true
    }
];
```

### **Thay đổi port**
```javascript
// Trong simple-server.js
const PORT = process.env.PORT || 8080; // Thay 3000 thành 8080
```

## 🐛 **Troubleshooting**

### **Port đang được sử dụng**
```powershell
# Tìm process đang dùng port
netstat -ano | findstr :3000

# Kill process
taskkill /PID <PID> /F
```

### **Lỗi permission**
```powershell
# Chạy PowerShell as Administrator
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### **Node.js không tìm thấy**
1. Tải Node.js từ https://nodejs.org
2. Cài đặt và restart terminal
3. Kiểm tra với `node --version`

## 📊 **Demo Features**

### **Customer Flow**
1. Vào trang chủ
2. Xem sản phẩm
3. Đăng nhập/Đăng ký
4. Thêm vào giỏ hàng
5. Đặt hàng
6. Xem lịch sử

### **Admin Flow**
1. Đăng nhập admin
2. Xem dashboard
3. Quản lý sản phẩm
4. Xem đơn hàng
5. Thống kê

## 🎯 **Next Steps**

1. **Testing**: Test tất cả features
2. **Database**: Upgrade sang SQL Server
3. **Authentication**: Thêm JWT security
4. **Payment**: Tích hợp payment gateway
5. **Deployment**: Deploy lên server

## 📞 **Support**

- **Issues**: Report trên GitHub
- **Email**: support@waterstore.com
- **Documentation**: Xem file `SETUP.md`

---

**🎉 Chúc bạn sử dụng thành công!**
