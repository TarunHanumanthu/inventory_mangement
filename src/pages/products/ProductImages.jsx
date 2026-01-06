import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { productsApi } from '../../services/api'
import Card, { CardHeader, CardTitle, CardContent } from '../../components/common/Card'
import Button from '../../components/common/Button'
import Loading from '../../components/common/Loading'
import { UploadIcon, TrashIcon, ImageIcon } from '../../components/icons'

export default function ProductImages() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [images, setImages] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [isUploading, setIsUploading] = useState(false)

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await productsApi.getById(id)
        setProduct(data)
        setImages(data.images || [])
      } catch (error) {
        console.error('Failed to fetch product:', error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchProduct()
  }, [id])

  const handleUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    setIsUploading(true)
    try {
      const result = await productsApi.uploadImage(id, file)
      setImages([...images, result.url])
    } catch (error) {
      alert('Failed to upload image')
    } finally {
      setIsUploading(false)
    }
  }

  const handleDelete = (imageUrl) => {
    if (confirm('Delete this image?')) {
      setImages(images.filter(img => img !== imageUrl))
    }
  }

  if (isLoading) return <Loading />
  if (!product) return <div className="text-center py-8">Product not found</div>

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Product Images</h1>
          <p className="text-gray-400 mt-1">{product.name}</p>
        </div>
        <label>
          <input type="file" accept="image/*" className="hidden" onChange={handleUpload} />
          <Button as="span" leftIcon={<UploadIcon className="w-5 h-5" />} isLoading={isUploading}>
            Upload Image
          </Button>
        </label>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Image Gallery ({images.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {images.length === 0 ? (
            <div className="text-center py-12">
              <ImageIcon className="w-16 h-16 mx-auto text-gray-600 mb-4" />
              <p className="text-gray-400">No images uploaded yet</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {images.map((img, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="relative group"
                >
                  <img
                    src={img}
                    alt={`Product ${idx + 1}`}
                    className="w-full h-48 object-cover rounded-lg glass-card"
                  />
                  <button
                    onClick={() => handleDelete(img)}
                    className="absolute top-2 right-2 p-2 bg-red-500/80 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <TrashIcon className="w-4 h-4" />
                  </button>
                </motion.div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  )
}
