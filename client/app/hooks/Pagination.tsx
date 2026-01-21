import { PaginationHookProps, PaginationProps } from "../interfaces/type"
import { useState, useMemo } from 'react'



export function usePagination({ data, itemsPerPage = 5, itemName }: PaginationHookProps) {
  const [currentPage, setCurrentPage] = useState(1)

  const paginationData = useMemo(() => {
    const totalPages = Math.ceil(data.length / itemsPerPage)
    const indexOfLastItem = currentPage * itemsPerPage
    const indexOfFirstItem = indexOfLastItem - itemsPerPage
    const currentItems = data.slice(indexOfFirstItem, indexOfLastItem)

    return {
      currentItems,
      totalPages,
      indexOfFirstItem,
      indexOfLastItem,
      totalItems: data.length
    }
  }, [data, currentPage, itemsPerPage])

  const paginate = (pageNumber: number) => setCurrentPage(pageNumber)
  const nextPage = () => setCurrentPage(prev => Math.min(prev + 1, paginationData.totalPages))
  const prevPage = () => setCurrentPage(prev => Math.max(prev - 1, 1))

  const PaginationComponent = () => {
    if (paginationData.totalItems === 0) return null

    return (
      <div className="px-8 py-6 border-t border-slate-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <p className="text-sm text-slate-600">
            Showing <span className="font-semibold text-slate-900">{paginationData.indexOfFirstItem + 1}</span> to{' '}
            <span className="font-semibold text-slate-900">{Math.min(paginationData.indexOfLastItem, paginationData.totalItems)}</span> of{' '}
            <span className="font-semibold text-slate-900">{paginationData.totalItems}</span> {itemName}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={prevPage}
            disabled={currentPage === 1}
            className={`p-2 rounded-xl transition-all duration-200 ${
              currentPage === 1
                ? 'text-slate-300 cursor-not-allowed'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div className="flex items-center gap-1">
            {Array.from({ length: paginationData.totalPages }, (_, i) => i + 1).map((number) => {
              if (
                number === 1 ||
                number === paginationData.totalPages ||
                (number >= currentPage - 1 && number <= currentPage + 1)
              ) {
                return (
                  <button
                    key={number}
                    onClick={() => paginate(number)}
                    className={`min-w-[40px] h-10 px-3 rounded-xl font-semibold transition-all duration-200 ${
                      currentPage === number
                        ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/30'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {number}
                  </button>
                )
              } else if (
                number === currentPage - 2 ||
                number === currentPage + 2
              ) {
                return (
                  <span key={number} className="px-2 text-slate-400">
                    ...
                  </span>
                )
              }
              return null
            })}
          </div>

          <button
            onClick={nextPage}
            disabled={currentPage === paginationData.totalPages}
            className={`p-2 rounded-xl transition-all duration-200 ${
              currentPage === paginationData.totalPages
                ? 'text-slate-300 cursor-not-allowed'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    )
  }

  return {
    currentPage,
    ...paginationData,
    paginate,
    nextPage,
    prevPage,
    PaginationComponent
  }
}

export default function Pagination({
  currentPage,
  totalPages,
  totalItems,
  indexOfFirstItem,
  indexOfLastItem,
  itemName,
  onPageChange,
  onNext,
  onPrev
}: PaginationProps) {
  if (totalItems === 0) return null

  return (
    <div className="px-8 py-6 border-t border-slate-200 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <p className="text-sm text-slate-600">
          Showing <span className="font-semibold text-slate-900">{indexOfFirstItem + 1}</span> to{' '}
          <span className="font-semibold text-slate-900">{Math.min(indexOfLastItem, totalItems)}</span> of{' '}
          <span className="font-semibold text-slate-900">{totalItems}</span> {itemName}
        </p>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={onPrev}
          disabled={currentPage === 1}
          className={`p-2 rounded-xl transition-all duration-200 ${
            currentPage === 1
              ? 'text-slate-300 cursor-not-allowed'
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
          }`}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <div className="flex items-center gap-1">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((number) => {
            if (
              number === 1 ||
              number === totalPages ||
              (number >= currentPage - 1 && number <= currentPage + 1)
            ) {
              return (
                <button
                  key={number}
                  onClick={() => onPageChange(number)}
                  className={`min-w-[40px] h-10 px-3 rounded-xl font-semibold transition-all duration-200 ${
                    currentPage === number
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/30'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {number}
                </button>
              )
            } else if (
              number === currentPage - 2 ||
              number === currentPage + 2
            ) {
              return (
                <span key={number} className="px-2 text-slate-400">
                  ...
                </span>
              )
            }
            return null
          })}
        </div>

        <button
          onClick={onNext}
          disabled={currentPage === totalPages}
          className={`p-2 rounded-xl transition-all duration-200 ${
            currentPage === totalPages
              ? 'text-slate-300 cursor-not-allowed'
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
          }`}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  )
}