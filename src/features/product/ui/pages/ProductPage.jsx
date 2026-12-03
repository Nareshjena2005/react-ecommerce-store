
import React, { useEffect } from "react";

import {
  useAllProduct,
  useProductByCategory,
} from "../../hooks/useProductHook";

import ProductSkeleton from "../components/ProductSkeleton";
import ProductCard from "../components/ProductCard";
import ProductFilters from "../components/ProductFilters";
import Pagination from "../components/Pagination";

const ProductPage = () => {
  // All Products + Search + Pagination
  const {
    data,
    isPending,
    error,
    search,
    setSearch,
    page,
    setPage,
  } = useAllProduct();

  // Category Products
  const {
    data: productByCategory,
    category,
    setCategory,
    isPending: categoryPending,
    error: categoryError,
  } = useProductByCategory(page);

  // Reset page when category changes
  useEffect(() => {
    setPage(1);
  }, [category]);

  // Active loading and error states
  const activePending = category ? categoryPending : isPending;
  const activeError = category ? categoryError : error;

  // Select active products
  const activeData = category ? productByCategory : data;

  const activeProducts = activeData?.products ?? [];

  // Calculate total pages
  const total = activeData?.total ?? 0;
  const totalPages = Math.ceil(total / 12);

  // Loading
  if (activePending) {
    return <ProductSkeleton />;
  }

  // Error
  if (activeError) {
    return (
      <p className="p-6 text-center text-red-500">
        Something went wrong: {activeError.message}
      </p>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">

      {/* Search and Category Filters */}
      <ProductFilters
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
      />

      <h1 className="mb-6 text-2xl font-bold text-gray-800">
        Our Products
      </h1>

      {/* Products */}
      {activeProducts.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {activeProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      ) : (
        <p className="py-10 text-center text-gray-500">
          No products found.
        </p>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <Pagination
          page={page}
          setPage={setPage}
          totalPages={totalPages}
        />
      )}

    </div>
  );
};

export default ProductPage;
