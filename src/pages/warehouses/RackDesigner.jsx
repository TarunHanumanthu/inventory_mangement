import { useState } from 'react'
import { motion } from 'framer-motion'
import Card, { CardHeader, CardTitle, CardContent } from '../../components/common/Card'
import Button from '../../components/common/Button'
import Input from '../../components/common/Input'
import { PlusIcon, SaveIcon } from '../../components/icons'

export default function RackDesigner() {
  const [rows, setRows] = useState(5)
  const [cols, setCols] = useState(8)
  const [rackName, setRackName] = useState('')
  const [selectedCells, setSelectedCells] = useState(new Set())

  const handleCellClick = (row, col) => {
    const cellId = `${row}-${col}`
    const newSelected = new Set(selectedCells)
    if (newSelected.has(cellId)) {
      newSelected.delete(cellId)
    } else {
      newSelected.add(cellId)
    }
    setSelectedCells(newSelected)
  }

  const handleSave = () => {
    const layout = {
      name: rackName,
      rows,
      cols,
      occupied: Array.from(selectedCells)
    }
    console.log('Saving rack layout:', layout)
    alert('Rack layout saved successfully!')
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <h1 className="text-3xl font-bold">Rack Designer</h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader><CardTitle>Configuration</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <Input
              label="Rack Name"
              placeholder="e.g., Rack A1"
              value={rackName}
              onChange={(e) => setRackName(e.target.value)}
            />
            <Input
              label="Rows"
              type="number"
              min="1"
              max="20"
              value={rows}
              onChange={(e) => setRows(parseInt(e.target.value) || 1)}
            />
            <Input
              label="Columns"
              type="number"
              min="1"
              max="20"
              value={cols}
              onChange={(e) => setCols(parseInt(e.target.value) || 1)}
            />
            <div className="space-y-2 pt-4">
              <Button 
                className="w-full" 
                leftIcon={<SaveIcon className="w-5 h-5" />}
                onClick={handleSave}
              >
                Save Layout
              </Button>
              <Button 
                variant="ghost" 
                className="w-full"
                onClick={() => setSelectedCells(new Set())}
              >
                Clear All
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Rack Layout ({selectedCells.size} cells occupied)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-800 p-8 rounded-lg overflow-auto">
              <div 
                className="grid gap-2" 
                style={{ 
                  gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
                  maxWidth: '100%'
                }}
              >
                {Array.from({ length: rows }).map((_, row) =>
                  Array.from({ length: cols }).map((_, col) => {
                    const cellId = `${row}-${col}`
                    const isOccupied = selectedCells.has(cellId)
                    return (
                      <motion.button
                        key={cellId}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleCellClick(row, col)}
                        className={`
                          aspect-square rounded-lg border-2 transition-all
                          ${isOccupied 
                            ? 'bg-neon border-neon shadow-neon' 
                            : 'bg-gray-700 border-gray-600 hover:border-gray-500'
                          }
                        `}
                        title={`Position: ${row}-${col}`}
                      >
                        <div className="text-xs opacity-50">
                          {row}{col}
                        </div>
                      </motion.button>
                    )
                  })
                )}
              </div>
            </div>
            <div className="mt-4 flex items-center space-x-6 text-sm">
              <div className="flex items-center">
                <div className="w-4 h-4 bg-neon rounded mr-2" />
                <span>Occupied ({selectedCells.size})</span>
              </div>
              <div className="flex items-center">
                <div className="w-4 h-4 bg-gray-700 rounded mr-2" />
                <span>Available ({rows * cols - selectedCells.size})</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle>Instructions</CardTitle></CardHeader>
        <CardContent>
          <ul className="space-y-2 text-gray-400">
            <li>• Click on cells to mark them as occupied</li>
            <li>• Adjust rows and columns to design your rack layout</li>
            <li>• Green cells represent occupied positions</li>
            <li>• Gray cells represent available positions</li>
            <li>• Save your layout when finished</li>
          </ul>
        </CardContent>
      </Card>
    </motion.div>
  )
}
