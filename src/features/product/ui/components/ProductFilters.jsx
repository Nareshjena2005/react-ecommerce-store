import React from 'react'
import { Search, ChevronDown, SlidersHorizontal } from 'lucide-react'
import { useAllCatogry } from '../../hooks/useProductHook'

const ProductFilters = ({search , setSearch ,category,setCategory}) => {
   let {data,isPending,error} = useAllCatogry();
  
  if (isPending) return <h1 className="animate-pulse p-4 text-orange-500">Loading categories...</h1>
  if(error){
    console.log("error in Catogry " , error);
  }
  return (
    <div className="mb-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
      
      {/* Search Box (Left) */}
      <div className="relative w-full sm:max-w-md">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        <input
        value={search}
          type="text"
          onChange={(e)=>setSearch(e.target.value)}
          placeholder="Search for shoes, brands..."
          className="w-full rounded-full border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm text-gray-700 shadow-sm outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
        />
      </div>

      {/* Category Select (Right) */}
      <div className="relative w-full sm:w-64">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
          <SlidersHorizontal className="h-4 w-4 text-gray-400" />
        </div>
        
        <select 
        value={category} onChange={(e)=>setCategory(e.target.value)}
        className="w-full cursor-pointer appearance-none rounded-full border border-gray-200 bg-white py-3 pl-11 pr-10 text-sm font-medium text-gray-700 shadow-sm outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-200">
          <option value="">All Categories</option>
          {data.map((cat) => (
            <option key={cat.slug} value={cat.slug}>
              {cat.name}
            </option>
          ))}
        </select>
        
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4">
          <ChevronDown className="h-4 w-4 text-gray-400" />
        </div>
      </div>

    </div>
  )
}

export default ProductFilters