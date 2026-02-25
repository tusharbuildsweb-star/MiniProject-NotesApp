import { useNotes } from '../context/NotesContext'

export default function TagBadge({ tag, clickable = false, removable = false, onRemove }) {
    const { activeTag, setActiveTag } = useNotes()
    const isActive = clickable && activeTag === tag

    const handleClick = () => {
        if (!clickable) return
        setActiveTag(isActive ? null : tag)
    }

    return (
        <span
            onClick={handleClick}
            style={{
                backgroundColor: isActive ? 'var(--accent-primary)' : 'rgba(139, 92, 246, 0.08)',
                color: isActive ? 'white' : 'var(--tag-color)',
                border: `1px solid ${isActive ? 'rgba(255,255,255,0.2)' : 'rgba(139, 92, 246, 0.25)'}`,
                borderRadius: '10px',
                padding: '4px 12px',
                fontSize: '0.75rem',
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                cursor: clickable ? 'pointer' : 'default',
                transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                userSelect: 'none',
                whiteSpace: 'nowrap',
                boxShadow: isActive ? '0 4px 12px rgba(139, 92, 246, 0.3)' : 'none',
                letterSpacing: '0.01em'
            }}
            onMouseEnter={e => {
                if (clickable && !isActive) {
                    e.currentTarget.style.backgroundColor = 'rgba(139, 92, 246, 0.15)'
                    e.currentTarget.style.transform = 'translateY(-1px)'
                }
            }}
            onMouseLeave={e => {
                if (clickable && !isActive) {
                    e.currentTarget.style.backgroundColor = 'rgba(139, 92, 246, 0.08)'
                    e.currentTarget.style.transform = 'translateY(0)'
                }
            }}
        >
            <span style={{ opacity: 0.6, fontSize: '0.7rem' }}>#</span>
            {tag}
            {removable && (
                <button
                    onClick={e => { e.stopPropagation(); onRemove?.(tag) }}
                    style={{
                        background: 'rgba(255,255,255,0.1)',
                        border: 'none',
                        color: 'inherit',
                        cursor: 'pointer',
                        padding: '2px',
                        width: '16px',
                        height: '16px',
                        borderRadius: '4px',
                        fontSize: '1rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 0.2s'
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(248, 113, 113, 0.3)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                >
                    ×
                </button>
            )}
        </span>
    )
}
