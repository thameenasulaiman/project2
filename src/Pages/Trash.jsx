import React from "react";
import NoteCard from "../components/NoteCard";
function Trash({ notes, setNotes }) {
  const updateNote = (id, updated) => {
    setNotes(notes.map((n) => (n.id === id ? { ...n, ...updated } : n)));
  };

  const deleteForever = (id) => {
    setNotes(notes.filter((n) => n.id !== id));
  };

  return (
    <div className="container">
      <h2>Trash</h2>
      <div className="notes-grid">
        {notes
          .filter((n) => n.trashed)
          .map((note) => (
            <div key={note.id}>
              <NoteCard note={note} updateNote={updateNote} />
              <button className="delete-btn" onClick={() => deleteForever(note.id)}>
                Delete 
              </button>
            </div>
          ))}
      </div>
    </div>
  );
}

export default Trash;
