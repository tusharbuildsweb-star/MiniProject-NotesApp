import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import NoteGrid from './components/NoteGrid'
import TrashSection from './components/TrashSection'
import NoteModal from './components/NoteModal'
import NoteDetailModal from './components/NoteDetailModal'
import { useNotes } from './context/NotesContext'

export default function App() {
  const { activeSection } = useNotes()

  const [showCreateModal, setShowCreateModal] = useState(false)
  const [selectedNote, setSelectedNote] = useState(null)
  const [editingNote, setEditingNote] = useState(null)

  const handleNoteClick = (note) => {
    if (activeSection === 'trash') return
    setSelectedNote(note)
  }

  const handleEditFromDetail = () => {
    setEditingNote(selectedNote)
    setSelectedNote(null)
  }

  const handleCloseEdit = () => {
    setEditingNote(null)
  }

  const handleCloseDetail = () => {
    setSelectedNote(null)
  }

  const handleCreateNote = () => {
    setShowCreateModal(true)
  }

  return (
    <div className="app-layout">
      <Sidebar onCreateNote={handleCreateNote} />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', backgroundColor: 'var(--bg-primary)' }}>
        <Header onCreateNote={handleCreateNote} />

        <div style={{ flex: 1, overflow: 'hidden' }}>
          {activeSection === 'trash' ? (
            <TrashSection />
          ) : (
            <NoteGrid onNoteClick={handleNoteClick} />
          )}
        </div>
      </div>

      {showCreateModal && (
        <NoteModal onClose={() => setShowCreateModal(false)} />
      )}

      {editingNote && (
        <NoteModal note={editingNote} onClose={handleCloseEdit} />
      )}

      {selectedNote && !editingNote && (
        <NoteDetailModal
          note={selectedNote}
          onClose={handleCloseDetail}
          onEdit={handleEditFromDetail}
        />
      )}
    </div>
  )
}
