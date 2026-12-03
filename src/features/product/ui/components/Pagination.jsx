
import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Pagination = ({ page, setPage, totalPages }) => {
  return (
    <div className="mt-10 flex items-center justify-center gap-4">

      {/* Previous Button */}
      <button
        type="button"
        disabled={page === 1}
        onClick={() => setPage((prev) => prev - 1)}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      {/* Page Text */}
      <span className="text-sm font-medium text-gray-700">
        Page{' '}
        <span className="font-bold text-orange-500">
          {page}
        </span>{' '}
        of {totalPages}
      </span>

      {/* Next Button */}
      <button
        type="button"
        disabled={page >= totalPages || totalPages === 0}
        onClick={() => setPage((prev) => prev + 1)}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

    </div>
  );
};

export default Pagination;
