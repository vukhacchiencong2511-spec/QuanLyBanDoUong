# Hướng dẫn cài đặt và sửa lỗi Water Sales Management

## 🔧 **Vấn đề hiện tại**
- Lỗi `ENOSPC: no space left on device` - Không đủ dung lượng đĩa
- Không thể cài đặt npm packages do hết dung lượng

## 🚀 **Giải pháp tức thì**

### **1. Sử dụng phiên bản HTML Demo**
Mở file `index.html` trong trình duyệt để xem demo hệ thống:
- Double-click vào file `index.html`
- Hoặc mở với: `http://localhost:3000/index.html` (nếu có local server)

### **2. Giải phóng dung lượng đĩa**
Chạy các lệnh sau để dọn dẹp:
```powershell
# Dọn dẹp npm cache
npm cache clean --force

# Xóa node_modules nếu có
Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue

# Dọn dẹp disk temp
Remove-Item -Recurse -Force $env:TEMP\* -ErrorAction SilentlyContinue

# Chạy disk cleanup
cleanmgr /sagerun:1
```

### **3. Cài đặt với dung lượng tối thiểu**
Sau khi dọn dẹp, chạy:
```powershell
npm install --production --no-optional
```

## 📋 **Các bước cài đặt đầy đủ**

### **Bước 1: Chuẩn bị môi trường**
1. **Node.js**: Tải về từ https://nodejs.org (phiên bản LTS)
2. **SQL Server**: Cài SQL Server Express miễn phí
3. **Dung lượng**: Cần ít nhất 2GB trống

### **Bước 2: Cài đặt dependencies**
```powershell
# Xóa cache cũ
npm cache clean --force

# Cài đặt dependencies
npm install

# Nếu vẫn lỗi, thử với yarn
npm install -g yarn
yarn install
```

### **Bước 3: Cấu hình Database**
1. Mở SQL Server Management Studio
2. Tạo database tên `WaterSalesDB`
3. Chạy script trong file `database/schema.sql`

### **Bước 4: Cấu hình môi trường**
Cập nhật file `.env.local`:
```env
DB_SERVER=localhost\SQLEXPRESS
DB_NAME=WaterSalesDB
DB_USER=sa
DB_PASSWORD=your_password
JWT_SECRET=your-secret-key-here
```

### **Bước 5: Chạy ứng dụng**
```powershell
npm run dev
```

## 🛠️ **Các lỗi thường gặp và cách khắc phục**

### **Lỗi 1: ENOSPC (Không đủ dung lượng)**
```powershell
# Kiểm tra dung lượng
Get-PSDrive C

# Dọn dẹp system files
cleanmgr /sagerun:1

# Xóa các file không cần thiết
Remove-Item -Recurse -Force "$env:TEMP\*"
```

### **Lỗi 2: Module không tìm thấy**
```powershell
# Cài đặt lại
npm install

# Hoặc
yarn install

# Kiểm tra versions
node --version
npm --version
```

### **Lỗi 3: Lỗi kết nối SQL Server**
```powershell
# Kiểm tra SQL Server service
Get-Service -Name *SQL*

# Kiểm tra port 1433
Test-NetConnection -ComputerName localhost -Port 1433
```

### **Lỗi 4: TypeScript errors**
```powershell
# Kiểm tra tsconfig.json
npx tsc --noEmit

# Cài đặt lại types
npm install --save-dev @types/node @types/react @types/react-dom
```

## 🎯 **Phiên bản tối giản**

Nếu không thể cài đặt đầy đủ, sử dụng phiên bản tối giản:

### **Backend chỉ với API cơ bản**
```json
{
  "dependencies": {
    "express": "^4.18.0",
    "mssql": "^8.0.0",
    "bcryptjs": "^2.4.0",
    "jsonwebtoken": "^9.0.0"
  }
}
```

### **Frontend chỉ với HTML/CSS/JS**
- File `index.html` đã được tạo
- Không cần npm install
- Chạy trực tiếp trên trình duyệt

## 📞 **Hỗ trợ**

### **Kiểm tra hệ thống**
```powershell
# Kiểm tra Node.js
node --version

# Kiểm tra npm
npm --version

# Kiểm tra dung lượng
Get-PSDrive C | Select-Object Name, @{Name="Used(GB)";Expression={[math]::Round($_.Used/1GB,2)}}, @{Name="Free(GB)";Expression={[math]::Round($_.Free/1GB,2)}}

# Kiểm tra SQL Server
sqlcmd -L
```

### **Các bước gỡ lỗi**
1. Kiểm tra dung lượng đĩa trống
2. Xóa npm cache
3. Xóa node_modules và cài lại
4. Sử dụng yarn thay cho npm
5. Cài đặt từng package riêng lẻ

## 🚀 **Chạy ứng dụng demo**

1. **Demo HTML**: Mở `index.html`
2. **Demo API**: Chạy server đơn giản
3. **Demo đầy đủ**: Sau khi cài đặt thành công

## 📝 **Lưu ý quan trọng**

- Luôn backup code trước khi thay đổi
- Kiểm tra dung lượng đĩa trước khi cài đặt
- Sử dụng phiên bản Node.js LTS
- Đảm bảo SQL Server đang chạy
- Kiểm tra firewall nếu có lỗi kết nối

---

**Nếu vẫn gặp lỗi, vui lòng cung cấp:**
- Screenshot lỗi
- Output của `node --version` và `npm --version`
- Dung lượng đĩa trống
- Version SQL Server
