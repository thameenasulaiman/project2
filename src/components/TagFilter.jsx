import React from "react";
function TagFilter({ notes, selectedTag, setSelectedTag }) {
  const allTags = [...new Set(notes.flatMap((n) => n.tags))];
return (
    <select
      value={selectedTag}
      onChange={(e) => setSelectedTag(e.target.value)}
      className="tag-filter"
    >
      <option value="">All Tags</option>
      {allTags.map((tag, i) => (
        <option key={i} value={tag}>
          {tag}
        </option>
      ))}
    </select>
  );
}

export default TagFilter;
