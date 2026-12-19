
import { getPageRange } from '../utils/getPageRange'

function Pagination({ currentPage, totalPages, onPageChange }) {
  const { current, isFirst, isLast } = getPageRange(
    currentPage,
    totalPages
  )

  return (
    <div>
      <button
        onClick={() => onPageChange(current - 1)}
        disabled={isFirst}
      >
        Назад
      </button>

      <span>
        Сторінка {current} з {totalPages}
      </span>

      <button
        onClick={() => onPageChange(current + 1)}
        disabled={isLast}
      >
        Вперед
      </button>
    </div>
  )
}

export default Pagination
