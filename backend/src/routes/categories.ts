// backend/src/routes/categories.ts
import express from 'express'
import prisma from '../lib/prisma'

const router = express.Router()

// Type guard for Prisma errors
function isPrismaError(error: unknown): error is { code: string; meta?: any } {
  return typeof error === 'object' && error !== null && 'code' in error
}

// GET all categories
router.get('/', async (req, res) => {
  try {
    const categories = await prisma.category.findMany({
      include: {
        subcategories: true
      },
      orderBy: {
        name: 'asc'
      }
    })
    res.json(categories)
  } catch (error) {
    console.error('Error fetching categories:', error)
    res.status(500).json({ error: 'Failed to fetch categories' })
  }
})

// GET single category
router.get('/:id', async (req, res) => {
  try {
    const category = await prisma.category.findUnique({
      where: { id: parseInt(req.params.id) },
      include: { subcategories: true }
    })
    
    if (!category) {
      return res.status(404).json({ error: 'Category not found' })
    }
    
    res.json(category)
  } catch (error) {
    console.error('Error fetching category:', error)
    res.status(500).json({ error: 'Failed to fetch category' })
  }
})

// CREATE category
router.post('/', async (req, res) => {
  try {
    const { name, description } = req.body
    
    if (!name) {
      return res.status(400).json({ error: 'Category name is required' })
    }
    
    const category = await prisma.category.create({
      data: {
        name,
        description: description || ''
      }
    })
    
    res.json(category)
  } catch (error) {
    console.error('Error creating category:', error)
    
    if (isPrismaError(error)) {
      if (error.code === 'P2002') {
        return res.status(400).json({ error: 'Category name already exists' })
      }
    }
    
    res.status(500).json({ error: 'Failed to create category' })
  }
})

// UPDATE category
router.put('/:id', async (req, res) => {
  try {
    const { name, description } = req.body
    
    const category = await prisma.category.update({
      where: { id: parseInt(req.params.id) },
      data: {
        name,
        description: description || ''
      }
    })
    
    res.json(category)
  } catch (error) {
    console.error('Error updating category:', error)
    
    if (isPrismaError(error)) {
      if (error.code === 'P2002') {
        return res.status(400).json({ error: 'Category name already exists' })
      }
      if (error.code === 'P2025') {
        return res.status(404).json({ error: 'Category not found' })
      }
    }
    
    res.status(500).json({ error: 'Failed to update category' })
  }
})

// DELETE category
router.delete('/:id', async (req, res) => {
  try {
    await prisma.category.delete({
      where: { id: parseInt(req.params.id) }
    })
    
    res.json({ message: 'Category deleted successfully' })
  } catch (error) {
    console.error('Error deleting category:', error)
    
    if (isPrismaError(error)) {
      if (error.code === 'P2025') {
        return res.status(404).json({ error: 'Category not found' })
      }
    }
    
    res.status(500).json({ error: 'Failed to delete category' })
  }
})

export default router