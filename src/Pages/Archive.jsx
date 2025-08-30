import React from "react";
import NoteCard from "../components/NoteCard";
function Archive({ notes, setNotes }) {
  const updateNote = (id, updated) => {
    setNotes(notes.map((n) => (n.id === id ? { ...n, ...updated } : n)));
  };

  return (
    <div className="container">
      <h2>Archived Notes</h2>
      <div className="notes-grid">
        {notes
          .filter((n) => n.archived && !n.trashed)
          .map((note) => (
            <NoteCard key={note.id} note={note} updateNote={updateNote} />
          ))}
      </div>
    </div>
  );
}

export default Archive;
