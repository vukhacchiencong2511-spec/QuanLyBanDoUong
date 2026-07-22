// Simple Node.js server without npm dependencies
const http = require('http');
const url = require('url');
const fs = require('fs');
const path = require('path');

// In-memory database for demo
const users = [
    {
        id: 1,
        username: 'admin',
        password: 'admin123', // In production, use hashed passwords
        email: 'admin@waterstore.com',
        full_name: 'Administrator',
        role: 'admin',
        is_active: true
    },
    {
        id: 2,
        username: 'customer',
        password: 'password',
        email: 'customer@waterstore.com',
        full_name: 'Customer User',
        role: 'customer',
        is_active: true
    }
];

const products = [
    {
        id: 1,
        name: 'Nước khoáng 500ml',
        description: 'Nước khoáng tự nhiên từ nguồn suối',
        price: 5000,
        volume_ml: 500,
        category: 'Mineral Water',
        brand: 'AquaPure',
        stock_quantity: 100,
        is_available: true
    },
    {
        id: 2,
        name: 'Nước tinh khiết 1L',
        description: 'Nước tinh khiết công nghệ cao',
        price: 8000,
        volume_ml: 1000,
        category: 'Purified Water',
        brand: 'PureLife',
        stock_quantity: 150,
        is_available: true
    },
    {
        id: 3,
        name: 'Nước có ga 330ml',
        description: 'Nước khoáng có ga sảng khoái',
        price: 6500,
        volume_ml: 330,
        category: 'Sparkling Water',
        brand: 'Bubbles',
        stock_quantity: 80,
        is_available: true
    },
    {
        id: 4,
        name: 'Nước kiềm 750ml',
        description: 'Nước kiềm tốt cho sức khỏe',
        price: 12000,
        volume_ml: 750,
        category: 'Alkaline Water',
        brand: 'pHBalance',
        stock_quantity: 60,
        is_available: true
    }
];

let orders = [];
let orderIdCounter = 1;

// Simple JWT-like token generation (for demo only)
function generateToken(user) {
    return Buffer.from(JSON.stringify({
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
        exp: Date.now() + 7 * 24 * 60 * 60 * 1000 // 7 days
    })).toString('base64');
}

function verifyToken(token) {
    try {
        const decoded = JSON.parse(Buffer.from(token, 'base64').toString());
        if (decoded.exp < Date.now()) {
            return null;
        }
        return decoded;
    } catch (error) {
        return null;
    }
}

function sendJSON(res, data, statusCode = 200) {
    res.writeHead(statusCode, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(data));
}

function sendFile(res, filePath) {
    const ext = path.extname(filePath);
    const contentType = {
        '.html': 'text/html',
        '.css': 'text/css',
        '.js': 'application/javascript',
        '.json': 'application/json'
    }[ext] || 'text/plain';

    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.writeHead(404);
            res.end('File not found');
            return;
        }
        res.writeHead(200, { 'Content-Type': contentType });
        res.end(data);
    });
}

// API Routes
const apiRoutes = {
    'POST /api/auth/login': async (req, res) => {
        let body = '';
        req.on('data', chunk => body += chunk);
        req.on('end', () => {
            try {
                const { username, password } = JSON.parse(body);
                const user = users.find(u => u.username === username && u.password === password && u.is_active);
                
                if (user) {
                    const token = generateToken(user);
                    sendJSON(res, {
                        message: 'Login successful',
                        token,
                        user: {
                            id: user.id,
                            username: user.username,
                            email: user.email,
                            full_name: user.full_name,
                            role: user.role
                        }
                    });
                } else {
                    sendJSON(res, { error: 'Invalid credentials' }, 401);
                }
            } catch (error) {
                sendJSON(res, { error: 'Invalid request' }, 400);
            }
        });
    },

    'POST /api/auth/register': async (req, res) => {
        let body = '';
        req.on('data', chunk => body += chunk);
        req.on('end', () => {
            try {
                const userData = JSON.parse(body);
                const existingUser = users.find(u => u.username === userData.username || u.email === userData.email);
                
                if (existingUser) {
                    sendJSON(res, { error: 'Username or email already exists' }, 409);
                } else {
                    const newUser = {
                        id: users.length + 1,
                        ...userData,
                        role: 'customer',
                        is_active: true
                    };
                    users.push(newUser);
                    sendJSON(res, { message: 'User registered successfully' }, 201);
                }
            } catch (error) {
                sendJSON(res, { error: 'Invalid request' }, 400);
            }
        });
    },

    'GET /api/products': async (req, res) => {
        const { searchParams } = new URL(req.url, `http://${req.headers.host}`);
        const category = searchParams.get('category');
        const available = searchParams.get('available');
        
        let filteredProducts = products;
        
        if (category) {
            filteredProducts = filteredProducts.filter(p => p.category === category);
        }
        
        if (available === 'true') {
            filteredProducts = filteredProducts.filter(p => p.is_available && p.stock_quantity > 0);
        }
        
        sendJSON(res, { products: filteredProducts });
    },

    'POST /api/products': async (req, res) => {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            sendJSON(res, { error: 'Authorization token required' }, 401);
            return;
        }
        
        const token = authHeader.substring(7);
        const decoded = verifyToken(token);
        
        if (!decoded || decoded.role !== 'admin') {
            sendJSON(res, { error: 'Admin access required' }, 403);
            return;
        }
        
        let body = '';
        req.on('data', chunk => body += chunk);
        req.on('end', () => {
            try {
                const productData = JSON.parse(body);
                const newProduct = {
                    id: products.length + 1,
                    ...productData,
                    stock_quantity: productData.stock_quantity || 0
                };
                products.push(newProduct);
                sendJSON(res, { message: 'Product created successfully' }, 201);
            } catch (error) {
                sendJSON(res, { error: 'Invalid request' }, 400);
            }
        });
    },

    'GET /api/orders': async (req, res) => {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            sendJSON(res, { error: 'Authorization token required' }, 401);
            return;
        }
        
        const token = authHeader.substring(7);
        const decoded = verifyToken(token);
        
        if (!decoded) {
            sendJSON(res, { error: 'Invalid token' }, 401);
            return;
        }
        
        let userOrders = orders;
        if (decoded.role === 'customer') {
            userOrders = orders.filter(order => order.user_id === decoded.id);
        }
        
        // Add order items
        userOrders = userOrders.map(order => ({
            ...order,
            items: order.items || []
        }));
        
        sendJSON(res, { orders: userOrders });
    },

    'POST /api/orders': async (req, res) => {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            sendJSON(res, { error: 'Authorization token required' }, 401);
            return;
        }
        
        const token = authHeader.substring(7);
        const decoded = verifyToken(token);
        
        if (!decoded) {
            sendJSON(res, { error: 'Invalid token' }, 401);
            return;
        }
        
        let body = '';
        req.on('data', chunk => body += chunk);
        req.on('end', () => {
            try {
                const { items, delivery_address, delivery_phone, notes } = JSON.parse(body);
                
                if (!items || items.length === 0) {
                    sendJSON(res, { error: 'Order items are required' }, 400);
                    return;
                }
                
                // Calculate total amount
                let totalAmount = 0;
                for (const item of items) {
                    totalAmount += item.quantity * item.unit_price;
                }
                
                // Create order
                const newOrder = {
                    id: orderIdCounter++,
                    user_id: decoded.id,
                    order_date: new Date().toISOString(),
                    total_amount: totalAmount,
                    status: 'pending',
                    delivery_address,
                    delivery_phone,
                    notes,
                    items: items
                };
                
                orders.push(newOrder);
                
                sendJSON(res, { 
                    message: 'Order created successfully', 
                    orderId: newOrder.id 
                }, 201);
            } catch (error) {
                sendJSON(res, { error: 'Invalid request' }, 400);
            }
        });
    }
};

// Create server
const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const method = req.method;
    const pathname = parsedUrl.pathname;
    
    // Enable CORS
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    
    if (method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }
    
    // API routes
    const routeKey = `${method} ${pathname}`;
    if (apiRoutes[routeKey]) {
        apiRoutes[routeKey](req, res);
        return;
    }
    
    // Static files
    if (pathname === '/') {
        sendFile(res, path.join(__dirname, 'index.html'));
    } else if (pathname === '/login' || pathname === '/login.html') {
        sendFile(res, path.join(__dirname, 'pages', 'login.html'));
    } else if (pathname === '/register' || pathname === '/register.html') {
        sendFile(res, path.join(__dirname, 'pages', 'register.html'));
    } else if (pathname === '/products' || pathname === '/products.html') {
        sendFile(res, path.join(__dirname, 'pages', 'products.html'));
    } else if (pathname === '/admin' || pathname === '/admin.html') {
        sendFile(res, path.join(__dirname, 'pages', 'admin.html'));
    } else if (pathname.startsWith('/api/')) {
        sendJSON(res, { error: 'API endpoint not found' }, 404);
    } else {
        const filePath = path.join(__dirname, pathname);
        if (fs.existsSync(filePath)) {
            sendFile(res, filePath);
        } else {
            sendFile(res, path.join(__dirname, 'index.html'));
        }
    }
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
    console.log(`🚀 Water Sales Management Server running on http://localhost:${PORT}`);
    console.log(`📊 Admin demo: admin / admin123`);
    console.log(`👤 Customer demo: customer / password`);
    console.log(`🌐 Open http://localhost:${PORT} in your browser`);
});

module.exports = server;
