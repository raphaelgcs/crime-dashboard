interface PaginationProps {
  page: number
  pageCount: number
  onPageChange: (page: number) => void
}

const buttonClassName =
  'h-9 cursor-pointer rounded-md border border-neutral-300 px-3 hover:bg-neutral-50 disabled:cursor-not-allowed disabled:opacity-40'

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
      <span className="text-neutral-500 tabular-nums">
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
