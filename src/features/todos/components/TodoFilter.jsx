import { Button } from '@/components/Button';
import { formatTaskCount } from '@/utils/formatters';

const FILTERS = ['all', 'active', 'completed'];

export function TodoFilter({ currentFilter, onChangeFilter, remainingCount }) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '16px',
      }}
    >
      <span style={{ fontSize: '14px', color: '#6b7280' }}>
        {formatTaskCount(remainingCount)}
      </span>
      <div style={{ display: 'flex', gap: '6px' }}>
        {FILTERS.map((filter) => (
          <Button
            key={filter}
            variant={currentFilter === filter ? 'primary' : 'secondary'}
            onClick={() => onChangeFilter(filter)}
            style={{ textTransform: 'capitalize', padding: '6px 12px' }}
          >
            {filter}
          </Button>
        ))}
      </div>
    </div>
  );
}