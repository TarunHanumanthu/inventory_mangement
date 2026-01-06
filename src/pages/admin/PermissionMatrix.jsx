import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { rolesApi } from '../../services/api'
import Card, { CardHeader, CardTitle, CardContent } from '../../components/common/Card'
import Loading from '../../components/common/Loading'
import { CheckIcon, XIcon } from '../../components/icons'

const MODULES = ['Products', 'Warehouses', 'Purchases', 'Users', 'Reports', 'Settings']
const PERMISSIONS = ['View', 'Create', 'Edit', 'Delete']

export default function PermissionMatrix() {
  const [roles, setRoles] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchRoles = async () => {
      try {
        const data = await rolesApi.getAll()
        setRoles(data)
      } catch (error) {
        console.error('Failed to fetch roles:', error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchRoles()
  }, [])

  const hasPermission = (role, module, permission) => {
    const permString = `${module.toLowerCase()}.${permission.toLowerCase()}`
    return role.permissions?.includes(permString)
  }

  if (isLoading) return <Loading />

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <h1 className="text-3xl font-bold">Permission Matrix</h1>

      <Card>
        <CardHeader><CardTitle>Roles & Permissions Overview</CardTitle></CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="text-left p-3">Module / Permission</th>
                  {roles.map(role => (
                    <th key={role.id} className="text-center p-3">{role.name}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {MODULES.map(module => (
                  <React.Fragment key={module}>
                    <tr className="border-b border-gray-800">
                      <td className="p-3 font-semibold text-neon" colSpan={roles.length + 1}>{module}</td>
                    </tr>
                    {PERMISSIONS.map(permission => (
                      <tr key={`${module}-${permission}`} className="border-b border-gray-800 hover:bg-gray-800/50">
                        <td className="p-3 pl-8">{permission}</td>
                        {roles.map(role => (
                          <td key={role.id} className="text-center p-3">
                            {hasPermission(role, module, permission) ? (
                              <CheckIcon className="w-5 h-5 text-green-400 mx-auto" />
                            ) : (
                              <XIcon className="w-5 h-5 text-gray-600 mx-auto" />
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
