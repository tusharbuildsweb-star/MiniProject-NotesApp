const EMPTY_CONFIGS = {
    all: {
        emoji: '📝',
        title: 'No notes yet',
        subtitle: 'Click "New Note" to create your first note.',
    },
    pinned: {
        emoji: '📌',
        title: 'No pinned notes',
        subtitle: 'Pin important notes to keep them at the top.',
    },
    archived: {
        emoji: '🗄️',
        title: 'Nothing archived',
        subtitle: 'Archived notes live here for safe keeping.',
    },
    trash: {
        emoji: '🗑️',
        title: 'Trash is empty',
        subtitle: 'Deleted notes will appear here.',
    },
    search: {
        emoji: '🔍',
        title: 'No results found',
        subtitle: 'Try a different keyword or clear your search.',
    },
}

export default function EmptyState({ type = 'all' }) {
    const config = EMPTY_CONFIGS[type] || EMPTY_CONFIGS.all

    return (
        <div
            className="flex flex-col items-center justify-center h-full gap-4"
            style={{ color: 'var(--text-muted)', padding: '48px 24px' }}
        >
            <div
                style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '24px',
                    backgroundColor: 'rgba(124,92,252,0.08)',
                    border: '1px solid rgba(124,92,252,0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '2.2rem',
                }}
            >
                {config.emoji}
            </div>
            <div className="text-center">
                <h3 style={{ color: 'var(--text-secondary)', fontWeight: 600, marginBottom: '6px' }}>
                    {config.title}
                </h3>
                <p style={{ fontSize: '0.85rem' }}>{config.subtitle}</p>
            </div>
        </div>
    )
}
