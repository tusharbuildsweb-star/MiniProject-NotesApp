import { useState } from 'react'
import { useNotes } from '../context/NotesContext'
import TagBadge from './TagBadge'

function formatDate(isoString) {
    const date = new Date(isoString)
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

export default function NoteCard({ note, onClick }) {
    const { togglePin, toggleArchive, moveToTrash, restoreNote, permanentDelete, activeSection } = useNotes()
    const [hovered, setHovered] = useState(false)
    const [confirmDelete, setConfirmDelete] = useState(false)

    const descPreview = note.description.length > 120
        ? note.description.slice(0, 120) + '…'
        : note.description

    const handleAction = (e, fn) => {
        e.stopPropagation()
        fn()
    }

    const handlePermanentDelete = (e) => {
        e.stopPropagation()
        if (confirmDelete) {
            permanentDelete(note.id)
        } else {
            setConfirmDelete(true)
            setTimeout(() => setConfirmDelete(false), 2500)
        }
    }

    return (
        <div
            onClick={() => onClick(note)}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => { setHovered(false); setConfirmDelete(false) }}
            className="note-card-enter"
            style={{
                backgroundColor: 'var(--bg-card)',
                border: `1px solid ${hovered ? 'rgba(139,92,246,0.3)' : 'var(--border-color)'}`,
                borderRadius: '18px',
                padding: '20px',
                cursor: 'pointer',
                transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                position: 'relative',
                transform: hovered ? 'translateY(-4px) scale(1.01)' : 'none',
                boxShadow: hovered ? '0 12px 30px rgba(0,0,0,0.4), 0 0 0 1px rgba(139,92,246,0.1)' : 'none',
            }}
        >
            {/* Pinned indicator */}
            {note.pinned && (
                <div
                    style={{
                        position: 'absolute',
                        top: '16px',
                        right: '16px',
                        color: 'var(--pin-color)',
                        fontSize: '1rem',
                        filter: 'drop-shadow(0 0 4px rgba(251,191,36,0.4))'
                    }}
                >
                    📌
                </div>
            )}

            {/* Title */}
            <h3
                style={{
                    color: 'var(--text-primary)',
                    fontWeight: 700,
                    fontSize: '1rem',
                    lineHeight: 1.4,
                    paddingRight: note.pinned ? '24px' : '0',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                    letterSpacing: '-0.01em'
                }}
            >
                {note.title || 'Untitled'}
            </h3>

            {/* Description */}
            {note.description && (
                <p
                    style={{
                        color: 'var(--text-secondary)',
                        fontSize: '0.85rem',
                        lineHeight: 1.6,
                        flex: 1,
                        opacity: 0.85
                    }}
                >
                    {descPreview}
                </p>
            )}

            {/* Tags */}
            {note.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-1">
                    {note.tags.slice(0, 3).map(tag => (
                        <TagBadge key={tag} tag={tag} />
                    ))}
                    {note.tags.length > 3 && (
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 600, alignSelf: 'center', marginLeft: '2px' }}>
                            +{note.tags.length - 3}
                        </span>
                    )}
                </div>
            )}

            {/* Footer: date + actions */}
            <div
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    borderTop: '1px solid var(--border-color)',
                    paddingTop: '14px',
                    marginTop: '4px',
                }}
            >
                <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 500 }}>
                    {formatDate(note.updatedAt)}
                </span>

                {/* Action icons */}
                <div
                    className="flex items-center gap-1.5"
                    style={{
                        opacity: hovered ? 1 : 0,
                        transform: hovered ? 'translateX(0)' : 'translateX(5px)',
                        transition: 'all 0.3s ease'
                    }}
                >
                    {activeSection === 'trash' ? (
                        <>
                            <ActionBtn
                                title="Restore"
                                style={{ color: '#34d399', backgroundColor: 'rgba(52,211,153,0.1)' }}
                                onClick={e => handleAction(e, () => restoreNote(note.id))}
                                icon={
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
                                        <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                                        <path d="M3 3v5h5" />
                                    </svg>
                                }
                            />
                            <ActionBtn
                                title={confirmDelete ? 'Click to confirm' : 'Delete Forever'}
                                style={{ color: '#f87171', backgroundColor: 'rgba(248,113,113,0.1)' }}
                                onClick={handlePermanentDelete}
                                icon={
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
                                        <polyline points="3 6 5 6 21 6" />
                                        <path d="M19 6l-1 14H6L5 6" />
                                        <path d="M10 11v6M14 11v6" />
                                        <path d="M9 6V4h6v2" />
                                    </svg>
                                }
                            />
                        </>
                    ) : activeSection === 'archived' ? (
                        <>
                            <ActionBtn
                                title="Unarchive"
                                style={{ color: '#34d399', backgroundColor: 'rgba(52,211,153,0.1)' }}
                                onClick={e => handleAction(e, () => toggleArchive(note.id))}
                                icon={
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
                                        <polyline points="21 8 21 21 3 21 3 8" />
                                        <rect x="1" y="3" width="22" height="5" />
                                        <line x1="10" y1="12" x2="14" y2="12" />
                                    </svg>
                                }
                            />
                            <ActionBtn
                                title="Move to Trash"
                                style={{ color: '#f87171', backgroundColor: 'rgba(248,113,113,0.1)' }}
                                onClick={e => handleAction(e, () => moveToTrash(note.id))}
                                icon={
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
                                        <polyline points="3 6 5 6 21 6" />
                                        <path d="M19 6l-1 14H6L5 6" />
                                        <path d="M9 6V4h6v2" />
                                    </svg>
                                }
                            />
                        </>
                    ) : (
                        <>
                            <ActionBtn
                                title={note.pinned ? 'Unpin' : 'Pin'}
                                style={{
                                    color: note.pinned ? 'var(--pin-color)' : 'var(--text-muted)',
                                    backgroundColor: note.pinned ? 'rgba(251,191,36,0.1)' : 'transparent'
                                }}
                                onClick={e => handleAction(e, () => togglePin(note.id))}
                                icon={
                                    <svg viewBox="0 0 24 24" fill={note.pinned ? 'var(--pin-color)' : 'none'} stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
                                        <line x1="12" y1="17" x2="12" y2="22" />
                                        <path d="M5 17h14v-1.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V6h1a2 2 0 0 0 0-4H8a2 2 0 0 0 0 4h1v4.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V17z" />
                                    </svg>
                                }
                            />
                            <ActionBtn
                                title="Archive"
                                style={{ color: 'var(--text-muted)' }}
                                onClick={e => handleAction(e, () => toggleArchive(note.id))}
                                icon={
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
                                        <polyline points="21 8 21 21 3 21 3 8" />
                                        <rect x="1" y="3" width="22" height="5" />
                                        <line x1="10" y1="12" x2="14" y2="12" />
                                    </svg>
                                }
                            />
                            <ActionBtn
                                title="Move to Trash"
                                style={{ color: 'var(--text-muted)' }}
                                onClick={e => handleAction(e, () => moveToTrash(note.id))}
                                icon={
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
                                        <polyline points="3 6 5 6 21 6" />
                                        <path d="M19 6l-1 14H6L5 6" />
                                        <path d="M9 6V4h6v2" />
                                    </svg>
                                }
                            />
                        </>
                    )}
                </div>
            </div>
        </div>
    )
}

function ActionBtn({ onClick, icon, title, style }) {
    return (
        <button
            onClick={onClick}
            title={title}
            style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: 'var(--text-muted)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '28px',
                height: '28px',
                borderRadius: '6px',
                transition: 'all 0.15s ease',
                ...style,
            }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.08)')}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}
        >
            {icon}
        </button>
    )
}
