import { generateId } from '../utils/helpers'

/**
 * Generate mock products
 */
export const generateProducts = () => [
  {
    id: 1,
    name: 'Wireless Mouse',
    sku: 'WM-001',
    category: 'Electronics',
    description: 'Ergonomic wireless mouse with 2.4GHz connectivity',
    sell_price: 29.99,
    cost_price: 15.00,
    quantity: 150,
    min_stock: 20,
    images: [
      { id: 1, file_path: '/images/mouse1.jpg', is_primary: true },
      { id: 2, file_path: '/images/mouse2.jpg', is_primary: false },
    ],
    variants: [
      { id: 1, name: 'Color', value: 'Black' },
      { id: 2, name: 'Color', value: 'White' },
    ],
    stocks: [
      { warehouse_id: 1, warehouse_name: 'Main Warehouse', qty: 100 },
      { warehouse_id: 2, warehouse_name: 'West Coast Hub', qty: 50 },
    ],
    created_at: '2024-01-15T10:00:00Z',
    updated_at: '2024-01-15T10:00:00Z',
  },
  {
    id: 2,
    name: 'Mechanical Keyboard',
    sku: 'KB-002',
    category: 'Electronics',
    description: 'RGB mechanical keyboard with blue switches',
    sell_price: 89.99,
    cost_price: 45.00,
    quantity: 75,
    min_stock: 15,
    images: [
      { id: 3, file_path: '/images/keyboard1.jpg', is_primary: true },
    ],
    variants: [
      { id: 3, name: 'Switch Type', value: 'Blue' },
      { id: 4, name: 'Switch Type', value: 'Red' },
    ],
    stocks: [
      { warehouse_id: 1, warehouse_name: 'Main Warehouse', qty: 50 },
      { warehouse_id: 2, warehouse_name: 'West Coast Hub', qty: 25 },
    ],
    created_at: '2024-01-16T11:00:00Z',
    updated_at: '2024-01-16T11:00:00Z',
  },
  {
    id: 3,
    name: 'USB-C Hub',
    sku: 'HUB-003',
    category: 'Accessories',
    description: '7-in-1 USB-C hub with HDMI, USB 3.0, and SD card reader',
    sell_price: 49.99,
    cost_price: 25.00,
    quantity: 200,
    min_stock: 30,
    images: [
      { id: 4, file_path: '/images/hub1.jpg', is_primary: true },
    ],
    variants: [],
    stocks: [
      { warehouse_id: 1, warehouse_name: 'Main Warehouse', qty: 120 },
      { warehouse_id: 2, warehouse_name: 'West Coast Hub', qty: 80 },
    ],
    created_at: '2024-01-17T09:00:00Z',
    updated_at: '2024-01-17T09:00:00Z',
  },
  {
    id: 4,
    name: 'Laptop Stand',
    sku: 'LS-004',
    category: 'Accessories',
    description: 'Adjustable aluminum laptop stand',
    sell_price: 39.99,
    cost_price: 18.00,
    quantity: 8,
    min_stock: 10,
    images: [
      { id: 5, file_path: '/images/stand1.jpg', is_primary: true },
    ],
    variants: [
      { id: 5, name: 'Color', value: 'Silver' },
      { id: 6, name: 'Color', value: 'Space Gray' },
    ],
    stocks: [
      { warehouse_id: 1, warehouse_name: 'Main Warehouse', qty: 5 },
      { warehouse_id: 3, warehouse_name: 'East Coast Depot', qty: 3 },
    ],
    created_at: '2024-01-18T14:00:00Z',
    updated_at: '2024-01-18T14:00:00Z',
  },
  {
    id: 5,
    name: 'Webcam 1080p',
    sku: 'WC-005',
    category: 'Electronics',
    description: 'Full HD 1080p webcam with auto-focus',
    sell_price: 79.99,
    cost_price: 40.00,
    quantity: 45,
    min_stock: 10,
    images: [
      { id: 6, file_path: '/images/webcam1.jpg', is_primary: true },
    ],
    variants: [],
    stocks: [
      { warehouse_id: 1, warehouse_name: 'Main Warehouse', qty: 30 },
      { warehouse_id: 2, warehouse_name: 'West Coast Hub', qty: 15 },
    ],
    created_at: '2024-01-19T10:00:00Z',
    updated_at: '2024-01-19T10:00:00Z',
  },
  {
    id: 6,
    name: 'Monitor 27"',
    sku: 'MON-006',
    category: 'Electronics',
    description: '27-inch 4K IPS monitor with HDR support',
    sell_price: 399.99,
    cost_price: 250.00,
    quantity: 25,
    min_stock: 5,
    images: [
      { id: 7, file_path: '/images/monitor1.jpg', is_primary: true },
    ],
    variants: [],
    stocks: [
      { warehouse_id: 1, warehouse_name: 'Main Warehouse', qty: 15 },
      { warehouse_id: 3, warehouse_name: 'East Coast Depot', qty: 10 },
    ],
    created_at: '2024-01-20T13:00:00Z',
    updated_at: '2024-01-20T13:00:00Z',
  },
  {
    id: 7,
    name: 'Desk Lamp LED',
    sku: 'DL-007',
    category: 'Furniture',
    description: 'Adjustable LED desk lamp with touch control',
    sell_price: 34.99,
    cost_price: 18.00,
    quantity: 90,
    min_stock: 15,
    images: [
      { id: 8, file_path: '/images/lamp1.jpg', is_primary: true },
    ],
    variants: [
      { id: 7, name: 'Color', value: 'White' },
      { id: 8, name: 'Color', value: 'Black' },
    ],
    stocks: [
      { warehouse_id: 1, warehouse_name: 'Main Warehouse', qty: 60 },
      { warehouse_id: 2, warehouse_name: 'West Coast Hub', qty: 30 },
    ],
    created_at: '2024-01-21T09:00:00Z',
    updated_at: '2024-01-21T09:00:00Z',
  },
  {
    id: 8,
    name: 'External SSD 1TB',
    sku: 'SSD-008',
    category: 'Storage',
    description: 'Portable 1TB SSD with USB 3.2 Gen 2',
    sell_price: 129.99,
    cost_price: 75.00,
    quantity: 60,
    min_stock: 10,
    images: [
      { id: 9, file_path: '/images/ssd1.jpg', is_primary: true },
    ],
    variants: [
      { id: 9, name: 'Capacity', value: '1TB' },
      { id: 10, name: 'Capacity', value: '2TB' },
    ],
    stocks: [
      { warehouse_id: 1, warehouse_name: 'Main Warehouse', qty: 40 },
      { warehouse_id: 2, warehouse_name: 'West Coast Hub', qty: 20 },
    ],
    created_at: '2024-01-22T11:00:00Z',
    updated_at: '2024-01-22T11:00:00Z',
  },
  {
    id: 9,
    name: 'Headphone Stand',
    sku: 'HS-009',
    category: 'Accessories',
    description: 'Premium aluminum headphone stand with cable organizer',
    sell_price: 24.99,
    cost_price: 12.00,
    quantity: 3,
    min_stock: 15,
    images: [
      { id: 10, file_path: '/images/hstand1.jpg', is_primary: true },
    ],
    variants: [],
    stocks: [
      { warehouse_id: 1, warehouse_name: 'Main Warehouse', qty: 2 },
      { warehouse_id: 3, warehouse_name: 'East Coast Depot', qty: 1 },
    ],
    created_at: '2024-01-23T10:00:00Z',
    updated_at: '2024-01-23T10:00:00Z',
  },
  {
    id: 10,
    name: 'Wireless Charger',
    sku: 'WCH-010',
    category: 'Accessories',
    description: '15W fast wireless charging pad',
    sell_price: 29.99,
    cost_price: 15.00,
    quantity: 120,
    min_stock: 20,
    images: [
      { id: 11, file_path: '/images/charger1.jpg', is_primary: true },
    ],
    variants: [
      { id: 11, name: 'Color', value: 'Black' },
      { id: 12, name: 'Color', value: 'White' },
    ],
    stocks: [
      { warehouse_id: 1, warehouse_name: 'Main Warehouse', qty: 70 },
      { warehouse_id: 2, warehouse_name: 'West Coast Hub', qty: 50 },
    ],
    created_at: '2024-01-24T12:00:00Z',
    updated_at: '2024-01-24T12:00:00Z',
  },
]

/**
 * Generate mock warehouses
 */
export const generateWarehouses = () => [
  {
    id: 1,
    name: 'Main Warehouse',
    code: 'WH-MAIN',
    address: '123 Industrial Blvd, Los Angeles, CA 90001',
    city: 'Los Angeles',
    state: 'CA',
    zip: '90001',
    country: 'USA',
    capacity: 10000,
    current_stock: 7500,
    manager: 'John Smith',
    phone: '+1 (555) 123-4567',
    email: 'main@warehouse.com',
    status: 'active',
    racks: [
      { id: 1, code: 'A1', capacity: 500, occupied: 450, location: 'Aisle A, Row 1' },
      { id: 2, code: 'A2', capacity: 500, occupied: 350, location: 'Aisle A, Row 2' },
      { id: 3, code: 'B1', capacity: 500, occupied: 480, location: 'Aisle B, Row 1' },
      { id: 4, code: 'B2', capacity: 500, occupied: 420, location: 'Aisle B, Row 2' },
    ],
    created_at: '2024-01-10T08:00:00Z',
    updated_at: '2024-01-10T08:00:00Z',
  },
  {
    id: 2,
    name: 'West Coast Hub',
    code: 'WH-WEST',
    address: '456 Commerce Way, San Francisco, CA 94102',
    city: 'San Francisco',
    state: 'CA',
    zip: '94102',
    country: 'USA',
    capacity: 5000,
    current_stock: 3200,
    manager: 'Sarah Johnson',
    phone: '+1 (555) 234-5678',
    email: 'west@warehouse.com',
    status: 'active',
    racks: [
      { id: 5, code: 'C1', capacity: 300, occupied: 250, location: 'Aisle C, Row 1' },
      { id: 6, code: 'C2', capacity: 300, occupied: 280, location: 'Aisle C, Row 2' },
      { id: 7, code: 'D1', capacity: 300, occupied: 200, location: 'Aisle D, Row 1' },
    ],
    created_at: '2024-01-11T09:00:00Z',
    updated_at: '2024-01-11T09:00:00Z',
  },
  {
    id: 3,
    name: 'East Coast Depot',
    code: 'WH-EAST',
    address: '789 Logistics Dr, New York, NY 10001',
    city: 'New York',
    state: 'NY',
    zip: '10001',
    country: 'USA',
    capacity: 8000,
    current_stock: 4500,
    manager: 'Michael Brown',
    phone: '+1 (555) 345-6789',
    email: 'east@warehouse.com',
    status: 'active',
    racks: [
      { id: 8, code: 'E1', capacity: 400, occupied: 380, location: 'Aisle E, Row 1' },
      { id: 9, code: 'E2', capacity: 400, occupied: 320, location: 'Aisle E, Row 2' },
      { id: 10, code: 'F1', capacity: 400, occupied: 360, location: 'Aisle F, Row 1' },
    ],
    created_at: '2024-01-12T10:00:00Z',
    updated_at: '2024-01-12T10:00:00Z',
  },
]

/**
 * Generate mock suppliers
 */
export const generateSuppliers = () => [
  {
    id: 1,
    name: 'TechSupply Inc',
    code: 'SUP-001',
    contact_person: 'David Lee',
    email: 'david@techsupply.com',
    phone: '+1 (555) 111-2222',
    address: '100 Tech Park, Silicon Valley, CA 94025',
    status: 'active',
    rating: 4.5,
    products_supplied: 15,
    created_at: '2024-01-05T08:00:00Z',
  },
  {
    id: 2,
    name: 'Global Electronics',
    code: 'SUP-002',
    contact_person: 'Emily Chen',
    email: 'emily@globalelectronics.com',
    phone: '+1 (555) 222-3333',
    address: '200 Electronic Ave, Austin, TX 78701',
    status: 'active',
    rating: 4.8,
    products_supplied: 22,
    created_at: '2024-01-06T09:00:00Z',
  },
  {
    id: 3,
    name: 'Office Supplies Co',
    code: 'SUP-003',
    contact_person: 'Robert Wilson',
    email: 'robert@officesupplies.com',
    phone: '+1 (555) 333-4444',
    address: '300 Commerce St, Chicago, IL 60601',
    status: 'active',
    rating: 4.2,
    products_supplied: 8,
    created_at: '2024-01-07T10:00:00Z',
  },
]

/**
 * Generate mock purchase orders
 */
export const generatePurchaseOrders = () => [
  {
    id: 1,
    po_number: 'PO-2024-001',
    supplier_id: 1,
    supplier_name: 'TechSupply Inc',
    order_date: '2024-01-15T10:00:00Z',
    expected_date: '2024-01-25T10:00:00Z',
    received_date: '2024-01-24T14:30:00Z',
    status: 'received',
    total_amount: 4500.00,
    notes: 'Urgent order for restock',
    items: [
      { id: 1, product_id: 1, product_name: 'Wireless Mouse', sku: 'WM-001', qty: 100, price: 15.00, received_qty: 100 },
      { id: 2, product_id: 2, product_name: 'Mechanical Keyboard', sku: 'KB-002', qty: 50, price: 45.00, received_qty: 50 },
    ],
    created_by: 'admin',
    created_at: '2024-01-15T10:00:00Z',
    updated_at: '2024-01-24T14:30:00Z',
  },
  {
    id: 2,
    po_number: 'PO-2024-002',
    supplier_id: 2,
    supplier_name: 'Global Electronics',
    order_date: '2024-01-18T11:00:00Z',
    expected_date: '2024-01-28T10:00:00Z',
    received_date: null,
    status: 'pending',
    total_amount: 7500.00,
    notes: 'New product line',
    items: [
      { id: 3, product_id: 6, product_name: 'Monitor 27"', sku: 'MON-006', qty: 30, price: 250.00, received_qty: 0 },
    ],
    created_by: 'admin',
    created_at: '2024-01-18T11:00:00Z',
    updated_at: '2024-01-18T11:00:00Z',
  },
  {
    id: 3,
    po_number: 'PO-2024-003',
    supplier_id: 1,
    supplier_name: 'TechSupply Inc',
    order_date: '2024-01-20T09:00:00Z',
    expected_date: '2024-02-01T10:00:00Z',
    received_date: null,
    status: 'partial',
    total_amount: 3200.00,
    notes: 'Regular monthly order',
    items: [
      { id: 4, product_id: 3, product_name: 'USB-C Hub', sku: 'HUB-003', qty: 80, price: 25.00, received_qty: 50 },
      { id: 5, product_id: 10, product_name: 'Wireless Charger', sku: 'WCH-010', qty: 60, price: 15.00, received_qty: 0 },
    ],
    created_by: 'admin',
    created_at: '2024-01-20T09:00:00Z',
    updated_at: '2024-01-28T15:00:00Z',
  },
]

/**
 * Generate mock users
 */
export const generateUsers = () => [
  {
    id: 1,
    name: 'Admin User',
    email: 'admin@inventory.com',
    role: 'admin',
    status: 'active',
    phone: '+1 (555) 100-0001',
    avatar: null,
    last_login: '2024-12-06T08:00:00Z',
    created_at: '2024-01-01T00:00:00Z',
  },
  {
    id: 2,
    name: 'John Manager',
    email: 'john@inventory.com',
    role: 'manager',
    status: 'active',
    phone: '+1 (555) 100-0002',
    avatar: null,
    last_login: '2024-12-05T16:30:00Z',
    created_at: '2024-01-02T00:00:00Z',
  },
  {
    id: 3,
    name: 'Sarah Staff',
    email: 'sarah@inventory.com',
    role: 'staff',
    status: 'active',
    phone: '+1 (555) 100-0003',
    avatar: null,
    last_login: '2024-12-06T07:45:00Z',
    created_at: '2024-01-03T00:00:00Z',
  },
  {
    id: 4,
    name: 'Mike Viewer',
    email: 'mike@inventory.com',
    role: 'viewer',
    status: 'active',
    phone: '+1 (555) 100-0004',
    avatar: null,
    last_login: '2024-12-04T12:00:00Z',
    created_at: '2024-01-04T00:00:00Z',
  },
  {
    id: 5,
    name: 'Jane Inactive',
    email: 'jane@inventory.com',
    role: 'staff',
    status: 'inactive',
    phone: '+1 (555) 100-0005',
    avatar: null,
    last_login: '2024-11-20T10:00:00Z',
    created_at: '2024-01-05T00:00:00Z',
  },
]

/**
 * Generate mock roles
 */
export const generateRoles = () => [
  {
    id: 1,
    name: 'Admin',
    description: 'Full system access with all permissions',
    permissions: ['*'],
    user_count: 1,
    created_at: '2024-01-01T00:00:00Z',
  },
  {
    id: 2,
    name: 'Manager',
    description: 'Manage inventory, purchases, and users',
    permissions: [
      'products.view', 'products.create', 'products.edit', 'products.delete',
      'warehouses.view', 'warehouses.create', 'warehouses.edit',
      'purchases.view', 'purchases.create', 'purchases.edit',
      'users.view', 'reports.view'
    ],
    user_count: 1,
    created_at: '2024-01-01T00:00:00Z',
  },
  {
    id: 3,
    name: 'Staff',
    description: 'Basic inventory operations',
    permissions: [
      'products.view', 'products.edit',
      'warehouses.view',
      'purchases.view'
    ],
    user_count: 2,
    created_at: '2024-01-01T00:00:00Z',
  },
  {
    id: 4,
    name: 'Viewer',
    description: 'Read-only access',
    permissions: [
      'products.view',
      'warehouses.view',
      'purchases.view',
      'reports.view'
    ],
    user_count: 1,
    created_at: '2024-01-01T00:00:00Z',
  },
]

/**
 * Generate mock activity logs
 */
export const generateActivityLogs = () => {
  const actions = ['created', 'updated', 'deleted', 'approved', 'rejected']
  const entities = ['product', 'warehouse', 'purchase order', 'user']
  const users = ['Admin User', 'John Manager', 'Sarah Staff']
  
  const logs = []
  for (let i = 1; i <= 50; i++) {
    logs.push({
      id: i,
      user: users[Math.floor(Math.random() * users.length)],
      action: actions[Math.floor(Math.random() * actions.length)],
      entity: entities[Math.floor(Math.random() * entities.length)],
      entity_id: Math.floor(Math.random() * 100) + 1,
      details: 'Lorem ipsum dolor sit amet',
      ip_address: `192.168.1.${Math.floor(Math.random() * 255)}`,
      created_at: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
    })
  }
  return logs.sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
}

/**
 * Generate mock transfers
 */
export const generateTransfers = () => [
  {
    id: 1,
    transfer_number: 'TRF-2024-001',
    from_warehouse_id: 1,
    from_warehouse_name: 'Main Warehouse',
    to_warehouse_id: 2,
    to_warehouse_name: 'West Coast Hub',
    status: 'completed',
    transfer_date: '2024-01-20T10:00:00Z',
    items: [
      { product_id: 1, product_name: 'Wireless Mouse', qty: 50 },
      { product_id: 3, product_name: 'USB-C Hub', qty: 30 },
    ],
    notes: 'Rebalancing stock',
    created_by: 'admin',
    created_at: '2024-01-20T10:00:00Z',
  },
  {
    id: 2,
    transfer_number: 'TRF-2024-002',
    from_warehouse_id: 1,
    from_warehouse_name: 'Main Warehouse',
    to_warehouse_id: 3,
    to_warehouse_name: 'East Coast Depot',
    status: 'in-progress',
    transfer_date: '2024-01-25T14:00:00Z',
    items: [
      { product_id: 6, product_name: 'Monitor 27"', qty: 10 },
    ],
    notes: 'New location setup',
    created_by: 'admin',
    created_at: '2024-01-25T14:00:00Z',
  },
]

/**
 * All seed data
 */
export const seedData = {
  products: generateProducts(),
  warehouses: generateWarehouses(),
  suppliers: generateSuppliers(),
  purchaseOrders: generatePurchaseOrders(),
  users: generateUsers(),
  roles: generateRoles(),
  activityLogs: generateActivityLogs(),
  transfers: generateTransfers(),
}
