import { useState } from 'react'
import { JS_TOPICS, DSA_TOPICS, REACT_TOPICS } from '../../constants/data'

const ALL_TOPICS = [
  ...JS_TOPICS.map(t => ({ title: t, hub: 'js' })),
  ...DSA_TOPICS.map(t => ({ title: t, hub: 'dsa' })),
  ...REACT_TOPICS.map(t => ({ title: t, hub: 'react' })),
]

const INITIAL_COLUMNS = {
  done:       { label: 'Done',        color: '#10b981', items: ALL_TOPICS.slice(0, 8) },
  inprogress: { label: 'In Progress', color: '#00d4ff', items: ALL_TOPICS.slice(8, 11) },
  todo:       { label: 'To Do',       color: '#f59e0b', items: ALL_TOPICS.slice(11, 18) },
  backlog:    { label: 'Backlog',     color: '#5a7a94', items: ALL_TOPICS.slice(18) },
}

const HUB_COLOR = { js: '#f7df1e', dsa: '#a855f7', react: '#61dafb' }

export default function Kanban() {
  const [cols, setCols]     = useState(INITIAL_COLUMNS)
  const [dragging, setDrag] = useState(null)

  const handleDragStart = (colId, idx) => setDrag({ colId, idx })

  const handleDrop = (targetColId) => {
    if (!dragging || dragging.colId === targetColId) return
    const item    = cols[dragging.colId].items[dragging.idx]
    const srcItems = cols[dragging.colId].items.filter((_, i) => i !== dragging.idx)
    setCols(prev => ({
      ...prev,
      [dragging.colId]: { ...prev[dragging.colId], items: srcItems },
      [targetColId]:    { ...prev[targetColId], items: [item, ...prev[targetColId].items] },
    }))
    setDrag(null)
  }

  return (
    <div className="animate-fade-in space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="section-title">Kanban Board</h2>
          <p className="section-sub">Drag topics through your learning pipeline</p>
        </div>
        <div className="text-xs text-text-muted">
          {ALL_TOPICS.length} total topics
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4 items-start">
        {Object.entries(cols).map(([colId, col]) => (
          <div
            key={colId}
            className="bg-bg-tertiary border border-border rounded-xl p-3 min-h-[200px]"
            onDragOver={e => e.preventDefault()}
            onDrop={() => handleDrop(colId)}
          >
            {/* Column header */}
            <div className="flex items-center gap-2 mb-3">
              <div className="w-2 h-2 rounded-full" style={{ background: col.color }} />
              <span className="text-[11px] font-mono font-semibold tracking-widest uppercase text-text-secondary">
                {col.label}
              </span>
              <span className="ml-auto text-[11px] bg-bg-card border border-border px-1.5 py-0.5 rounded-full font-mono text-text-muted">
                {col.items.length}
              </span>
            </div>

            {/* Cards */}
            <div className="space-y-2">
              {col.items.slice(0, 8).map((item, i) => (
                <div
                  key={i}
                  className="kanban-card"
                  draggable
                  onDragStart={() => handleDragStart(colId, i)}
                >
                  <div className="font-medium mb-1.5 leading-snug">{item.title}</div>
                  <div className="flex gap-1">
                    <span className="text-[9px] px-1.5 py-0.5 rounded-full border font-mono"
                      style={{ color: HUB_COLOR[item.hub], borderColor: `${HUB_COLOR[item.hub]}35`, background: `${HUB_COLOR[item.hub]}10` }}>
                      {item.hub.toUpperCase()}
                    </span>
                  </div>
                </div>
              ))}
              {col.items.length > 8 && (
                <div className="text-center text-[11px] text-text-muted py-2 border border-dashed border-border rounded-lg">
                  +{col.items.length - 8} more topics
                </div>
              )}
            </div>

            {/* Drop zone indicator */}
            {dragging && dragging.colId !== colId && (
              <div className="mt-2 border-2 border-dashed border-border-strong rounded-lg p-3 text-center text-xs text-text-muted">
                Drop here
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
