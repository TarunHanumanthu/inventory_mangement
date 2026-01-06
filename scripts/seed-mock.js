#!/usr/bin/env node

/**
 * Script to seed mock data for development
 * Run: node scripts/seed-mock.js
 */

import { seedData, resetMockData } from '../src/services/mockApi.js'

console.log('🌱 Seeding mock data...')
console.log('')
console.log('📦 Products:', seedData.products.length)
console.log('🏢 Warehouses:', seedData.warehouses.length)
console.log('🚚 Suppliers:', seedData.suppliers.length)
console.log('📋 Purchase Orders:', seedData.purchaseOrders.length)
console.log('👥 Users:', seedData.users.length)
console.log('🔐 Roles:', seedData.roles.length)
console.log('')
console.log('✅ Mock data is ready!')
console.log('💡 Set VITE_USE_MOCK=true in .env to use mock data')
