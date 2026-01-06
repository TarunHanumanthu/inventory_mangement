import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { productsApi } from '../../services/api'
import Card from '../../components/common/Card'
import Table from '../../components/common/Table'
import Button from '../../components/common/Button'
import Input from '../../components/common/Input'
import Loading from '../../components/common/Loading'
import Badge from '../../components/common/Badge'
import { PlusIcon, SearchIcon, FilterIcon } from '../../components/icons'
import { formatCurrency } from '../../utils/helpers'

export default function ProductsList() {
  const navigate = useNavigate()
  const [products, setProducts] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async (query = '') => {
    setIsLoading(true)
    try {
      const data = await productsApi.getAll({ q: query })
      setProducts(data)
    } catch (error) {
      console.error('Failed to fetch products:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSearch = (e) => {
    const query = e.target.value
    setSearchQuery(query)
    fetchProducts(query)
  }

  const columns = [
    { header: 'SKU', key: 'sku', sortable: true },
    { header: 'Name', key: 'name', sortable: true },
    { header: 'Category', key: 'category', sortable: true },
    { header: 'Price', key: 'sell_price', sortable: true, render: (val) => formatCurrency(val) },
    { header: 'Stock', key: 'quantity', sortable: true, render: (val, row) => (
      <Badge variant={val <= row.min_stock ? 'danger' : 'success'}>{val}</Badge>
    )},
  ]

  if (isLoading) return <Loading />

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Products</h1>
        <Link to="/products/new">
          <Button leftIcon={<PlusIcon className="w-5 h-5" />}>Add Product</Button>
        </Link>
      </div>

      <Card>
        <div className="flex items-center space-x-4 mb-6">
          <Input
            leftIcon={<SearchIcon className="w-5 h-5" />}
            placeholder="Search products..."
            value={searchQuery}
            onChange={handleSearch}
            className="flex-1"
          />
          <Button variant="ghost" leftIcon={<FilterIcon className="w-5 h-5" />}>Filters</Button>
        </div>

        <Table columns={columns} data={products} onRowClick={(row) => navigate(`/products/${row.id}`)} />
      </Card>
    </motion.div>
  )
}
