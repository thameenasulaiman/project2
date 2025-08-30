import React, { useState } from "react";
import NoteForm from "../components/NoteForm";
import NoteCard from "../components/NoteCard";
import SearchBar from "../components/SearchBar";
import TagFilter from "../components/TagFilter";
function Home({ notes, setNotes }) {
  const [search, setSearch] = useState("");
  const [selectedTag, setSelectedTag] = useState("");

  const addNote = (note) => setNotes([note, ...notes]);

  const updateNote = (id, updated) => {
    setNotes(notes.map((n) => (n.id === id ? { ...n, ...updated } : n)));
  };

  const filteredNotes = notes.filter(
    (n) =>
      !n.archived &&
      !n.trashed &&
      (n.title.toLowerCase().includes(search.toLowerCase()) ||
        n.content.toLowerCase().includes(search.toLowerCase())) &&
      (selectedTag ? n.tags.includes(selectedTag) : true)
  );

  return (
    <div className="container">
      <NoteForm addNote={addNote} />
      <div className="filters">
        <SearchBar search={search} setSearch={setSearch} />
        <TagFilter notes={notes} selectedTag={selectedTag} setSelectedTag={setSelectedTag} />
      </div>

      <div className="notes-grid">
        {filteredNotes
          .sort((a, b) => b.pinned - a.pinned)
          .map((note) => (
            <NoteCard key={note.id} note={note} updateNote={updateNote} />
          ))}
      </div>
    </div>
  );
}

export default Home;
