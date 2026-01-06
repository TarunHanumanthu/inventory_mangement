import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { productsApi } from '../../services/api'
import Card, { CardHeader, CardTitle, CardContent } from '../../components/common/Card'
import Button from '../../components/common/Button'
import Modal, { ModalHeader, ModalBody, ModalFooter } from '../../components/common/Modal'
import Input from '../../components/common/Input'
import Table from '../../components/common/Table'
import Loading from '../../components/common/Loading'
import { PlusIcon, EditIcon, TrashIcon } from '../../components/icons'
import { formatCurrency } from '../../utils/helpers'

export default function ProductVariants() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [variants, setVariants] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [formData, setFormData] = useState({ name: '', sku: '', price: '', stock: '' })

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await productsApi.getById(id)
        setProduct(data)
        setVariants(data.variants || [])
      } catch (error) {
        console.error('Failed to fetch product:', error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchProduct()
  }, [id])

  const handleAddVariant = () => {
    setVariants([...variants, { id: Date.now(), ...formData }])
    setShowModal(false)
    setFormData({ name: '', sku: '', price: '', stock: '' })
  }

  const handleDelete = (variantId) => {
    if (confirm('Delete this variant?')) {
      setVariants(variants.filter(v => v.id !== variantId))
    }
  }

  const columns = [
    { key: 'name', label: 'Variant Name', sortable: true },
    { key: 'sku', label: 'SKU', sortable: true },
    { key: 'price', label: 'Price', sortable: true, render: (item) => formatCurrency(item.price) },
    { key: 'stock', label: 'Stock', sortable: true },
    {
      key: 'actions',
      label: 'Actions',
      render: (item) => (
        <div className="flex space-x-2">
          <button className="text-blue-400 hover:text-blue-300">
            <EditIcon className="w-4 h-4" />
          </button>
          <button onClick={() => handleDelete(item.id)} className="text-red-400 hover:text-red-300">
            <TrashIcon className="w-4 h-4" />
          </button>
        </div>
      )
    }
  ]

  if (isLoading) return <Loading />
  if (!product) return <div className="text-center py-8">Product not found</div>

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Product Variants</h1>
          <p className="text-gray-400 mt-1">{product.name}</p>
        </div>
        <Button onClick={() => setShowModal(true)} leftIcon={<PlusIcon className="w-5 h-5" />}>
          Add Variant
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Variants ({variants.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {variants.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-400">No variants added yet</p>
            </div>
          ) : (
            <Table columns={columns} data={variants} />
          )}
        </CardContent>
      </Card>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)}>
        <ModalHeader>Add Variant</ModalHeader>
        <ModalBody className="space-y-4">
          <Input
            label="Variant Name"
            placeholder="e.g., Large, Red, 500ml"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          <Input
            label="SKU"
            value={formData.sku}
            onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
          />
          <Input
            label="Price"
            type="number"
            step="0.01"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
          />
          <Input
            label="Stock"
            type="number"
            value={formData.stock}
            onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
          />
        </ModalBody>
        <ModalFooter>
          <Button onClick={handleAddVariant}>Add Variant</Button>
          <Button variant="ghost" onClick={() => setShowModal(false)}>Cancel</Button>
        </ModalFooter>
      </Modal>
    </motion.div>
  )
}
