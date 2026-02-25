import { useState, useEffect, useRef } from 'react'
import { useNotes } from '../context/NotesContext'
import TagBadge from './TagBadge'

export default function NoteModal({ note, onClose }) {
    const { addNote, updateNote } = useNotes()
    const isEdit = !!note

    const [title, setTitle] = useState(note?.title || '')
    const [description, setDescription] = useState(note?.description || '')
    const [tags, setTags] = useState(note?.tags || [])
    const [tagInput, setTagInput] = useState('')
    const [error, setError] = useState('')

    const titleRef = useRef(null)

    useEffect(() => {
        titleRef.current?.focus()
        const handleKey = (e) => {
            if (e.key === 'Escape') onClose()
        }
        window.addEventListener('keydown', handleKey)
        return () => window.removeEventListener('keydown', handleKey)
    }, [onClose])

    const addTag = (raw) => {
        const cleaned = raw.trim().toLowerCase().replace(/\s+/g, '-')
        if (cleaned && !tags.includes(cleaned)) {
            setTags(prev => [...prev, cleaned])
        }
        setTagInput('')
    }

    const handleTagKeyDown = (e) => {
        if ((e.key === 'Enter' || e.key === ',') && tagInput.trim()) {
            e.preventDefault()
            addTag(tagInput)
        }
        if (e.key === 'Backspace' && !tagInput && tags.length > 0) {
            setTags(prev => prev.slice(0, -1))
        }
    }

    const removeTag = (tag) => {
        setTags(prev => prev.filter(t => t !== tag))
    }

    const handleSave = () => {
        if (!title.trim()) {
            setError('A title is required to keep things organized.')
            titleRef.current?.focus()
            return
        }
        if (tagInput.trim()) addTag(tagInput)

        if (isEdit) {
            updateNote(note.id, { title: title.trim(), description: description.trim(), tags })
        } else {
            addNote({ title: title.trim(), description: description.trim(), tags })
        }
        onClose()
    }

    return (
        <div
            className="modal-backdrop"
            onClick={onClose}
            style={{
                position: 'fixed',
                inset: 0,
                backgroundColor: 'rgba(0,0,0,0.75)',
                backdropFilter: 'blur(8px)',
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
                    padding: '36px',
                    width: '100%',
                    maxWidth: '580px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '24px',
                    boxShadow: '0 32px 64px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.05)',
                }}
            >
                {/* Modal Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h2 style={{ color: 'var(--text-primary)', fontWeight: 800, fontSize: '1.25rem', letterSpacing: '-0.02em' }}>
                            {isEdit ? 'Refine Note' : 'Capture Thought'}
                        </h2>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '2px' }}>
                            Every idea counts. Let's make it permanent.
                        </p>
                    </div>
                    <button
                        onClick={onClose}
                        style={{
                            background: 'rgba(255,255,255,0.05)',
                            border: '1px solid rgba(255,255,255,0.1)',
                            color: 'var(--text-secondary)',
                            borderRadius: '12px',
                            width: '36px',
                            height: '36px',
                            cursor: 'pointer',
                            fontSize: '1.2rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            transition: 'all 0.2s',
                        }}
                        onMouseEnter={e => {
                            e.currentTarget.style.background = 'rgba(255,255,255,0.1)'
                            e.currentTarget.style.color = 'var(--text-primary)'
                        }}
                        onMouseLeave={e => {
                            e.currentTarget.style.background = 'rgba(255,255,255,0.05)'
                            e.currentTarget.style.color = 'var(--text-secondary)'
                        }}
                    >
                        ×
                    </button>
                </div>

                {/* Title Input */}
                <div className="flex flex-col gap-2">
                    <label style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                        Headline
                    </label>
                    <input
                        ref={titleRef}
                        value={title}
                        onChange={e => { setTitle(e.target.value); setError('') }}
                        placeholder="Give your note a powerful title..."
                        style={{
                            width: '100%',
                            backgroundColor: 'rgba(0,0,0,0.2)',
                            border: `2px solid ${error ? '#f87171' : 'var(--border-color)'} `,
                            borderRadius: '14px',
                            padding: '14px 18px',
                            color: 'var(--text-primary)',
                            fontSize: '1rem',
                            fontWeight: 600,
                            transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                        }}
                        onFocus={e => {
                            e.target.style.borderColor = 'var(--accent-primary)'
                            e.target.style.boxShadow = '0 0 15px rgba(139, 92, 246, 0.15)'
                        }}
                        onBlur={e => {
                            e.target.style.borderColor = error ? '#f87171' : 'var(--border-color)'
                            e.target.style.boxShadow = 'none'
                        }}
                    />
                    {error && <p style={{ color: '#f87171', fontSize: '0.75rem', fontWeight: 600 }}>{error}</p>}
                </div>

                {/* Description Textarea */}
                <div className="flex flex-col gap-2">
                    <label style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                        The Essence
                    </label>
                    <textarea
                        value={description}
                        onChange={e => setDescription(e.target.value)}
                        placeholder="Unleash your thoughts here..."
                        rows={6}
                        style={{
                            width: '100%',
                            backgroundColor: 'rgba(0,0,0,0.2)',
                            border: '2px solid var(--border-color)',
                            borderRadius: '14px',
                            padding: '14px 18px',
                            color: 'var(--text-primary)',
                            fontSize: '0.95rem',
                            lineHeight: 1.7,
                            resize: 'none',
                            fontFamily: 'Inter, sans-serif',
                            transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                        }}
                        onFocus={e => {
                            e.target.style.borderColor = 'var(--accent-primary)'
                            e.target.style.boxShadow = '0 0 15px rgba(139, 92, 246, 0.15)'
                        }}
                        onBlur={e => {
                            e.target.style.borderColor = 'var(--border-color)'
                            e.target.style.boxShadow = 'none'
                        }}
                    />
                </div>

                {/* Tags UI */}
                <div className="flex flex-col gap-2">
                    <label style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                        Contextual Tags
                    </label>
                    <div
                        style={{
                            backgroundColor: 'rgba(0,0,0,0.2)',
                            border: '2px solid var(--border-color)',
                            borderRadius: '14px',
                            padding: '10px 14px',
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: '8px',
                            alignItems: 'center',
                            minHeight: '52px',
                            cursor: 'text',
                            transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                        }}
                        onClick={() => document.getElementById('tag-input')?.focus()}
                        onFocusCapture={e => e.currentTarget.style.borderColor = 'var(--accent-primary)'}
                        onBlurCapture={e => e.currentTarget.style.borderColor = 'var(--border-color)'}
                    >
                        {tags.map(tag => (
                            <TagBadge key={tag} tag={tag} removable onRemove={removeTag} />
                        ))}
                        <input
                            id="tag-input"
                            value={tagInput}
                            onChange={e => setTagInput(e.target.value)}
                            onKeyDown={handleTagKeyDown}
                            placeholder={tags.length === 0 ? 'Type tag and hit Enter...' : ''}
                            style={{
                                background: 'none',
                                border: 'none',
                                color: 'var(--text-primary)',
                                fontSize: '0.85rem',
                                minWidth: '150px',
                                flex: 1,
                                fontWeight: 500
                            }}
                        />
                    </div>
                </div>

                {/* Summary Footer */}
                <div className="flex items-center justify-between pt-4 mt-2">
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 500 }}>
                        Shift + Enter to save quickly
                    </p>
                    <div className="flex gap-4">
                        <button
                            onClick={onClose}
                            style={{
                                background: 'transparent',
                                border: '1px solid var(--border-color)',
                                color: 'var(--text-secondary)',
                                borderRadius: '14px',
                                padding: '12px 24px',
                                fontSize: '0.9rem',
                                fontWeight: 700,
                                cursor: 'pointer',
                                transition: 'all 0.2s',
                            }}
                            onMouseEnter={e => {
                                e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
                                e.currentTarget.style.color = 'var(--text-primary)'
                            }}
                            onMouseLeave={e => {
                                e.currentTarget.style.background = 'transparent'
                                e.currentTarget.style.color = 'var(--text-secondary)'
                            }}
                        >
                            Discard
                        </button>
                        <button
                            onClick={handleSave}
                            className="pulse-glow"
                            style={{
                                background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
                                border: 'none',
                                color: 'white',
                                borderRadius: '14px',
                                padding: '12px 32px',
                                fontSize: '0.9rem',
                                fontWeight: 700,
                                cursor: 'pointer',
                                transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                                boxShadow: '0 8px 24px rgba(139,92,246,0.3)',
                            }}
                            onMouseEnter={e => {
                                e.currentTarget.style.transform = 'scale(1.03)'
                                e.currentTarget.style.boxShadow = '0 12px 32px rgba(139,92,246,0.45)'
                            }}
                            onMouseLeave={e => {
                                e.currentTarget.style.transform = 'scale(1)'
                                e.currentTarget.style.boxShadow = '0 8px 24px rgba(139,92,246,0.3)'
                            }}
                        >
                            {isEdit ? 'Sync Changes' : 'Preserve Idea'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
