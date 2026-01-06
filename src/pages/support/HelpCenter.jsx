import { motion } from 'framer-motion'
import Card, { CardHeader, CardTitle, CardContent } from '../../components/common/Card'
import Input from '../../components/common/Input'
import { SearchIcon, HelpCircleIcon } from '../../components/icons'
import { useState } from 'react'

const faqs = [
  { q: 'How do I add a new product?', a: 'Navigate to Products > Add Product and fill in the required details.' },
  { q: 'How to create a purchase order?', a: 'Go to Purchases > Create PO, select supplier, add items, and submit.' },
  { q: 'How to manage warehouses?', a: 'Use the Warehouses section to add, edit, and manage warehouse locations.' },
  { q: 'How to generate reports?', a: 'Visit the Reports section and select the type of report you need.' },
  { q: 'How to manage user permissions?', a: 'Go to Admin > Roles to configure permissions for different user roles.' }
]

export default function HelpCenter() {
  const [searchQuery, setSearchQuery] = useState('')
  
  const filteredFAQs = faqs.filter(faq =>
    faq.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.a.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <h1 className="text-3xl font-bold">Help Center</h1>

      <Card>
        <CardHeader><CardTitle>Search Help</CardTitle></CardHeader>
        <CardContent>
          <Input
            placeholder="Search for help articles..."
            leftIcon={<SearchIcon className="w-5 h-5" />}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Frequently Asked Questions</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredFAQs.map((faq, index) => (
              <details key={index} className="glass-card p-4 rounded-lg group">
                <summary className="font-semibold cursor-pointer flex items-center">
                  <HelpCircleIcon className="w-5 h-5 mr-2 text-neon" />
                  {faq.q}
                </summary>
                <p className="mt-3 text-gray-400 pl-7">{faq.a}</p>
              </details>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Contact Support</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-2 text-gray-400">
            <p>📧 Email: support@inventoryapp.com</p>
            <p>📞 Phone: +1 (555) 123-4567</p>
            <p>💬 Live Chat: Available Mon-Fri, 9AM-5PM EST</p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
