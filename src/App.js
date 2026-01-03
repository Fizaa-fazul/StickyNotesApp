import React, { useState, useEffect } from "react";
import Note from "./Note";
import "./style/style.css";
  
function App() {
  const [notes, setNotes] = useState([]);

  // Load notes from localStorage
  useEffect(() => {
    const storedNotes = JSON.parse(localStorage.getItem("notes"));
    if (storedNotes) setNotes(storedNotes);
  }, []);

  // Save notes to localStorage
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  // Add new note
  const addNote = () => {
    const newNote = { id: Date.now(), text: "" };
    setNotes([newNote, ...notes]);
  };

  // Update note content
  const updateNote = (id, newText) => {
    const updatedNotes = notes.map((note) =>
      note.id === id ? { ...note, text: newText } : note
    );
    setNotes(updatedNotes);
  };

  // Delete note
  const deleteNote = (id) => {
    const updatedNotes = notes.filter((note) => note.id !== id);
    setNotes(updatedNotes);
  };



  return (
    
    <div className="app">
      <h1>📝 Sticky Notes</h1>
        <p className="quote">
  "Capture thoughts before they fade — one note at a time." </p>

      <button className="add-button" onClick={addNote}>
        ➕ Add Note
      </button>
      <div className="notes-container">
        {notes.map((note) => (
          <Note
            key={note.id}
            id={note.id}
            text={note.text}
            onUpdate={updateNote}
            onDelete={deleteNote}
          />
        ))}
      </div>
    </div>
  
  );
}

export default App;
