// frontend/src/app/components/CategoryManagement.tsx
'use client'

import { useState, useEffect } from 'react'
import axios from 'axios'

interface Category {
  id: number
  name: string
  description: string
  createdAt: string
  updatedAt: string
}

export default function CategoryManagement() {
  const [categories, setCategories] = useState<Category[]>([])
  const [newCategory, setNewCategory] = useState({
    name: '',
    description: ''
  })
  const [editingCategory, setEditingCategory] = useState<Category | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchCategories()
  }, [])

  const fetchCategories = async () => {
    try {
      setLoading(true)
      const response = await axios.get('http://localhost:5000/api/categories')
      setCategories(response.data)
      setError('')
    } catch (error) {
      console.error('Error fetching categories:', error)
      setError('Failed to fetch categories')
    } finally {
      setLoading(false)
    }
  }

  const handleCreateCategory = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      setLoading(true)
      const response = await axios.post('http://localhost:5000/api/categories', newCategory)
      setCategories([...categories, response.data])
      setNewCategory({ name: '', description: '' })
      setError('')
    } catch (error: any) {
      console.error('Error creating category:', error)
      setError(error.response?.data?.error || 'Failed to create category')
    } finally {
      setLoading(false)
    }
  }

  const handleUpdateCategory = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingCategory) return

    try {
      setLoading(true)
      const response = await axios.put(
        `http://localhost:5000/api/categories/${editingCategory.id}`,
        editingCategory
      )
      setCategories(categories.map(cat => 
        cat.id === editingCategory.id ? response.data : cat
      ))
      setEditingCategory(null)
      setError('')
    } catch (error: any) {
      console.error('Error updating category:', error)
      setError(error.response?.data?.error || 'Failed to update category')
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteCategory = async (id: number) => {
    if (!confirm('Are you sure you want to delete this category?')) return

    try {
      setLoading(true)
      await axios.delete(`http://localhost:5000/api/categories/${id}`)
      setCategories(categories.filter(cat => cat.id !== id))
      setError('')
    } catch (error: any) {
      console.error('Error deleting category:', error)
      setError(error.response?.data?.error || 'Failed to delete category')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Category Management</h2>
        <button 
          onClick={() => setEditingCategory(null)}
          className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
        >
          + New Category
        </button>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Create/Edit Category Card */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            {editingCategory ? 'Edit Category' : 'Create New Category'}
          </h3>
          
          <form onSubmit={editingCategory ? handleUpdateCategory : handleCreateCategory} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Category Name
              </label>
              <input
                type="text"
                required
                value={editingCategory ? editingCategory.name : newCategory.name}
                onChange={(e) => editingCategory 
                  ? setEditingCategory({...editingCategory, name: e.target.value})
                  : setNewCategory({...newCategory, name: e.target.value})
                }
                placeholder="e.g., Rings, Necklaces"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <textarea
                value={editingCategory ? editingCategory.description : newCategory.description}
                onChange={(e) => editingCategory
                  ? setEditingCategory({...editingCategory, description: e.target.value})
                  : setNewCategory({...newCategory, description: e.target.value})
                }
                placeholder="Add a brief description of the category..."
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
                {loading ? 'Saving...' : (editingCategory ? 'Update Category' : 'Save Category')}
              </button>
              {editingCategory && (
                <button
                  type="button"
                  onClick={() => setEditingCategory(null)}
                  className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-md font-medium transition-colors"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Existing Categories Card */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Existing Categories</h3>
          
          {loading && categories.length === 0 ? (
            <div className="text-center py-4">Loading...</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">CATEGORY NAME</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">DESCRIPTION</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">ACTIONS</th>
                  </tr>
                </thead>
                <tbody>
                  {categories.map((category) => (
                    <tr key={category.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4">{category.name}</td>
                      <td className="py-3 px-4">{category.description}</td>
                      <td className="py-3 px-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() => setEditingCategory(category)}
                            className="text-blue-600 hover:text-blue-800 font-medium"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteCategory(category.id)}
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