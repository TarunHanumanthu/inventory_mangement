import { motion } from 'framer-motion'
import Card, { CardHeader, CardTitle, CardContent } from '../../components/common/Card'

export default function AuditArchive() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <h1 className="text-3xl font-bold">Audit Archive</h1>
      <Card>
        <CardHeader><CardTitle>Archived Audit Logs</CardTitle></CardHeader>
        <CardContent>
          <div className="text-center py-12 text-gray-400">
            <p>Audit archive feature coming soon</p>
            <p className="text-sm mt-2">Historical audit logs will be stored here</p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
