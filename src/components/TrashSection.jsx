import { useNotes } from '../context/NotesContext'
import NoteGrid from './NoteGrid'
import EmptyState from './EmptyState'

export default function TrashSection() {
    const { getFilteredNotes, emptyTrash, getCounts } = useNotes()
    const notes = getFilteredNotes()
    const count = getCounts().trash

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
            {count > 0 && (
                <div
                    style={{
                        padding: '12px 24px',
                        backgroundColor: 'rgba(248, 113, 113, 0.06)',
                        borderBottom: '1px solid rgba(248,113,113,0.2)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                    }}
                >
                    <p style={{ color: '#f87171', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                            <circle cx="12" cy="12" r="10" />
                            <line x1="12" y1="8" x2="12" y2="12" />
                            <line x1="12" y1="16" x2="12.01" y2="16" />
                        </svg>
                        Notes in trash will not be permanently deleted unless you choose to.
                    </p>
                    <button
                        onClick={emptyTrash}
                        style={{
                            background: 'rgba(248,113,113,0.12)',
                            border: '1px solid rgba(248,113,113,0.3)',
                            color: '#f87171',
                            borderRadius: '8px',
                            padding: '6px 14px',
                            fontSize: '0.78rem',
                            fontWeight: 600,
                            cursor: 'pointer',
                            whiteSpace: 'nowrap',
                            transition: 'background 0.15s',
                        }}
                        onMouseEnter={e => (e.currentTarget.style.background = 'rgba(248,113,113,0.2)')}
                        onMouseLeave={e => (e.currentTarget.style.background = 'rgba(248,113,113,0.12)')}
                    >
                        Empty Trash
                    </button>
                </div>
            )}
            <div style={{ flex: 1, overflow: 'hidden' }}>
                {notes.length === 0 ? (
                    <EmptyState type="trash" />
                ) : (
                    <NoteGrid onNoteClick={() => { }} />
                )}
            </div>
        </div>
    )
}
