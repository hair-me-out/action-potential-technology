import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Plus, Trash2 } from 'lucide-react';

type TaskStatus = 'queued' | 'active' | 'done';
type TaskPriority = 'High' | 'Normal' | 'Low';

interface TaskItem {
  id: string;
  title: string;
  priority: TaskPriority;
  status: TaskStatus;
}

const STORAGE_KEY = 'apt_pulsedesk_tasks_v1';

const INITIAL_TASKS: TaskItem[] = [
  {
    id: 't-1',
    title: 'Prepare iOS 18 privacy manifest for App Store review',
    priority: 'High',
    status: 'active',
  },
  {
    id: 't-2',
    title: 'Optimize WebSocket reconnect backoff on mobile networks',
    priority: 'Normal',
    status: 'queued',
  },
  {
    id: 't-3',
    title: 'Ship automated PDF receipt export for LedgerKit',
    priority: 'High',
    status: 'done',
  },
  {
    id: 't-4',
    title: 'Audit keyboard focus order across account settings',
    priority: 'Low',
    status: 'queued',
  },
];

const COLUMNS: { key: TaskStatus; label: string }[] = [
  { key: 'queued', label: 'Queued' },
  { key: 'active', label: 'In Progress' },
  { key: 'done', label: 'Completed' },
];

export function PulseDeskApp() {
  const [tasks, setTasks] = useState<TaskItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as TaskItem[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage errors in private browsing
    }
    return INITIAL_TASKS;
  });

  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('Normal');
  const [filter, setFilter] = useState<'All' | TaskPriority>('All');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // Ignore quota errors
    }
  }, [tasks]);

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    setTasks((prev) => [
      {
        id: `t-${Date.now()}`,
        title: trimmed,
        priority,
        status: 'queued',
      },
      ...prev,
    ]);
    setTitle('');
  };

  const advanceStatus = (id: string) => {
    setTasks((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const next: TaskStatus =
          item.status === 'queued'
            ? 'active'
            : item.status === 'active'
              ? 'done'
              : 'queued';
        return { ...item, status: next };
      })
    );
  };

  const removeTask = (id: string) => {
    setTasks((prev) => prev.filter((item) => item.id !== id));
  };

  const visibleTasks =
    filter === 'All' ? tasks : tasks.filter((t) => t.priority === filter);

  return (
    <div className="app-shell">
      <div className="app-header-row">
        <div>
          <h3 style={{ margin: '0 0 4px', fontSize: '1.25rem' }}>PulseDesk</h3>
          <p
            style={{
              margin: 0,
              fontSize: '0.92rem',
              color: 'var(--text-secondary)',
            }}
          >
            Local-first sprint and issue board for small engineering teams. Add
            tasks, advance status, and filter by priority.
          </p>
        </div>
        <div className="app-badge-row">
          <span className="badge">Web</span>
          <span className="badge">iOS</span>
          <span className="badge">Local Storage</span>
        </div>
      </div>

      <form
        onSubmit={addTask}
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1fr) 140px auto',
          gap: 10,
        }}
      >
        <input
          type="text"
          className="input-field"
          placeholder="Add a task to the queue"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          aria-label="New task title"
        />
        <select
          className="select-field"
          value={priority}
          onChange={(e) => setPriority(e.target.value as TaskPriority)}
          aria-label="Task priority"
        >
          <option value="High">High priority</option>
          <option value="Normal">Normal priority</option>
          <option value="Low">Low priority</option>
        </select>
        <button type="submit" className="btn btn-primary btn-sm">
          <Plus size={16} />
          Add
        </button>
      </form>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
        }}
      >
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {(['All', 'High', 'Normal', 'Low'] as const).map((level) => (
            <button
              key={level}
              type="button"
              className="btn btn-sm"
              style={{
                background:
                  filter === level
                    ? 'rgba(56, 189, 248, 0.16)'
                    : 'rgba(255, 255, 255, 0.04)',
                borderColor:
                  filter === level
                    ? 'rgba(56, 189, 248, 0.4)'
                    : 'var(--border)',
                color:
                  filter === level
                    ? 'var(--text-primary)'
                    : 'var(--text-secondary)',
              }}
              onClick={() => setFilter(level)}
            >
              {level}
            </button>
          ))}
        </div>
        <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
          {tasks.filter((t) => t.status === 'done').length} of {tasks.length}{' '}
          completed
        </span>
      </div>

      <div className="grid-3">
        {COLUMNS.map((col) => {
          const items = visibleTasks.filter((t) => t.status === col.key);
          return (
            <div
              key={col.key}
              style={{
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border)',
                background: 'rgba(9, 13, 20, 0.55)',
                padding: 14,
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontSize: '0.84rem',
                  fontWeight: 600,
                  color: 'var(--text-secondary)',
                }}
              >
                <span>{col.label}</span>
                <span>{items.length}</span>
              </div>

              {items.length === 0 ? (
                <p
                  style={{
                    margin: '8px 0',
                    fontSize: '0.84rem',
                    color: 'var(--text-muted)',
                  }}
                >
                  No tasks in this column.
                </p>
              ) : (
                items.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      padding: 12,
                      borderRadius: 10,
                      border: '1px solid var(--border)',
                      background: 'var(--bg-card)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 10,
                    }}
                  >
                    <div
                      style={{
                        fontSize: '0.9rem',
                        fontWeight: 500,
                        lineHeight: 1.4,
                      }}
                    >
                      {item.title}
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 8,
                      }}
                    >
                      <span
                        className="badge"
                        style={{
                          color:
                            item.priority === 'High'
                              ? 'var(--coral)'
                              : item.priority === 'Normal'
                                ? 'var(--cyan)'
                                : 'var(--text-muted)',
                        }}
                      >
                        {item.priority}
                      </span>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button
                          type="button"
                          onClick={() => advanceStatus(item.id)}
                          aria-label={`Move ${item.title} to next status`}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 4,
                            padding: '4px 8px',
                            borderRadius: 6,
                            border: '1px solid var(--border)',
                            background: 'rgba(255,255,255,0.04)',
                            color: 'var(--text-secondary)',
                            fontSize: '0.76rem',
                            cursor: 'pointer',
                          }}
                        >
                          {item.status === 'done' ? (
                            <CheckCircle2 size={13} />
                          ) : (
                            <ArrowRight size={13} />
                          )}
                          {item.status === 'queued'
                            ? 'Start'
                            : item.status === 'active'
                              ? 'Finish'
                              : 'Reopen'}
                        </button>
                        <button
                          type="button"
                          onClick={() => removeTask(item.id)}
                          aria-label={`Delete ${item.title}`}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            padding: '4px 6px',
                            borderRadius: 6,
                            border: '1px solid var(--border)',
                            background: 'transparent',
                            color: 'var(--text-muted)',
                            cursor: 'pointer',
                          }}
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
