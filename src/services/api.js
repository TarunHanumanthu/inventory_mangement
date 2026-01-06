import axios from 'axios'
import mockApi from './mockApi'

/**
 * Check if mock mode is enabled
 */
const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true'

/**
 * API base URL
 */
const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000/api'

/**
 * Axios instance
 */
const axiosInstance = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor (add auth token)
axiosInstance.interceptors.request.use(
  config => {
    const token = localStorage.getItem('auth_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  error => Promise.reject(error)
)

// Response interceptor (handle errors)
axiosInstance.interceptors.response.use(
  response => response.data,
  error => {
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token')
      window.location.href = '/auth/login'
    }
    return Promise.reject(error.response?.data || error.message)
  }
)

/**
 * API Service Factory
 * Returns mock API if USE_MOCK is true, otherwise returns real API
 */

/**
 * Auth API
 * 
 * Request/Response shapes:
 * POST /auth/login
 *   Request: { email: string, password: string }
 *   Response: { user: User, token: string }
 * 
 * POST /auth/register
 *   Request: { name: string, email: string, password: string }
 *   Response: { message: string }
 * 
 * POST /auth/logout
 *   Response: { message: string }
 * 
 * GET /auth/me
 *   Response: User
 */
export const authApi = USE_MOCK
  ? mockApi.auth
  : {
      login: data => axiosInstance.post('/auth/login', data),
      register: data => axiosInstance.post('/auth/register', data),
      logout: () => axiosInstance.post('/auth/logout'),
      getCurrentUser: () => axiosInstance.get('/auth/me'),
      forgotPassword: email => axiosInstance.post('/auth/forgot-password', { email }),
      resetPassword: (token, password) => axiosInstance.post('/auth/reset-password', { token, password }),
      verifyEmail: token => axiosInstance.post('/auth/verify-email', { token }),
      enable2FA: () => axiosInstance.post('/auth/2fa/enable'),
      verify2FA: code => axiosInstance.post('/auth/2fa/verify', { code }),
    }

/**
 * Products API
 * 
 * GET /products?q=&category=&low_stock=&sort_by=
 *   Response: Product[]
 * 
 * GET /products/:id
 *   Response: Product
 * 
 * POST /products
 *   Request: { name, sku, category, description, sell_price, cost_price, min_stock }
 *   Response: Product
 * 
 * PUT /products/:id
 *   Request: Partial<Product>
 *   Response: Product
 * 
 * DELETE /products/:id
 *   Response: { message: string }
 * 
 * Product shape:
 * {
 *   id: number,
 *   name: string,
 *   sku: string,
 *   category: string,
 *   description: string,
 *   sell_price: number,
 *   cost_price: number,
 *   quantity: number,
 *   min_stock: number,
 *   images: Array<{ id, file_path, is_primary }>,
 *   variants: Array<{ id, name, value }>,
 *   stocks: Array<{ warehouse_id, warehouse_name, qty }>,
 *   created_at: string,
 *   updated_at: string
 * }
 */
export const productsApi = USE_MOCK
  ? mockApi.products
  : {
      getAll: params => axiosInstance.get('/products', { params }),
      getById: id => axiosInstance.get(`/products/${id}`),
      create: data => axiosInstance.post('/products', data),
      update: (id, data) => axiosInstance.put(`/products/${id}`, data),
      delete: id => axiosInstance.delete(`/products/${id}`),
      uploadImage: (id, file) => {
        const formData = new FormData()
        formData.append('image', file)
        return axiosInstance.post(`/products/${id}/images`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        })
      },
      deleteImage: (productId, imageId) =>
        axiosInstance.delete(`/products/${productId}/images/${imageId}`),
      addVariant: (id, variant) => axiosInstance.post(`/products/${id}/variants`, variant),
      bulkUpload: data => axiosInstance.post('/products/bulk', data),
    }

/**
 * Warehouses API
 * 
 * GET /warehouses?q=&status=
 *   Response: Warehouse[]
 * 
 * GET /warehouses/:id
 *   Response: Warehouse with stocks
 * 
 * Warehouse shape:
 * {
 *   id, name, code, address, city, state, zip, country,
 *   capacity, current_stock, manager, phone, email, status,
 *   racks: Array<{ id, code, capacity, occupied, location }>,
 *   stocks: Array<{ product_id, sku, name, qty, min_stock }>
 * }
 */
export const warehousesApi = USE_MOCK
  ? mockApi.warehouses
  : {
      getAll: params => axiosInstance.get('/warehouses', { params }),
      getById: id => axiosInstance.get(`/warehouses/${id}`),
      create: data => axiosInstance.post('/warehouses', data),
      update: (id, data) => axiosInstance.put(`/warehouses/${id}`, data),
      delete: id => axiosInstance.delete(`/warehouses/${id}`),
      addRack: (warehouseId, data) => axiosInstance.post(`/warehouses/${warehouseId}/racks`, data),
      getTransfers: params => axiosInstance.get('/warehouses/transfers', { params }),
      createTransfer: data => axiosInstance.post('/warehouses/transfers', data),
    }

/**
 * Purchases API
 * 
 * GET /purchases?q=&status=
 *   Response: PurchaseOrder[]
 * 
 * GET /purchases/:id
 *   Response: PurchaseOrder
 * 
 * POST /purchases
 *   Request: { supplier_id, expected_date, notes, items: [{ product_id, qty, price }] }
 *   Response: PurchaseOrder
 * 
 * PurchaseOrder shape:
 * {
 *   id, po_number, supplier_id, supplier_name, order_date, expected_date,
 *   received_date, status, total_amount, notes,
 *   items: Array<{ id, product_id, product_name, sku, qty, price, received_qty }>,
 *   created_by, created_at, updated_at
 * }
 */
export const purchasesApi = USE_MOCK
  ? mockApi.purchases
  : {
      getAll: params => axiosInstance.get('/purchases', { params }),
      getById: id => axiosInstance.get(`/purchases/${id}`),
      create: data => axiosInstance.post('/purchases', data),
      update: (id, data) => axiosInstance.put(`/purchases/${id}`, data),
      delete: id => axiosInstance.delete(`/purchases/${id}`),
      receive: (id, data) => axiosInstance.post(`/purchases/${id}/receive`, data),
    }

/**
 * Suppliers API
 */
export const suppliersApi = USE_MOCK
  ? mockApi.suppliers
  : {
      getAll: params => axiosInstance.get('/suppliers', { params }),
      getById: id => axiosInstance.get(`/suppliers/${id}`),
      create: data => axiosInstance.post('/suppliers', data),
      update: (id, data) => axiosInstance.put(`/suppliers/${id}`, data),
      delete: id => axiosInstance.delete(`/suppliers/${id}`),
    }

/**
 * Users API
 */
export const usersApi = USE_MOCK
  ? mockApi.users
  : {
      getAll: params => axiosInstance.get('/users', { params }),
      getById: id => axiosInstance.get(`/users/${id}`),
      create: data => axiosInstance.post('/users', data),
      update: (id, data) => axiosInstance.put(`/users/${id}`, data),
      delete: id => axiosInstance.delete(`/users/${id}`),
    }

/**
 * Roles API
 */
export const rolesApi = USE_MOCK
  ? mockApi.roles
  : {
      getAll: () => axiosInstance.get('/roles'),
      getById: id => axiosInstance.get(`/roles/${id}`),
      create: data => axiosInstance.post('/roles', data),
      update: (id, data) => axiosInstance.put(`/roles/${id}`, data),
      delete: id => axiosInstance.delete(`/roles/${id}`),
    }

/**
 * Activity Logs API
 */
export const activityLogsApi = USE_MOCK
  ? mockApi.activityLogs
  : {
      getAll: params => axiosInstance.get('/activity-logs', { params }),
    }

/**
 * Dashboard API
 */
export const dashboardApi = USE_MOCK
  ? mockApi.dashboard
  : {
      getKPIs: () => axiosInstance.get('/dashboard/kpis'),
      getSalesData: period => axiosInstance.get('/dashboard/sales', { params: { period } }),
      getStockReport: () => axiosInstance.get('/reports/stock'),
      getPurchaseReport: () => axiosInstance.get('/reports/purchases'),
    }
