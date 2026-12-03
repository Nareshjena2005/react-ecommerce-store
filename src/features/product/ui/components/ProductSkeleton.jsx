import React from 'react'

const ProductSkeleton = () => {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      {/* Heading skeleton */}
      <div className="mb-6 h-7 w-48 animate-pulse rounded bg-gray-200" />

      {/* Grid of card skeletons */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="animate-pulse overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm"
          >
            {/* Image placeholder */}
            <div className="h-48 w-full bg-gray-200" />

            {/* Body */}
            <div className="space-y-3 p-4">
              <div className="h-4 w-3/4 rounded bg-gray-200" />
              <div className="h-3 w-1/2 rounded bg-gray-200" />
              <div className="flex items-center justify-between pt-2">
                <div className="h-5 w-16 rounded bg-gray-200" />
                <div className="h-8 w-20 rounded-full bg-gray-200" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ProductSkeleton