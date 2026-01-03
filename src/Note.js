import React from "react";

const colors = ["#fff475", "#f28b82", "#ccff90", "#aecbfa"];

function Note({ id, text, onUpdate, onDelete }) {
  const handleChange = (e) => {
    onUpdate(id, e.target.value);
  };

  return (
    <div
      className="note"
      style={{ backgroundColor: colors[id % colors.length] }}
    >
      <textarea
        value={text}
        onChange={handleChange}
        placeholder="Type here..."
      />
      <button className="delete-button" onClick={() => onDelete(id)}>
        ❌
      </button>
    </div>
  );
}

export default Note;
