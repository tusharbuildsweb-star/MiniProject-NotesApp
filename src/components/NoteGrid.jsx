import { useNotes } from '../context/NotesContext'
import NoteCard from './NoteCard'
import EmptyState from './EmptyState'

export default function NoteGrid({ onNoteClick }) {
    const { getFilteredNotes, activeSection, searchQuery, activeTag } = useNotes()
    const notes = getFilteredNotes()

    if (notes.length === 0) {
        const type = searchQuery || activeTag ? 'search' : activeSection
        return <EmptyState type={type} />
    }

    if (activeSection === 'all' || activeSection === 'pinned') {
        const pinned = notes.filter(n => n.pinned)
        const rest = notes.filter(n => !n.pinned)

        return (
            <div
                style={{
                    height: '100%',
                    overflowY: 'auto',
                    padding: '24px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '24px',
                }}
            >
                {pinned.length > 0 && activeSection === 'all' && (
                    <div>
                        <SectionLabel
                            icon="📌"
                            text="Pinned"
                            count={pinned.length}
                            color="#fbbf24"
                        />
                        <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))' }}>
                            {pinned.map(note => (
                                <NoteCard key={note.id} note={note} onClick={onNoteClick} />
                            ))}
                        </div>
                    </div>
                )}

                {rest.length > 0 && (
                    <div>
                        {pinned.length > 0 && activeSection === 'all' && (
                            <SectionLabel icon="📝" text="Others" count={rest.length} />
                        )}
                        <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))' }}>
                            {(activeSection === 'pinned' ? notes : rest).map(note => (
                                <NoteCard key={note.id} note={note} onClick={onNoteClick} />
                            ))}
                        </div>
                    </div>
                )}

                {activeSection === 'pinned' && pinned.length > 0 && rest.length === 0 && (
                    <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))' }}>
                        {notes.map(note => (
                            <NoteCard key={note.id} note={note} onClick={onNoteClick} />
                        ))}
                    </div>
                )}
            </div>
        )
    }

    return (
        <div
            style={{
                height: '100%',
                overflowY: 'auto',
                padding: '24px',
            }}
        >
            <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))' }}>
                {notes.map(note => (
                    <NoteCard key={note.id} note={note} onClick={onNoteClick} />
                ))}
            </div>
        </div>
    )
}

function SectionLabel({ icon, text, count, color }) {
    return (
        <div
            className="flex items-center gap-2"
            style={{ marginBottom: '12px', paddingBottom: '8px', borderBottom: '1px solid var(--border-color)' }}
        >
            <span>{icon}</span>
            <span style={{ color: color || 'var(--text-secondary)', fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                {text}
            </span>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>({count})</span>
        </div>
    )
}
