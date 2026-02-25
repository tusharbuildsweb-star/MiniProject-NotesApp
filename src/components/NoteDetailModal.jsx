import { useEffect } from 'react'
import { useNotes } from '../context/NotesContext'
import TagBadge from './TagBadge'

function formatDate(isoString) {
    return new Date(isoString).toLocaleDateString('en-US', {
        weekday: 'long', month: 'long', day: 'numeric', year: 'numeric',
    })
}

export default function NoteDetailModal({ note, onClose, onEdit }) {
    const { togglePin, toggleArchive, moveToTrash } = useNotes()

    useEffect(() => {
        const handleKey = (e) => { if (e.key === 'Escape') onClose() }
        window.addEventListener('keydown', handleKey)
        return () => window.removeEventListener('keydown', handleKey)
    }, [onClose])

    return (
        <div
            className="modal-backdrop"
            onClick={onClose}
            style={{
                position: 'fixed',
                inset: 0,
                backgroundColor: 'rgba(0,0,0,0.7)',
                backdropFilter: 'blur(12px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 1000,
                padding: '20px',
            }}
        >
            <div
                className="modal-box glass-card"
                onClick={e => e.stopPropagation()}
                style={{
                    borderRadius: '24px',
                    width: '100%',
                    maxWidth: '680px',
                    maxHeight: '85vh',
                    display: 'flex',
                    flexDirection: 'column',
                    boxShadow: '0 40px 100px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.05)',
                    overflow: 'hidden',
                }}
            >
                {/* Actions Bar */}
                <div
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '20px 28px',
                        borderBottom: '1px solid var(--border-color)',
                        backgroundColor: 'rgba(0,0,0,0.1)'
                    }}
                >
                    <div className="flex items-center gap-3">
                        <DetailBtn
                            title={note.pinned ? 'Unpin from universe' : 'Pin to top'}
                            onClick={() => togglePin(note.id)}
                            activeColor={note.pinned ? 'var(--pin-color)' : null}
                            icon={
                                <svg viewBox="0 0 24 24" fill={note.pinned ? 'var(--pin-color)' : 'none'} stroke="currentColor" strokeWidth="2.5" className="w-4.5 h-4.5">
                                    <line x1="12" y1="17" x2="12" y2="22" />
                                    <path d="M5 17h14v-1.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V6h1a2 2 0 0 0 0-4H8a2 2 0 0 0 0 4h1v4.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V17z" />
                                </svg>
                            }
                        />
                        <DetailBtn
                            title={note.archived ? 'Return from archives' : 'Archive for later'}
                            onClick={() => toggleArchive(note.id)}
                            activeColor={note.archived ? 'var(--archive-color)' : null}
                            icon={
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4.5 h-4.5">
                                    <polyline points="21 8 21 21 3 21 3 8" />
                                    <rect x="1" y="3" width="22" height="5" />
                                    <line x1="10" y1="12" x2="14" y2="12" />
                                </svg>
                            }
                        />
                        <DetailBtn
                            title="Move to trash"
                            onClick={() => { moveToTrash(note.id); onClose() }}
                            icon={
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4.5 h-4.5">
                                    <polyline points="3 6 5 6 21 6" />
                                    <path d="M19 6l-1 14H6L5 6" />
                                    <path d="M9 6V4h6v2" />
                                </svg>
                            }
                        />
                    </div>

                    <div className="flex items-center gap-3">
                        <button
                            onClick={onEdit}
                            className="pulse-glow"
                            style={{
                                background: 'rgba(139, 92, 246, 0.15)',
                                border: '1px solid rgba(139, 92, 246, 0.4)',
                                color: 'var(--accent-hover)',
                                borderRadius: '12px',
                                padding: '8px 18px',
                                fontSize: '0.9rem',
                                fontWeight: 800,
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                            }}
                            onMouseEnter={e => {
                                e.currentTarget.style.background = 'rgba(139, 92, 246, 0.25)'
                                e.currentTarget.style.transform = 'scale(1.03)'
                            }}
                            onMouseLeave={e => {
                                e.currentTarget.style.background = 'rgba(139, 92, 246, 0.15)'
                                e.currentTarget.style.transform = 'scale(1)'
                            }}
                        >
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="w-4 h-4">
                                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                            </svg>
                            Edit Content
                        </button>
                        <button
                            onClick={onClose}
                            style={{
                                background: 'rgba(255,255,255,0.06)',
                                border: '1px solid rgba(255,255,255,0.1)',
                                color: 'var(--text-secondary)',
                                borderRadius: '12px',
                                width: '38px',
                                height: '38px',
                                cursor: 'pointer',
                                fontSize: '1.4rem',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                transition: 'all 0.2s'
                            }}
                            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                            onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.06)'}
                        >
                            ×
                        </button>
                    </div>
                </div>

                {/* Content Wrapper */}
                <div
                    style={{
                        overflowY: 'auto',
                        padding: '40px 48px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '24px',
                        flex: 1,
                    }}
                >
                    {/* Header Info */}
                    <div className="flex flex-col gap-3">
                        <h2 style={{
                            color: 'var(--text-primary)',
                            fontWeight: 800,
                            fontSize: '2rem',
                            lineHeight: 1.25,
                            letterSpacing: '-0.04em'
                        }}>
                            {note.title || 'Untitled Thought'}
                        </h2>
                        <div className="flex flex-wrap items-center gap-6">
                            <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4 opacity-70">
                                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                                    <line x1="16" y1="2" x2="16" y2="6" />
                                    <line x1="8" y1="2" x2="8" y2="6" />
                                    <line x1="3" y1="10" x2="21" y2="10" />
                                </svg>
                                {formatDate(note.createdAt)}
                            </span>
                            {note.updatedAt !== note.createdAt && (
                                <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: 500 }}>
                                    Sync'd {new Date(note.updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </span>
                            )}
                            {note.pinned && (
                                <span style={{ color: 'var(--pin-color)', fontSize: '0.85rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}>
                                    <span className="pulse-glow rounded-full px-2">📌 Essential</span>
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Tags */}
                    {note.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 pt-2">
                            {note.tags.map(tag => (
                                <TagBadge key={tag} tag={tag} />
                            ))}
                        </div>
                    )}

                    {/* Separation */}
                    <div
                        style={{
                            height: '2px',
                            background: 'linear-gradient(to right, var(--border-color), transparent)',
                            borderRadius: '2px',
                            margin: '8px 0'
                        }}
                    />

                    {/* Markdown-style Description Rendering */}
                    <div
                        className="note-content"
                        style={{
                            color: 'var(--text-primary)',
                            fontSize: '1.05rem',
                            lineHeight: 1.8,
                            whiteSpace: 'pre-wrap',
                            wordBreak: 'break-word',
                            opacity: 0.95,
                            fontWeight: 400,
                            paddingBottom: '40px'
                        }}
                    >
                        {note.description || (
                            <span style={{ color: 'var(--text-muted)', fontStyle: 'italic', opacity: 0.5 }}>
                                No essence provided for this thought.
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

function DetailBtn({ onClick, icon, title, activeColor }) {
    return (
        <button
            onClick={onClick}
            title={title}
            style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid var(--border-color)',
                color: activeColor || 'var(--text-secondary)',
                borderRadius: '8px',
                width: '34px',
                height: '34px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.15s',
            }}
            onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.1)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.05)')}
        >
            {icon}
        </button>
    )
}
