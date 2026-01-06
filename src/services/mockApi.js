import { seedData } from './seedData'
import { sleep } from '../utils'

/**
 * Mock API latency (ms)
 */
const LATENCY = 500

/**
 * In-memory data store (simulates database)
 */
let dataStore = {
  products: [...seedData.products],
  warehouses: [...seedData.warehouses],
  suppliers: [...seedData.suppliers],
  purchaseOrders: [...seedData.purchaseOrders],
  users: [...seedData.users],
  roles: [...seedData.roles],
  activityLogs: [...seedData.activityLogs],
  transfers: [...seedData.transfers],
  currentUser: {
    id: 1,
    name: 'Admin User',
    email: 'admin@inventory.com',
    role: 'admin',
    avatar: null,
  },
}

/**
 * Reset data store to seed data
 */
export const resetMockData = () => {
  dataStore = {
    products: [...seedData.products],
    warehouses: [...seedData.warehouses],
    suppliers: [...seedData.suppliers],
    purchaseOrders: [...seedData.purchaseOrders],
    users: [...seedData.users],
    roles: [...seedData.roles],
    activityLogs: [...seedData.activityLogs],
    transfers: [...seedData.transfers],
    currentUser: dataStore.currentUser,
  }
}

/**
 * Generate next ID for entity
 */
const getNextId = (entity) => {
  const items = dataStore[entity]
  return items.length > 0 ? Math.max(...items.map(item => item.id)) + 1 : 1
}

/**
 * Mock API: Authentication
 */
export const mockAuth = {
  login: async (credentials) => {
    await sleep(LATENCY)
    
    const { email, password } = credentials
    const user = dataStore.users.find(u => u.email === email)
    
    if (!user || password !== 'password') {
      throw new Error('Invalid credentials')
    }
    
    dataStore.currentUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      avatar: user.avatar,
    }
    
    return {
      user: dataStore.currentUser,
      token: 'mock-jwt-token-' + Date.now(),
    }
  },
  
  register: async (userData) => {
    await sleep(LATENCY)
    
    const exists = dataStore.users.find(u => u.email === userData.email)
    if (exists) {
      throw new Error('Email already exists')
    }
    
    const newUser = {
      id: getNextId('users'),
      ...userData,
      role: 'staff',
      status: 'active',
      avatar: null,
      created_at: new Date().toISOString(),
    }
    
    dataStore.users.push(newUser)
    
    return { message: 'Registration successful' }
  },
  
  logout: async () => {
    await sleep(LATENCY)
    return { message: 'Logged out successfully' }
  },
  
  getCurrentUser: async () => {
    await sleep(LATENCY)
    return dataStore.currentUser
  },
  
  forgotPassword: async (email) => {
    await sleep(LATENCY)
    return { message: 'Password reset link sent to ' + email }
  },
  
  resetPassword: async (token, newPassword) => {
    await sleep(LATENCY)
    return { message: 'Password reset successful' }
  },
  
  verifyEmail: async (token) => {
    await sleep(LATENCY)
    return { message: 'Email verified successfully' }
  },
  
  enable2FA: async () => {
    await sleep(LATENCY)
    return {
      secret: 'MOCK2FASECRET',
      qrCode: 'data:image/png;base64,mock-qr-code',
    }
  },
  
  verify2FA: async (code) => {
    await sleep(LATENCY)
    return { message: '2FA verified successfully' }
  },
}

/**
 * Mock API: Products
 */
export const mockProducts = {
  getAll: async (params = {}) => {
    await sleep(LATENCY)
    
    let products = [...dataStore.products]
    
    // Filter by search query
    if (params.q) {
      const query = params.q.toLowerCase()
      products = products.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.sku.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query)
      )
    }
    
    // Filter by category
    if (params.category) {
      products = products.filter(p => p.category === params.category)
    }
    
    // Filter by low stock
    if (params.low_stock) {
      products = products.filter(p => p.quantity <= p.min_stock)
    }
    
    // Sort
    if (params.sort_by) {
      const [field, order] = params.sort_by.split(':')
      products.sort((a, b) => {
        const aVal = a[field]
        const bVal = b[field]
        return order === 'desc' ? bVal - aVal : aVal - bVal
      })
    }
    
    return products
  },
  
  getById: async (id) => {
    await sleep(LATENCY)
    
    const product = dataStore.products.find(p => p.id === parseInt(id))
    if (!product) {
      throw new Error('Product not found')
    }
    
    return product
  },
  
  create: async (data) => {
    await sleep(LATENCY)
    
    const newProduct = {
      id: getNextId('products'),
      ...data,
      quantity: 0,
      images: [],
      variants: [],
      stocks: [],
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }
    
    dataStore.products.push(newProduct)
    return newProduct
  },
  
  update: async (id, data) => {
    await sleep(LATENCY)
    
    const index = dataStore.products.findIndex(p => p.id === parseInt(id))
    if (index === -1) {
      throw new Error('Product not found')
    }
    
    dataStore.products[index] = {
      ...dataStore.products[index],
      ...data,
      updated_at: new Date().toISOString(),
    }
    
    return dataStore.products[index]
  },
  
  delete: async (id) => {
    await sleep(LATENCY)
    
    const index = dataStore.products.findIndex(p => p.id === parseInt(id))
    if (index === -1) {
      throw new Error('Product not found')
    }
    
    dataStore.products.splice(index, 1)
    return { message: 'Product deleted successfully' }
  },
  
  uploadImage: async (id, file) => {
    await sleep(LATENCY)
    
    const product = dataStore.products.find(p => p.id === parseInt(id))
    if (!product) {
      throw new Error('Product not found')
    }
    
    const newImage = {
      id: product.images.length + 1,
      file_path: `/images/product-${id}-${Date.now()}.jpg`,
      is_primary: product.images.length === 0,
    }
    
    product.images.push(newImage)
    return newImage
  },
  
  deleteImage: async (productId, imageId) => {
    await sleep(LATENCY)
    
    const product = dataStore.products.find(p => p.id === parseInt(productId))
    if (!product) {
      throw new Error('Product not found')
    }
    
    product.images = product.images.filter(img => img.id !== parseInt(imageId))
    return { message: 'Image deleted successfully' }
  },
  
  addVariant: async (id, variant) => {
    await sleep(LATENCY)
    
    const product = dataStore.products.find(p => p.id === parseInt(id))
    if (!product) {
      throw new Error('Product not found')
    }
    
    const newVariant = {
      id: product.variants.length + 1,
      ...variant,
    }
    
    product.variants.push(newVariant)
    return newVariant
  },
  
  bulkUpload: async (data) => {
    await sleep(LATENCY * 2)
    
    const results = {
      success: 0,
      failed: 0,
      errors: [],
    }
    
    data.forEach((item, index) => {
      try {
        const newProduct = {
          id: getNextId('products'),
          ...item,
          quantity: 0,
          images: [],
          variants: [],
          stocks: [],
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        }
        
        dataStore.products.push(newProduct)
        results.success++
      } catch (error) {
        results.failed++
        results.errors.push({ row: index + 1, error: error.message })
      }
    })
    
    return results
  },
}

/**
 * Mock API: Warehouses
 */
export const mockWarehouses = {
  getAll: async (params = {}) => {
    await sleep(LATENCY)
    
    let warehouses = [...dataStore.warehouses]
    
    if (params.q) {
      const query = params.q.toLowerCase()
      warehouses = warehouses.filter(w =>
        w.name.toLowerCase().includes(query) ||
        w.code.toLowerCase().includes(query) ||
        w.city.toLowerCase().includes(query)
      )
    }
    
    if (params.status) {
      warehouses = warehouses.filter(w => w.status === params.status)
    }
    
    return warehouses
  },
  
  getById: async (id) => {
    await sleep(LATENCY)
    
    const warehouse = dataStore.warehouses.find(w => w.id === parseInt(id))
    if (!warehouse) {
      throw new Error('Warehouse not found')
    }
    
    // Add stock data
    const stocks = dataStore.products
      .map(p => {
        const stock = p.stocks.find(s => s.warehouse_id === parseInt(id))
        if (!stock) return null
        return {
          product_id: p.id,
          sku: p.sku,
          name: p.name,
          qty: stock.qty,
          min_stock: p.min_stock,
        }
      })
      .filter(Boolean)
    
    return { ...warehouse, stocks }
  },
  
  create: async (data) => {
    await sleep(LATENCY)
    
    const newWarehouse = {
      id: getNextId('warehouses'),
      ...data,
      current_stock: 0,
      racks: [],
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }
    
    dataStore.warehouses.push(newWarehouse)
    return newWarehouse
  },
  
  update: async (id, data) => {
    await sleep(LATENCY)
    
    const index = dataStore.warehouses.findIndex(w => w.id === parseInt(id))
    if (index === -1) {
      throw new Error('Warehouse not found')
    }
    
    dataStore.warehouses[index] = {
      ...dataStore.warehouses[index],
      ...data,
      updated_at: new Date().toISOString(),
    }
    
    return dataStore.warehouses[index]
  },
  
  delete: async (id) => {
    await sleep(LATENCY)
    
    const index = dataStore.warehouses.findIndex(w => w.id === parseInt(id))
    if (index === -1) {
      throw new Error('Warehouse not found')
    }
    
    dataStore.warehouses.splice(index, 1)
    return { message: 'Warehouse deleted successfully' }
  },
  
  addRack: async (warehouseId, rackData) => {
    await sleep(LATENCY)
    
    const warehouse = dataStore.warehouses.find(w => w.id === parseInt(warehouseId))
    if (!warehouse) {
      throw new Error('Warehouse not found')
    }
    
    const newRack = {
      id: warehouse.racks.length + 1,
      ...rackData,
    }
    
    warehouse.racks.push(newRack)
    return newRack
  },
  
  getTransfers: async (params = {}) => {
    await sleep(LATENCY)
    return dataStore.transfers
  },
  
  createTransfer: async (data) => {
    await sleep(LATENCY)
    
    const newTransfer = {
      id: getNextId('transfers'),
      transfer_number: `TRF-${new Date().getFullYear()}-${String(getNextId('transfers')).padStart(3, '0')}`,
      ...data,
      status: 'pending',
      created_by: dataStore.currentUser.name,
      created_at: new Date().toISOString(),
    }
    
    dataStore.transfers.push(newTransfer)
    return newTransfer
  },
}

/**
 * Mock API: Purchase Orders
 */
export const mockPurchases = {
  getAll: async (params = {}) => {
    await sleep(LATENCY)
    
    let orders = [...dataStore.purchaseOrders]
    
    if (params.q) {
      const query = params.q.toLowerCase()
      orders = orders.filter(po =>
        po.po_number.toLowerCase().includes(query) ||
        po.supplier_name.toLowerCase().includes(query)
      )
    }
    
    if (params.status) {
      orders = orders.filter(po => po.status === params.status)
    }
    
    return orders
  },
  
  getById: async (id) => {
    await sleep(LATENCY)
    
    const po = dataStore.purchaseOrders.find(p => p.id === parseInt(id))
    if (!po) {
      throw new Error('Purchase order not found')
    }
    
    return po
  },
  
  create: async (data) => {
    await sleep(LATENCY)
    
    const supplier = dataStore.suppliers.find(s => s.id === data.supplier_id)
    if (!supplier) {
      throw new Error('Supplier not found')
    }
    
    const newPO = {
      id: getNextId('purchaseOrders'),
      po_number: `PO-${new Date().getFullYear()}-${String(getNextId('purchaseOrders')).padStart(3, '0')}`,
      supplier_name: supplier.name,
      ...data,
      status: 'draft',
      received_date: null,
      created_by: dataStore.currentUser.name,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }
    
    // Calculate total
    newPO.total_amount = newPO.items.reduce((sum, item) => sum + (item.qty * item.price), 0)
    
    dataStore.purchaseOrders.push(newPO)
    return newPO
  },
  
  update: async (id, data) => {
    await sleep(LATENCY)
    
    const index = dataStore.purchaseOrders.findIndex(p => p.id === parseInt(id))
    if (index === -1) {
      throw new Error('Purchase order not found')
    }
    
    dataStore.purchaseOrders[index] = {
      ...dataStore.purchaseOrders[index],
      ...data,
      updated_at: new Date().toISOString(),
    }
    
    // Recalculate total
    if (data.items) {
      dataStore.purchaseOrders[index].total_amount = data.items.reduce(
        (sum, item) => sum + (item.qty * item.price), 0
      )
    }
    
    return dataStore.purchaseOrders[index]
  },
  
  delete: async (id) => {
    await sleep(LATENCY)
    
    const index = dataStore.purchaseOrders.findIndex(p => p.id === parseInt(id))
    if (index === -1) {
      throw new Error('Purchase order not found')
    }
    
    dataStore.purchaseOrders.splice(index, 1)
    return { message: 'Purchase order deleted successfully' }
  },
  
  receive: async (id, receivedData) => {
    await sleep(LATENCY)
    
    const po = dataStore.purchaseOrders.find(p => p.id === parseInt(id))
    if (!po) {
      throw new Error('Purchase order not found')
    }
    
    po.status = 'received'
    po.received_date = new Date().toISOString()
    po.items = receivedData.items
    
    // Update product quantities
    receivedData.items.forEach(item => {
      const product = dataStore.products.find(p => p.id === item.product_id)
      if (product) {
        product.quantity += item.received_qty
      }
    })
    
    return po
  },
}

/**
 * Mock API: Suppliers
 */
export const mockSuppliers = {
  getAll: async (params = {}) => {
    await sleep(LATENCY)
    
    let suppliers = [...dataStore.suppliers]
    
    if (params.q) {
      const query = params.q.toLowerCase()
      suppliers = suppliers.filter(s =>
        s.name.toLowerCase().includes(query) ||
        s.code.toLowerCase().includes(query) ||
        s.contact_person.toLowerCase().includes(query)
      )
    }
    
    if (params.status) {
      suppliers = suppliers.filter(s => s.status === params.status)
    }
    
    return suppliers
  },
  
  getById: async (id) => {
    await sleep(LATENCY)
    
    const supplier = dataStore.suppliers.find(s => s.id === parseInt(id))
    if (!supplier) {
      throw new Error('Supplier not found')
    }
    
    return supplier
  },
  
  create: async (data) => {
    await sleep(LATENCY)
    
    const newSupplier = {
      id: getNextId('suppliers'),
      code: `SUP-${String(getNextId('suppliers')).padStart(3, '0')}`,
      ...data,
      status: 'active',
      rating: 0,
      products_supplied: 0,
      created_at: new Date().toISOString(),
    }
    
    dataStore.suppliers.push(newSupplier)
    return newSupplier
  },
  
  update: async (id, data) => {
    await sleep(LATENCY)
    
    const index = dataStore.suppliers.findIndex(s => s.id === parseInt(id))
    if (index === -1) {
      throw new Error('Supplier not found')
    }
    
    dataStore.suppliers[index] = {
      ...dataStore.suppliers[index],
      ...data,
    }
    
    return dataStore.suppliers[index]
  },
  
  delete: async (id) => {
    await sleep(LATENCY)
    
    const index = dataStore.suppliers.findIndex(s => s.id === parseInt(id))
    if (index === -1) {
      throw new Error('Supplier not found')
    }
    
    dataStore.suppliers.splice(index, 1)
    return { message: 'Supplier deleted successfully' }
  },
}

/**
 * Mock API: Users
 */
export const mockUsers = {
  getAll: async (params = {}) => {
    await sleep(LATENCY)
    
    let users = [...dataStore.users]
    
    if (params.q) {
      const query = params.q.toLowerCase()
      users = users.filter(u =>
        u.name.toLowerCase().includes(query) ||
        u.email.toLowerCase().includes(query)
      )
    }
    
    if (params.role) {
      users = users.filter(u => u.role === params.role)
    }
    
    if (params.status) {
      users = users.filter(u => u.status === params.status)
    }
    
    return users
  },
  
  getById: async (id) => {
    await sleep(LATENCY)
    
    const user = dataStore.users.find(u => u.id === parseInt(id))
    if (!user) {
      throw new Error('User not found')
    }
    
    return user
  },
  
  create: async (data) => {
    await sleep(LATENCY)
    
    const exists = dataStore.users.find(u => u.email === data.email)
    if (exists) {
      throw new Error('Email already exists')
    }
    
    const newUser = {
      id: getNextId('users'),
      ...data,
      avatar: null,
      last_login: null,
      created_at: new Date().toISOString(),
    }
    
    dataStore.users.push(newUser)
    return newUser
  },
  
  update: async (id, data) => {
    await sleep(LATENCY)
    
    const index = dataStore.users.findIndex(u => u.id === parseInt(id))
    if (index === -1) {
      throw new Error('User not found')
    }
    
    dataStore.users[index] = {
      ...dataStore.users[index],
      ...data,
    }
    
    return dataStore.users[index]
  },
  
  delete: async (id) => {
    await sleep(LATENCY)
    
    const index = dataStore.users.findIndex(u => u.id === parseInt(id))
    if (index === -1) {
      throw new Error('User not found')
    }
    
    dataStore.users.splice(index, 1)
    return { message: 'User deleted successfully' }
  },
}

/**
 * Mock API: Roles
 */
export const mockRoles = {
  getAll: async () => {
    await sleep(LATENCY)
    return dataStore.roles
  },
  
  getById: async (id) => {
    await sleep(LATENCY)
    
    const role = dataStore.roles.find(r => r.id === parseInt(id))
    if (!role) {
      throw new Error('Role not found')
    }
    
    return role
  },
  
  create: async (data) => {
    await sleep(LATENCY)
    
    const newRole = {
      id: getNextId('roles'),
      ...data,
      user_count: 0,
      created_at: new Date().toISOString(),
    }
    
    dataStore.roles.push(newRole)
    return newRole
  },
  
  update: async (id, data) => {
    await sleep(LATENCY)
    
    const index = dataStore.roles.findIndex(r => r.id === parseInt(id))
    if (index === -1) {
      throw new Error('Role not found')
    }
    
    dataStore.roles[index] = {
      ...dataStore.roles[index],
      ...data,
    }
    
    return dataStore.roles[index]
  },
  
  delete: async (id) => {
    await sleep(LATENCY)
    
    const index = dataStore.roles.findIndex(r => r.id === parseInt(id))
    if (index === -1) {
      throw new Error('Role not found')
    }
    
    dataStore.roles.splice(index, 1)
    return { message: 'Role deleted successfully' }
  },
}

/**
 * Mock API: Activity Logs
 */
export const mockActivityLogs = {
  getAll: async (params = {}) => {
    await sleep(LATENCY)
    
    let logs = [...dataStore.activityLogs]
    
    if (params.user) {
      logs = logs.filter(l => l.user === params.user)
    }
    
    if (params.action) {
      logs = logs.filter(l => l.action === params.action)
    }
    
    if (params.entity) {
      logs = logs.filter(l => l.entity === params.entity)
    }
    
    if (params.limit) {
      logs = logs.slice(0, parseInt(params.limit))
    }
    
    return logs
  },
}

/**
 * Mock API: Dashboard & Reports
 */
export const mockDashboard = {
  getKPIs: async () => {
    await sleep(LATENCY)
    
    const totalProducts = dataStore.products.length
    const totalValue = dataStore.products.reduce((sum, p) => sum + (p.quantity * p.sell_price), 0)
    const lowStock = dataStore.products.filter(p => p.quantity <= p.min_stock).length
    const totalWarehouses = dataStore.warehouses.length
    const totalOrders = dataStore.purchaseOrders.length
    const pendingOrders = dataStore.purchaseOrders.filter(po => po.status === 'pending').length
    
    return {
      totalProducts,
      totalValue,
      lowStock,
      totalWarehouses,
      totalOrders,
      pendingOrders,
    }
  },
  
  getSalesData: async (period = '7d') => {
    await sleep(LATENCY)
    
    // Generate mock sales data
    const days = period === '7d' ? 7 : period === '30d' ? 30 : 90
    const data = []
    
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date()
      date.setDate(date.getDate() - i)
      
      data.push({
        date: date.toISOString().split('T')[0],
        sales: Math.floor(Math.random() * 10000) + 5000,
        orders: Math.floor(Math.random() * 50) + 10,
      })
    }
    
    return data
  },
  
  getStockReport: async () => {
    await sleep(LATENCY)
    
    return {
      byCategory: [
        { category: 'Electronics', count: 6, value: 45000 },
        { category: 'Accessories', count: 4, value: 12000 },
        { category: 'Storage', count: 1, value: 7800 },
        { category: 'Furniture', count: 1, value: 3150 },
      ],
      byWarehouse: dataStore.warehouses.map(w => ({
        id: w.id,
        name: w.name,
        capacity: w.capacity,
        current: w.current_stock,
        utilization: Math.round((w.current_stock / w.capacity) * 100),
      })),
      lowStockProducts: dataStore.products
        .filter(p => p.quantity <= p.min_stock)
        .map(p => ({
          id: p.id,
          name: p.name,
          sku: p.sku,
          current: p.quantity,
          min: p.min_stock,
          status: p.quantity === 0 ? 'critical' : 'low',
        })),
    }
  },
  
  getPurchaseReport: async () => {
    await sleep(LATENCY)
    
    return {
      totalSpent: dataStore.purchaseOrders.reduce((sum, po) => sum + po.total_amount, 0),
      totalOrders: dataStore.purchaseOrders.length,
      bySupplier: dataStore.suppliers.map(s => {
        const orders = dataStore.purchaseOrders.filter(po => po.supplier_id === s.id)
        return {
          id: s.id,
          name: s.name,
          orders: orders.length,
          total: orders.reduce((sum, po) => sum + po.total_amount, 0),
        }
      }),
      byStatus: [
        { status: 'pending', count: dataStore.purchaseOrders.filter(po => po.status === 'pending').length },
        { status: 'in-progress', count: dataStore.purchaseOrders.filter(po => po.status === 'in-progress').length },
        { status: 'received', count: dataStore.purchaseOrders.filter(po => po.status === 'received').length },
      ],
    }
  },
}

export default {
  auth: mockAuth,
  products: mockProducts,
  warehouses: mockWarehouses,
  purchases: mockPurchases,
  suppliers: mockSuppliers,
  users: mockUsers,
  roles: mockRoles,
  activityLogs: mockActivityLogs,
  dashboard: mockDashboard,
}
