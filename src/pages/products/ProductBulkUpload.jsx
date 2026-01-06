import { useState } from 'react'
import { motion } from 'framer-motion'
import { productsApi } from '../../services/api'
import Card, { CardHeader, CardTitle, CardContent } from '../../components/common/Card'
import Button from '../../components/common/Button'
import { UploadIcon, DownloadIcon, CheckIcon, AlertIcon } from '../../components/icons'

export default function ProductBulkUpload() {
  const [file, setFile] = useState(null)
  const [isUploading, setIsUploading] = useState(false)
  const [uploadResult, setUploadResult] = useState(null)

  const handleFileSelect = (e) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile && selectedFile.name.endsWith('.csv')) {
      setFile(selectedFile)
      setUploadResult(null)
    } else {
      alert('Please select a CSV file')
    }
  }

  const handleUpload = async () => {
    if (!file) return

    setIsUploading(true)
    try {
      const result = await productsApi.bulkUpload(file)
      setUploadResult(result)
      setFile(null)
    } catch (error) {
      alert('Bulk upload failed')
    } finally {
      setIsUploading(false)
    }
  }

  const handleDownloadTemplate = () => {
    const csv = 'name,sku,category,description,sell_price,cost_price,min_stock\n' +
      'Sample Product,SKU001,Electronics,Sample description,99.99,50.00,10\n'
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'product-template.csv'
    a.click()
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <h1 className="text-3xl font-bold">Bulk Upload Products</h1>

      <Card>
        <CardHeader><CardTitle>Download Template</CardTitle></CardHeader>
        <CardContent>
          <p className="text-gray-400 mb-4">
            Download the CSV template with the correct format for bulk uploading products.
          </p>
          <Button
            variant="secondary"
            leftIcon={<DownloadIcon className="w-5 h-5" />}
            onClick={handleDownloadTemplate}
          >
            Download CSV Template
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Upload CSV File</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="border-2 border-dashed border-gray-600 rounded-lg p-8 text-center">
            <UploadIcon className="w-12 h-12 mx-auto text-gray-400 mb-4" />
            <p className="text-gray-400 mb-4">
              {file ? file.name : 'Select a CSV file to upload'}
            </p>
            <label>
              <input
                type="file"
                accept=".csv"
                className="hidden"
                onChange={handleFileSelect}
              />
              <Button as="span" variant="secondary">
                Choose File
              </Button>
            </label>
          </div>

          {file && (
            <Button
              onClick={handleUpload}
              isLoading={isUploading}
              leftIcon={<UploadIcon className="w-5 h-5" />}
              className="w-full"
            >
              Upload Products
            </Button>
          )}
        </CardContent>
      </Card>

      {uploadResult && (
        <Card>
          <CardHeader>
            <CardTitle>Upload Results</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-3 text-green-400">
              <CheckIcon className="w-6 h-6" />
              <span className="font-semibold">{uploadResult.success || 0} products uploaded successfully</span>
            </div>
            {uploadResult.errors && uploadResult.errors.length > 0 && (
              <div className="space-y-2">
                <div className="flex items-center space-x-3 text-red-400">
                  <AlertIcon className="w-6 h-6" />
                  <span className="font-semibold">{uploadResult.errors.length} errors</span>
                </div>
                <div className="glass-card p-4 rounded-lg">
                  {uploadResult.errors.map((error, idx) => (
                    <div key={idx} className="text-sm text-gray-400 py-1">
                      Row {error.row}: {error.message}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader><CardTitle>CSV Format Requirements</CardTitle></CardHeader>
        <CardContent>
          <ul className="space-y-2 text-gray-400">
            <li>• Required columns: name, sku, category, sell_price, cost_price, min_stock</li>
            <li>• Optional columns: description</li>
            <li>• SKU must be unique for each product</li>
            <li>• Prices must be positive numbers</li>
            <li>• Min stock must be a positive integer</li>
          </ul>
        </CardContent>
      </Card>
    </motion.div>
  )
}
