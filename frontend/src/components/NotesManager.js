import React, { useEffect, useState } from "react";
import axios from "axios";

function NotesManager() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/api/notes").then((res) => setNotes(res.data));
  }, []);

  const addNote = () => {
    if (!text.trim()) return;
    axios.post("http://localhost:5000/api/notes", { text }).then((res) => {
      setNotes([...notes, res.data]);
      setText("");
    });
  };

  const deleteNote = (id) => {
    axios.delete(`http://localhost:5000/api/notes/${id}`).then(() => {
      setNotes(notes.filter((n) => n.id !== id));
    });
  };

  return (
    <div className="card">
      <h3>📝 Notes</h3>
      <textarea
        placeholder="Write a note..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <br />
      <button onClick={addNote}>Save</button>
      <ul>
        {notes.map((n) => (
          <li key={n.id}>
            {n.text}{" "}
            <button onClick={() => deleteNote(n.id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default NotesManager;
