// backend/src/routes/subcategories.ts
import express from 'express'
import prisma from '../lib/prisma'

const router = express.Router()

// Type guard for Prisma errors
function isPrismaError(error: unknown): error is { code: string; meta?: any } {
  return typeof error === 'object' && error !== null && 'code' in error
}

// GET all subcategories with category names
router.get('/', async (req, res) => {
  try {
    const subcategories = await prisma.subcategory.findMany({
      include: {
        category: {
          select: {
            name: true
          }
        }
      },
      orderBy: {
        name: 'asc'
      }
    })
    
    // Transform data to include category_name
    const transformedSubcategories = subcategories.map((sub) => ({
      id: sub.id,
      name: sub.name,
      description: sub.description,
      categoryId: sub.categoryId,
      category_name: sub.category.name,
      createdAt: sub.createdAt,
      updatedAt: sub.updatedAt
    }))
    
    res.json(transformedSubcategories)
  } catch (error) {
    console.error('Error fetching subcategories:', error)
    res.status(500).json({ error: 'Failed to fetch subcategories' })
  }
})

// CREATE subcategory
router.post('/', async (req, res) => {
  try {
    const { name, description, categoryId } = req.body
    
    if (!name || !categoryId) {
      return res.status(400).json({ error: 'Subcategory name and category are required' })
    }
    
    const subcategory = await prisma.subcategory.create({
      data: {
        name,
        description: description || '',
        categoryId: parseInt(categoryId)
      },
      include: {
        category: {
          select: {
            name: true
          }
        }
      }
    })
    
    // Transform response
    const transformedSubcategory = {
      id: subcategory.id,
      name: subcategory.name,
      description: subcategory.description,
      categoryId: subcategory.categoryId,
      category_name: subcategory.category.name,
      createdAt: subcategory.createdAt,
      updatedAt: subcategory.updatedAt
    }
    
    res.json(transformedSubcategory)
  } catch (error) {
    console.error('Error creating subcategory:', error)
    
    if (isPrismaError(error)) {
      if (error.code === 'P2002') {
        return res.status(400).json({ error: 'Subcategory name already exists' })
      }
      if (error.code === 'P2003') {
        return res.status(400).json({ error: 'Invalid category ID' })
      }
    }
    
    res.status(500).json({ error: 'Failed to create subcategory' })
  }
})

// UPDATE subcategory
router.put('/:id', async (req, res) => {
  try {
    const { name, description, categoryId } = req.body
    
    const subcategory = await prisma.subcategory.update({
      where: { id: parseInt(req.params.id) },
      data: {
        name,
        description: description || '',
        categoryId: parseInt(categoryId)
      },
      include: {
        category: {
          select: {
            name: true
          }
        }
      }
    })
    
    // Transform response
    const transformedSubcategory = {
      id: subcategory.id,
      name: subcategory.name,
      description: subcategory.description,
      categoryId: subcategory.categoryId,
      category_name: subcategory.category.name,
      createdAt: subcategory.createdAt,
      updatedAt: subcategory.updatedAt
    }
    
    res.json(transformedSubcategory)
  } catch (error) {
    console.error('Error updating subcategory:', error)
    
    if (isPrismaError(error)) {
      if (error.code === 'P2002') {
        return res.status(400).json({ error: 'Subcategory name already exists' })
      }
      if (error.code === 'P2025') {
        return res.status(404).json({ error: 'Subcategory not found' })
      }
    }
    
    res.status(500).json({ error: 'Failed to update subcategory' })
  }
})

// DELETE subcategory
router.delete('/:id', async (req, res) => {
  try {
    await prisma.subcategory.delete({
      where: { id: parseInt(req.params.id) }
    })
    
    res.json({ message: 'Subcategory deleted successfully' })
  } catch (error) {
    console.error('Error deleting subcategory:', error)
    
    if (isPrismaError(error)) {
      if (error.code === 'P2025') {
        return res.status(404).json({ error: 'Subcategory not found' })
      }
    }
    
    res.status(500).json({ error: 'Failed to delete subcategory' })
  }
})

export default router