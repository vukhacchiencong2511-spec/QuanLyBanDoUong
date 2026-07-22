# Water Sales Management System

Hệ thống quản lý bán nước online được xây dựng với Next.js và SQL Server, hỗ trợ cả admin và khách hàng.

## Tính năng

### Đối với Admin
- Dashboard với thống kê tổng quan
- Quản lý sản phẩm (thêm, sửa, xóa)
- Quản lý đơn hàng (xem, cập nhật trạng thái)
- Quản lý khách hàng
- Quản lý danh mục sản phẩm
- Quản lý nhà cung cấp

### Đối với Khách hàng
- Đăng ký/Đăng nhập tài khoản
- Xem danh sách sản phẩm
- Tìm kiếm sản phẩm theo danh mục
- Đặt hàng online
- Xem lịch sử đơn hàng

## Công nghệ sử dụng

- **Frontend**: Next.js 14, React, TypeScript
- **Styling**: Tailwind CSS
- **Database**: Microsoft SQL Server
- **Authentication**: JWT Token
- **Icons**: Lucide React
- **Notifications**: React Hot Toast

## Cài đặt

### 1. Yêu cầu
- Node.js 18+ 
- SQL Server
- npm hoặc yarn

### 2. Clone và cài đặt dependencies
```bash
git clone <repository-url>
cd BTL_CongNgheWebUngDung
npm install
```

### 3. Cấu hình database
1. Tạo database trong SQL Server với tên `WaterSalesDB`
2. Chạy file schema.sql để tạo các bảng:
   ```sql
   -- Mở SQL Server Management Studio
   -- Chọn database WaterSalesDB
   -- Run script từ file database/schema.sql
   ```

### 4. Cấu hình môi trường
Sao chép file `.env.local` và cập nhật thông tin:
```env
DB_SERVER=localhost
DB_NAME=WaterSalesDB
DB_USER=sa
DB_PASSWORD=your_password
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

### 5. Chạy ứng dụng
```bash
npm run dev
```

Truy cập http://localhost:3000

## Tài khoản demo

### Admin
- Username: `admin`
- Password: `admin123`

### Khách hàng
- Username: `customer`
- Password: `password`

## Cấu trúc dự án

```
BTL_CongNgheWebUngDung/
├── app/                    # Next.js App Router
│   ├── api/               # API Routes
│   │   ├── auth/          # Authentication APIs
│   │   ├── products/      # Product APIs
│   │   └── orders/        # Order APIs
│   ├── admin/             # Admin pages
│   ├── auth/              # Auth pages
│   └── layout.tsx         # Root layout
├── lib/                   # Utilities
│   ├── db.ts             # Database connection
│   └── auth.ts           # Authentication utilities
├── database/              # Database schema
│   └── schema.sql         # SQL schema
├── components/            # Reusable components
├── public/               # Static assets
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - Đăng nhập
- `POST /api/auth/register` - Đăng ký

### Products
- `GET /api/products` - Lấy danh sách sản phẩm
- `POST /api/products` - Thêm sản phẩm (Admin only)

### Orders
- `GET /api/orders` - Lấy danh sách đơn hàng
- `POST /api/orders` - Tạo đơn hàng mới

## Database Schema

### Bảng chính
- **Users**: Thông tin người dùng (admin, customer)
- **Products**: Thông tin sản phẩm nước
- **Orders**: Đơn hàng
- **OrderItems**: Chi tiết đơn hàng
- **Categories**: Danh mục sản phẩm
- **Suppliers**: Nhà cung cấp
- **Inventory**: Quản lý kho

## Tính năng nổi bật

1. **Responsive Design**: Tương thích trên mọi thiết bị
2. **Real-time Updates**: Cập nhật trạng thái đơn hàng real-time
3. **Role-based Access**: Phân quyền admin/customer
4. **Modern UI**: Giao diện hiện đại với Tailwind CSS
5. **Type Safety**: TypeScript cho code an toàn
6. **Secure Authentication**: JWT token-based authentication

## Hướng dẫn sử dụng

### Đối với Admin
1. Đăng nhập với tài khoản admin
2. Truy cập `/admin` để vào dashboard
3. Quản lý sản phẩm, đơn hàng, khách hàng

### Đối với Khách hàng
1. Đăng ký tài khoản mới hoặc đăng nhập
2. Xem sản phẩm tại trang chủ
3. Thêm sản phẩm vào giỏ hàng
4. Đặt hàng và theo dõi đơn hàng

## Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## License

MIT License
