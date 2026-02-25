import { useNotes } from '../context/NotesContext'
import TagBadge from './TagBadge'

export default function Header({ onCreateNote }) {
    const { searchQuery, setSearchQuery, getAllTags, activeTag, setActiveTag, activeSection } = useNotes()
    const allTags = getAllTags()

    const sectionTitles = {
        all: 'Your Universe',
        pinned: 'Important Stuff',
        archived: 'The Archives',
        trash: 'The Junkyard',
    }

    return (
        <div
            style={{
                borderBottom: '1px solid var(--border-color)',
                backgroundColor: 'var(--bg-secondary)',
                padding: '24px 32px',
                display: 'flex',
                flexDirection: 'column',
                gap: '20px',
            }}
        >
            {/* Top row: title + search + new note */}
            <div className="flex items-center gap-6">
                <div style={{ minWidth: 'max-content' }}>
                    <h2
                        style={{
                            color: 'var(--text-primary)',
                            fontWeight: 800,
                            fontSize: '1.5rem',
                            letterSpacing: '-0.03em',
                        }}
                    >
                        {sectionTitles[activeSection]}
                    </h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', fontWeight: 500, marginTop: '2px' }}>
                        {activeSection === 'all' ? 'Organize your thoughts beautifully' : `Viewing ${activeSection} notes`}
                    </p>
                </div>

                {/* Search Bar - Glassmorphism Style */}
                <div
                    style={{
                        flex: 1,
                        position: 'relative',
                        maxWidth: '500px',
                        marginLeft: '20px'
                    }}
                >
                    <span
                        style={{
                            position: 'absolute',
                            left: '16px',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            color: 'var(--accent-hover)',
                            display: 'flex',
                            alignItems: 'center',
                            pointerEvents: 'none',
                            opacity: 0.8
                        }}
                    >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-4.5 h-4.5">
                            <circle cx="11" cy="11" r="8" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                    </span>
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                        placeholder="Quick search through everything..."
                        className="glass-card"
                        style={{
                            width: '100%',
                            borderRadius: '14px',
                            padding: '14px 16px 14px 48px',
                            color: 'var(--text-primary)',
                            fontSize: '0.9rem',
                            fontWeight: 500,
                            transition: 'all 0.3s ease',
                            boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1)'
                        }}
                        onFocus={e => {
                            e.target.style.borderColor = 'rgba(139, 92, 246, 0.5)'
                            e.target.style.boxShadow = '0 0 15px rgba(139, 92, 246, 0.15)'
                        }}
                        onBlur={e => {
                            e.target.style.borderColor = 'var(--glass-border)'
                            e.target.style.boxShadow = 'inset 0 2px 4px rgba(0,0,0,0.1)'
                        }}
                    />
                    {searchQuery && (
                        <button
                            onClick={() => setSearchQuery('')}
                            style={{
                                position: 'absolute',
                                right: '12px',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                background: 'rgba(255,255,255,0.08)',
                                border: 'none',
                                color: 'var(--text-secondary)',
                                cursor: 'pointer',
                                fontSize: '1rem',
                                width: '24px',
                                height: '24px',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                transition: 'all 0.2s'
                            }}
                            onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.15)')}
                            onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.08)')}
                        >
                            ×
                        </button>
                    )}
                </div>

                {/* Action Button - Responsive hide/show */}
                <button
                    onClick={onCreateNote}
                    className="pulse-glow"
                    style={{
                        background: 'rgba(139, 92, 246, 0.1)',
                        color: 'var(--accent-hover)',
                        border: '1px solid rgba(139, 92, 246, 0.3)',
                        borderRadius: '12px',
                        padding: '10px 20px',
                        fontSize: '0.85rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        marginLeft: 'auto',
                        whiteSpace: 'nowrap',
                        transition: 'all 0.3s ease',
                    }}
                    onMouseEnter={e => {
                        e.currentTarget.style.background = 'rgba(139, 92, 246, 0.2)'
                        e.currentTarget.style.transform = 'scale(1.02)'
                    }}
                    onMouseLeave={e => {
                        e.currentTarget.style.background = 'rgba(139, 92, 246, 0.1)'
                        e.currentTarget.style.transform = 'scale(1)'
                    }}
                >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="w-4 h-4">
                        <line x1="12" y1="5" x2="12" y2="19" />
                        <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                    Quick Note
                </button>
            </div>

            {/* Tag filter row - refined chips */}
            {allTags.length > 0 && activeSection !== 'trash' && (
                <div className="flex items-center gap-3 pt-2">
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.02em' }}>
                        Exploration
                    </span>
                    <div className="flex items-center gap-2 flex-wrap h-8">
                        {activeTag && (
                            <button
                                onClick={() => setActiveTag(null)}
                                style={{
                                    background: 'rgba(248, 113, 113, 0.1)',
                                    border: '1px solid rgba(248, 113, 113, 0.2)',
                                    color: '#f87171',
                                    borderRadius: '10px',
                                    padding: '2px 10px',
                                    fontSize: '0.75rem',
                                    fontWeight: 600,
                                    cursor: 'pointer',
                                    transition: 'all 0.2s'
                                }}
                            >
                                Clear all tags
                            </button>
                        )}
                        <div className="flex gap-2 items-center">
                            {allTags.map(tag => (
                                <TagBadge key={tag} tag={tag} clickable />
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
