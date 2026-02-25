import { createContext, useContext, useEffect, useState } from 'react'
import { v4 as uuidv4 } from 'uuid'

const NotesContext = createContext(null)

const STORAGE_KEY = 'notes_app_data'

const defaultNotes = [
    {
        id: uuidv4(),
        title: 'Welcome to Notes App 🎉',
        description: 'This is your personal notes app. You can create, edit, pin, archive, and manage all your notes here. Try creating a new note!',
        tags: ['welcome', 'getting-started'],
        pinned: true,
        archived: false,
        trashed: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    },
    {
        id: uuidv4(),
        title: 'Shopping List',
        description: 'Milk, Eggs, Bread, Butter, Coffee beans, Fruits, Vegetables',
        tags: ['personal', 'shopping'],
        pinned: false,
        archived: false,
        trashed: false,
        createdAt: new Date(Date.now() - 86400000).toISOString(),
        updatedAt: new Date(Date.now() - 86400000).toISOString(),
    },
    {
        id: uuidv4(),
        title: 'Project Ideas',
        description: 'Build a habit tracker app, Create a portfolio website, Develop a CLI tool for productivity',
        tags: ['work', 'ideas'],
        pinned: false,
        archived: false,
        trashed: false,
        createdAt: new Date(Date.now() - 172800000).toISOString(),
        updatedAt: new Date(Date.now() - 172800000).toISOString(),
    },
]

export function NotesProvider({ children }) {
    const [notes, setNotes] = useState(() => {
        try {
            const stored = localStorage.getItem(STORAGE_KEY)
            return stored ? JSON.parse(stored) : defaultNotes
        } catch {
            return defaultNotes
        }
    })

    const [searchQuery, setSearchQuery] = useState('')
    const [activeTag, setActiveTag] = useState(null)
    const [activeSection, setActiveSection] = useState('all')

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(notes))
    }, [notes])

    const addNote = ({ title, description, tags }) => {
        const newNote = {
            id: uuidv4(),
            title: title.trim(),
            description: description.trim(),
            tags: tags || [],
            pinned: false,
            archived: false,
            trashed: false,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        }
        setNotes(prev => [newNote, ...prev])
        return newNote
    }

    const updateNote = (id, updates) => {
        setNotes(prev =>
            prev.map(note =>
                note.id === id
                    ? { ...note, ...updates, updatedAt: new Date().toISOString() }
                    : note
            )
        )
    }

    const togglePin = (id) => {
        setNotes(prev =>
            prev.map(note =>
                note.id === id ? { ...note, pinned: !note.pinned, updatedAt: new Date().toISOString() } : note
            )
        )
    }

    const toggleArchive = (id) => {
        setNotes(prev =>
            prev.map(note =>
                note.id === id
                    ? { ...note, archived: !note.archived, pinned: false, updatedAt: new Date().toISOString() }
                    : note
            )
        )
    }

    const moveToTrash = (id) => {
        setNotes(prev =>
            prev.map(note =>
                note.id === id
                    ? { ...note, trashed: true, pinned: false, archived: false, updatedAt: new Date().toISOString() }
                    : note
            )
        )
    }

    const restoreNote = (id) => {
        setNotes(prev =>
            prev.map(note =>
                note.id === id
                    ? { ...note, trashed: false, updatedAt: new Date().toISOString() }
                    : note
            )
        )
    }

    const permanentDelete = (id) => {
        setNotes(prev => prev.filter(note => note.id !== id))
    }

    const emptyTrash = () => {
        setNotes(prev => prev.filter(note => !note.trashed))
    }

    const getFilteredNotes = () => {
        let filtered = notes

        if (activeSection === 'all') {
            filtered = filtered.filter(n => !n.trashed && !n.archived)
        } else if (activeSection === 'pinned') {
            filtered = filtered.filter(n => n.pinned && !n.trashed && !n.archived)
        } else if (activeSection === 'archived') {
            filtered = filtered.filter(n => n.archived && !n.trashed)
        } else if (activeSection === 'trash') {
            filtered = filtered.filter(n => n.trashed)
        }

        if (searchQuery.trim()) {
            const q = searchQuery.toLowerCase()
            filtered = filtered.filter(
                n =>
                    n.title.toLowerCase().includes(q) ||
                    n.description.toLowerCase().includes(q) ||
                    n.tags.some(t => t.toLowerCase().includes(q))
            )
        }

        if (activeTag) {
            filtered = filtered.filter(n => n.tags.includes(activeTag))
        }

        return filtered
    }

    const getAllTags = () => {
        const tagSet = new Set()
        notes
            .filter(n => !n.trashed)
            .forEach(n => n.tags.forEach(t => tagSet.add(t)))
        return [...tagSet]
    }

    const getCounts = () => ({
        all: notes.filter(n => !n.trashed && !n.archived).length,
        pinned: notes.filter(n => n.pinned && !n.trashed && !n.archived).length,
        archived: notes.filter(n => n.archived && !n.trashed).length,
        trash: notes.filter(n => n.trashed).length,
    })

    return (
        <NotesContext.Provider
            value={{
                notes,
                searchQuery,
                setSearchQuery,
                activeTag,
                setActiveTag,
                activeSection,
                setActiveSection,
                addNote,
                updateNote,
                togglePin,
                toggleArchive,
                moveToTrash,
                restoreNote,
                permanentDelete,
                emptyTrash,
                getFilteredNotes,
                getAllTags,
                getCounts,
            }}
        >
            {children}
        </NotesContext.Provider>
    )
}

export function useNotes() {
    const ctx = useContext(NotesContext)
    if (!ctx) throw new Error('useNotes must be used within NotesProvider')
    return ctx
}
