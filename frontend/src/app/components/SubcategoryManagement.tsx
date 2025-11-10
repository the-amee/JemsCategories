// frontend/src/app/components/SubcategoryManagement.tsx
'use client'

import { useState, useEffect } from 'react'
import axios from 'axios'

interface Category {
  id: number
  name: string
}

interface Subcategory {
  id: number
  name: string
  description: string
  categoryId: number
  category_name: string
  createdAt: string
  updatedAt: string
}

export default function SubcategoryManagement() {
  const [categories, setCategories] = useState<Category[]>([])
  const [subcategories, setSubcategories] = useState<Subcategory[]>([])
  const [newSubcategory, setNewSubcategory] = useState({
    name: '',
    categoryId: '',
    description: ''
  })
  const [editingSubcategory, setEditingSubcategory] = useState<Subcategory | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchCategories()
    fetchSubcategories()
  }, [])

  const fetchCategories = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/categories')
      setCategories(response.data)
    } catch (error) {
      console.error('Error fetching categories:', error)
      setError('Failed to fetch categories')
    }
  }

  const fetchSubcategories = async () => {
    try {
      setLoading(true)
      const response = await axios.get('http://localhost:5000/api/subcategories')
      setSubcategories(response.data)
      setError('')
    } catch (error) {
      console.error('Error fetching subcategories:', error)
      setError('Failed to fetch subcategories')
    } finally {
      setLoading(false)
    }
  }

  const handleCreateSubcategory = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      setLoading(true)
      const response = await axios.post('http://localhost:5000/api/subcategories', newSubcategory)
      setSubcategories([...subcategories, response.data])
      setNewSubcategory({ name: '', categoryId: '', description: '' })
      setError('')
    } catch (error: any) {
      console.error('Error creating subcategory:', error)
      setError(error.response?.data?.error || 'Failed to create subcategory')
    } finally {
      setLoading(false)
    }
  }

  const handleUpdateSubcategory = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingSubcategory) return

    try {
      setLoading(true)
      const response = await axios.put(
        `http://localhost:5000/api/subcategories/${editingSubcategory.id}`,
        editingSubcategory
      )
      setSubcategories(subcategories.map(sub => 
        sub.id === editingSubcategory.id ? response.data : sub
      ))
      setEditingSubcategory(null)
      setError('')
    } catch (error: any) {
      console.error('Error updating subcategory:', error)
      setError(error.response?.data?.error || 'Failed to update subcategory')
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteSubcategory = async (id: number) => {
    if (!confirm('Are you sure you want to delete this subcategory?')) return

    try {
      setLoading(true)
      await axios.delete(`http://localhost:5000/api/subcategories/${id}`)
      setSubcategories(subcategories.filter(sub => sub.id !== id))
      setError('')
    } catch (error: any) {
      console.error('Error deleting subcategory:', error)
      setError(error.response?.data?.error || 'Failed to delete subcategory')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Subcategory Management</h2>
        <button 
          onClick={() => setEditingSubcategory(null)}
          className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
        >
          + New Subcategory
        </button>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Create/Edit Subcategory Card */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            {editingSubcategory ? 'Edit Subcategory' : 'Create New Subcategory'}
          </h3>
          
          <form onSubmit={editingSubcategory ? handleUpdateSubcategory : handleCreateSubcategory} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Subcategory Name
              </label>
              <input
                type="text"
                required
                value={editingSubcategory ? editingSubcategory.name : newSubcategory.name}
                onChange={(e) => editingSubcategory 
                  ? setEditingSubcategory({...editingSubcategory, name: e.target.value})
                  : setNewSubcategory({...newSubcategory, name: e.target.value})
                }
                placeholder="e.g., Engagement Rings, Pendants"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Parent Category
              </label>
              <select
                required
                value={editingSubcategory ? editingSubcategory.categoryId : newSubcategory.categoryId}
                onChange={(e) => editingSubcategory
                  ? setEditingSubcategory({...editingSubcategory, categoryId: parseInt(e.target.value)})
                  : setNewSubcategory({...newSubcategory, categoryId: e.target.value})
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              >
                <option value="">Select a parent category</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <textarea
                value={editingSubcategory ? editingSubcategory.description : newSubcategory.description}
                onChange={(e) => editingSubcategory
                  ? setEditingSubcategory({...editingSubcategory, description: e.target.value})
                  : setNewSubcategory({...newSubcategory, description: e.target.value})
                }
                placeholder="Add a brief description of the subcategory..."
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
            </div>

            <div className="flex gap-2">
              <button
                type="submit"
                disabled={loading}
                className="bg-amber-500 hover:bg-amber-600 disabled:bg-amber-300 text-white px-4 py-2 rounded-md font-medium transition-colors"
              >
                {loading ? 'Saving...' : (editingSubcategory ? 'Update Subcategory' : 'Save Subcategory')}
              </button>
              {editingSubcategory && (
                <button
                  type="button"
                  onClick={() => setEditingSubcategory(null)}
                  className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-md font-medium transition-colors"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Existing Subcategories Card */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Existing Subcategories</h3>
          
          {loading && subcategories.length === 0 ? (
            <div className="text-center py-4">Loading...</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">SUBCATEGORY NAME</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">PARENT CATEGORY</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">DESCRIPTION</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">ACTIONS</th>
                  </tr>
                </thead>
                <tbody>
                  {subcategories.map((subcategory) => (
                    <tr key={subcategory.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4">{subcategory.name}</td>
                      <td className="py-3 px-4">{subcategory.category_name}</td>
                      <td className="py-3 px-4">{subcategory.description}</td>
                      <td className="py-3 px-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() => setEditingSubcategory(subcategory)}
                            className="text-blue-600 hover:text-blue-800 font-medium"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteSubcategory(subcategory.id)}
                            className="text-red-600 hover:text-red-800 font-medium"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}