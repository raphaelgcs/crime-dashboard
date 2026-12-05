interface PaginationProps {
  page: number
  pageCount: number
  onPageChange: (page: number) => void
}

const buttonClassName =
  'h-9 cursor-pointer rounded-md border border-slate-300 bg-white px-3 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800'

export function Pagination({ page, pageCount, onPageChange }: PaginationProps) {
  return (
    <div className="flex items-center justify-between text-sm">
      <button
        type="button"
        disabled={page === 1}
        onClick={() => onPageChange(page - 1)}
        className={buttonClassName}
      >
        Previous
      </button>
      <span className="text-slate-500 dark:text-slate-400 tabular-nums">
        Page {page} of {pageCount}
      </span>
      <button
        type="button"
        disabled={page === pageCount}
        onClick={() => onPageChange(page + 1)}
        className={buttonClassName}
      >
        Next
      </button>
    </div>
  )
}
