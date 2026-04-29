type Filter = 'all' | 'high' | 'medium' | 'low'

type Props = {
  filter: Filter
  onSetFilter: (filter: Filter) => void
}

export default function FilterBar({
  filter,
  onSetFilter,
}: Props) {
  return (
    <div className="filterBar">
      <div className="filters" role="tablist" aria-label="Task filter">
        <button
          type="button"
          className={filter === 'all' ? 'chip chipActive' : 'chip'}
          onClick={() => onSetFilter('all')}
        >
          All
        </button>
        <button
          type="button"
          className={filter === 'high' ? 'chip chipActive' : 'chip'}
          onClick={() => onSetFilter('high')}
        >
          High
        </button>
        <button
          type="button"
          className={filter === 'medium' ? 'chip chipActive' : 'chip'}
          onClick={() => onSetFilter('medium')}
        >
          Medium
        </button>
        <button
          type="button"
          className={filter === 'low' ? 'chip chipActive' : 'chip'}
          onClick={() => onSetFilter('low')}
        >
          Low
        </button>
      </div>
    </div>
  )
}
