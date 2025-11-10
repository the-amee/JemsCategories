// frontend/src/app/components/Sidebar.tsx
interface SidebarProps {
  activePage: 'categories' | 'subcategories'
  setActivePage: (page: 'categories' | 'subcategories') => void
}

export default function Sidebar({ activePage, setActivePage }: SidebarProps) {
  return (
    <div className="w-64 bg-blue-900 text-white flex flex-col">
      <div className="p-6 border-b border-blue-800">
        <h1 className="text-xl font-bold">Inventory System</h1>
      </div>
      
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          <li>
            <button className="w-full text-left p-3 rounded-lg hover:bg-blue-800 transition-colors">
              Home
            </button>
          </li>
          <li>
            <div className="mb-2">
              <button className="w-full text-left p-3 rounded-lg hover:bg-blue-800 transition-colors font-semibold">
                Stock
              </button>
            </div>
            <ul className="ml-4 space-y-1">
              <li>
                <button 
                  onClick={() => setActivePage('categories')}
                  className={`w-full text-left p-2 rounded-lg transition-colors ${
                    activePage === 'categories' ? 'bg-blue-700' : 'hover:bg-blue-800'
                  }`}
                >
                  Categories
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setActivePage('subcategories')}
                  className={`w-full text-left p-2 rounded-lg transition-colors ${
                    activePage === 'subcategories' ? 'bg-blue-700' : 'hover:bg-blue-800'
                  }`}
                >
                  Subcategories
                </button>
              </li>
            </ul>
          </li>
          <li>
            <button className="w-full text-left p-3 rounded-lg hover:bg-blue-800 transition-colors">
              Orders
            </button>
          </li>
        </ul>
      </nav>
    </div>
  )
}