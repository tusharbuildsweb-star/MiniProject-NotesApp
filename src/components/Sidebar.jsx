import { useNotes } from '../context/NotesContext'

const NAV_ITEMS = [
    {
        key: 'all',
        label: 'All Notes',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
                <polyline points="10 9 9 9 8 9" />
            </svg>
        ),
    },
    {
        key: 'pinned',
        label: 'Pinned',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                <line x1="12" y1="17" x2="12" y2="22" />
                <path d="M5 17h14v-1.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V6h1a2 2 0 0 0 0-4H8a2 2 0 0 0 0 4h1v4.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V17z" />
            </svg>
        ),
    },
    {
        key: 'archived',
        label: 'Archived',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                <polyline points="21 8 21 21 3 21 3 8" />
                <rect x="1" y="3" width="22" height="5" />
                <line x1="10" y1="12" x2="14" y2="12" />
            </svg>
        ),
    },
    {
        key: 'trash',
        label: 'Trash',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                <polyline points="3 6 5 6 21 6" />
                <path d="M19 6l-1 14H6L5 6" />
                <path d="M10 11v6M14 11v6" />
                <path d="M9 6V4h6v2" />
            </svg>
        ),
    },
]

export default function Sidebar({ onCreateNote }) {
    const { activeSection, setActiveSection, getCounts, setActiveTag, setSearchQuery } = useNotes()
    const counts = getCounts()

    const handleNav = (key) => {
        setActiveSection(key)
        setActiveTag(null)
        setSearchQuery('')
    }

    const colorMap = {
        all: '#8b5cf6',
        pinned: '#fbbf24',
        archived: '#34d399',
        trash: '#f87171',
    }

    return (
        <aside
            style={{
                backgroundColor: 'var(--bg-sidebar)',
                borderRight: '1px solid var(--border-color)',
                width: '280px',
                minWidth: '280px',
                paddingTop: '40px',
                paddingLeft: '28px',
                paddingRight: '24px'
            }}
            className="flex flex-col h-full pb-6 gap-6"
        >
            {/* Logo Section */}
            <div className="flex items-center gap-4 mb-4">
                <div
                    style={{
                        background: 'linear-gradient(135deg, #8b5cf6, #c4b5fd)',
                        boxShadow: '0 4px 15px rgba(139, 92, 246, 0.4)',
                        border: '1px solid rgba(255,255,255,0.1)'
                    }}
                    className="w-11 h-11 rounded-2xl flex items-center justify-center float-animation"
                >
                    <svg viewBox="0 0 24 24" fill="white" className="w-6 h-6">
                        <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" />
                    </svg>
                </div>
                <div>
                    <h1 style={{ color: 'var(--text-primary)', fontWeight: 800, fontSize: '1.25rem', letterSpacing: '-0.03em' }}>
                        NoteFlow
                    </h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 500 }}>Smart Workspace</p>
                </div>
            </div>

            {/* New Note Button */}
            <button
                onClick={onCreateNote}
                style={{
                    background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
                    boxShadow: '0 8px 20px rgba(139, 92, 246, 0.3)',
                    color: 'white',
                    fontWeight: 700,
                    fontSize: '0.9rem',
                    borderRadius: '14px',
                    padding: '14px 16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                    border: '1px solid rgba(255,255,255,0.1)',
                    cursor: 'pointer',
                    marginBottom: '16px',
                    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                    width: '100%',
                }}
                onMouseEnter={e => {
                    e.currentTarget.style.transform = 'translateY(-2px)'
                    e.currentTarget.style.boxShadow = '0 12px 25px rgba(139, 92, 246, 0.45)'
                }}
                onMouseLeave={e => {
                    e.currentTarget.style.transform = 'translateY(0)'
                    e.currentTarget.style.boxShadow = '0 8px 20px rgba(139, 92, 246, 0.3)'
                }}
            >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="w-4 h-4">
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                Write Note
            </button>

            {/* Navigation */}
            <nav className="flex flex-col gap-2">
                {NAV_ITEMS.map(item => {
                    const isActive = activeSection === item.key
                    return (
                        <button
                            key={item.key}
                            onClick={() => handleNav(item.key)}
                            style={{
                                backgroundColor: isActive ? 'rgba(139, 92, 246, 0.12)' : 'transparent',
                                color: isActive ? colorMap[item.key] : 'var(--text-secondary)',
                                borderRadius: '12px',
                                padding: '12px 14px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                border: isActive ? `1px solid ${colorMap[item.key]}40` : '1px solid transparent',
                                cursor: 'pointer',
                                transition: 'all 0.2s ease',
                                fontWeight: isActive ? 700 : 500,
                                fontSize: '0.9rem',
                            }}
                            onMouseEnter={e => {
                                if (!isActive) {
                                    e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.04)'
                                    e.currentTarget.style.color = 'var(--text-primary)'
                                }
                            }}
                            onMouseLeave={e => {
                                if (!isActive) {
                                    e.currentTarget.style.backgroundColor = 'transparent'
                                    e.currentTarget.style.color = 'var(--text-secondary)'
                                }
                            }}
                        >
                            <span className="flex items-center gap-3">
                                <span style={{ opacity: isActive ? 1 : 0.7 }}>{item.icon}</span>
                                {item.label}
                            </span>
                            {counts[item.key] > 0 && (
                                <span
                                    style={{
                                        backgroundColor: isActive ? `${colorMap[item.key]}25` : 'rgba(255,255,255,0.08)',
                                        color: isActive ? colorMap[item.key] : 'var(--text-muted)',
                                        borderRadius: '8px',
                                        padding: '2px 8px',
                                        fontSize: '0.75rem',
                                        fontWeight: 700,
                                    }}
                                >
                                    {counts[item.key]}
                                </span>
                            )}
                        </button>
                    )
                })}
            </nav>

            {/* Footer */}
            <div style={{ marginTop: 'auto', paddingTop: '20px', borderTop: '1px solid var(--border-color)' }}>
                <div className="flex items-center gap-3 justify-center opacity-60">
                    <div className="w-2 h-2 rounded-full bg-green-500 pulse-glow"></div>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 500 }}>
                        Syncing to local storage
                    </p>
                </div>
            </div>
        </aside>
    )
}
