// frontend/src/app/page.tsx
'use client'

import { useState } from 'react'
import Sidebar from './components/Sidebar'
import CategoryManagement from './components/CategoryManagement'
import SubcategoryManagement from './components/SubcategoryManagement'

export default function Home() {
  const [activePage, setActivePage] = useState<'categories' | 'subcategories'>('categories')

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      
      <main className="flex-1 overflow-auto p-6">
        {activePage === 'categories' ? <CategoryManagement /> : <SubcategoryManagement />}
      </main>
    </div>
  )
}