import React from "react";
function NoteCard({ note, updateNote }) {
  return (
    <div className="note-card">
      <h2>{note.title}</h2>
      <p>{note.content}</p>
      <div className="tags">
        {note.tags.map((tag, i) => (
          <span key={i} className="tag">#{tag}</span>
        ))}
      </div>
      <div className="actions">
        <button onClick={() => updateNote(note.id, { pinned: !note.pinned })}>
          {note.pinned ? "Unpin" : "Pin"}
        </button>
        {!note.archived && (
          <button onClick={() => updateNote(note.id, { archived: true })}>Archive</button>
        )}
        {!note.trashed ? (
          <button onClick={() => updateNote(note.id, { trashed: true })}>Trash</button>
        ) : (
          <button onClick={() => updateNote(note.id, { trashed: false })}>Restore</button>
        )}
      </div>
    </div>
  );
}

export default NoteCard;
