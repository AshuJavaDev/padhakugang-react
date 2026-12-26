
import { useState, useEffect } from 'react'
import { API_URL } from "./config";   // deploy: backend address in one place

function Notes() {
    const [notes, setNotes] = useState([]);

    useEffect(() => {
        fetch(`${API_URL}/notes`)
        .then(response => response.json())
        .then(data => setNotes(data))
        .catch(error => console.error('Error fetching notes: ', error));
    }, []);

    return (
        <main className="pg-notes">
            <h1>Notes</h1>
            {notes.length === 0 && <p>No notes here yet.</p>}
            <ul>
                {notes.map(note => (
                    <li key ={note.id}><strong>{note.title}</strong><span>{note.examType}</span></li>
                ))}
            </ul>
        </main>
    )
}


export default Notes