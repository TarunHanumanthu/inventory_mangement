import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { warehousesApi } from '../../services/api'
import Card, { CardHeader, CardTitle, CardContent } from '../../components/common/Card'
import Button from '../../components/common/Button'
import Modal, { ModalHeader, ModalBody, ModalFooter } from '../../components/common/Modal'
import Input from '../../components/common/Input'
import Loading from '../../components/common/Loading'
import Badge from '../../components/common/Badge'
import { PlusIcon, WarehouseIcon } from '../../components/icons'

export default function WarehouseRacks() {
  const { id } = useParams()
  const [warehouse, setWarehouse] = useState(null)
  const [racks, setRacks] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [formData, setFormData] = useState({ name: '', capacity: '' })

  useEffect(() => {
    const fetchWarehouse = async () => {
      try {
        const data = await warehousesApi.getById(id)
        setWarehouse(data)
        setRacks(data.racks || [])
      } catch (error) {
        console.error('Failed to fetch warehouse:', error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchWarehouse()
  }, [id])

  const handleAddRack = async () => {
    try {
      await warehousesApi.addRack(id, formData)
      setRacks([...racks, { id: Date.now(), ...formData, current_stock: 0 }])
      setShowModal(false)
      setFormData({ name: '', capacity: '' })
    } catch (error) {
      alert('Failed to add rack')
    }
  }

  if (isLoading) return <Loading />
  if (!warehouse) return <div className="text-center py-8">Warehouse not found</div>

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Warehouse Racks</h1>
          <p className="text-gray-400 mt-1">{warehouse.name}</p>
        </div>
        <Button onClick={() => setShowModal(true)} leftIcon={<PlusIcon className="w-5 h-5" />}>
          Add Rack
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {racks.map((rack) => {
          const utilization = (rack.current_stock / rack.capacity) * 100
          return (
            <Card key={rack.id} hover>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center">
                    <WarehouseIcon className="w-5 h-5 mr-2 text-neon" />
                    {rack.name}
                  </CardTitle>
                  <Badge variant={utilization > 90 ? 'danger' : utilization > 70 ? 'warning' : 'success'}>
                    {utilization.toFixed(0)}%
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-400">Stock</span>
                      <span>{rack.current_stock} / {rack.capacity}</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-3">
                      <div
                        className={`h-3 rounded-full ${utilization > 90 ? 'bg-red-500' : utilization > 70 ? 'bg-yellow-500' : 'bg-neon'}`}
                        style={{ width: `${utilization}%` }}
                      />
                    </div>
                  </div>
                  <div className="pt-2">
                    <div className="text-sm text-gray-400">Available Space</div>
                    <div className="text-2xl font-bold text-neon">{rack.capacity - rack.current_stock}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {racks.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <WarehouseIcon className="w-16 h-16 mx-auto text-gray-600 mb-4" />
            <p className="text-gray-400">No racks added yet</p>
          </CardContent>
        </Card>
      )}

      <Modal isOpen={showModal} onClose={() => setShowModal(false)}>
        <ModalHeader>Add New Rack</ModalHeader>
        <ModalBody className="space-y-4">
          <Input
            label="Rack Name"
            placeholder="e.g., Rack A1"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          <Input
            label="Capacity"
            type="number"
            placeholder="Maximum capacity"
            value={formData.capacity}
            onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
          />
        </ModalBody>
        <ModalFooter>
          <Button onClick={handleAddRack}>Add Rack</Button>
          <Button variant="ghost" onClick={() => setShowModal(false)}>Cancel</Button>
        </ModalFooter>
      </Modal>
    </motion.div>
  )
}
