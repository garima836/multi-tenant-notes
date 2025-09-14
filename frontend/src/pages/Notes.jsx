import { useEffect, useState } from 'react';

function Notes() {
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState('');
  const [tenant, setTenant] = useState(null);
  const [user, setUser] = useState(null);
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchUser();
    fetchNotes();
  }, []);

  const fetchUser = async () => {
    const res = await fetch('/me', {
      headers: { Authorization: `Bearer ${token}` }
    });
    const data = await res.json();
    setUser(data.user);
    setTenant(data.tenant);
  };

  const fetchNotes = async () => {
    const res = await fetch('/notes', {
      headers: { Authorization: `Bearer ${token}` }
    });
    const data = await res.json();
    setNotes(data);
  };

  const createNote = async () => {
    if (tenant.plan === 'free' && notes.length >= 3) {
      alert('Note limit reached. Upgrade to Pro.');
      return;
    }

    await fetch('/notes', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ content: newNote })
    });

    setNewNote('');
    fetchNotes();
  };

  const deleteNote = async (id) => {
    await fetch(`/notes/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` }
    });
    fetchNotes();
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Welcome, {user?.email}</h2>
      <h3>Your Notes ({tenant?.plan})</h3>

      <ul>
        {notes.map(note => (
          <li key={note._id}>
            {note.content}
            <button onClick={() => deleteNote(note._id)}>Delete</button>
          </li>
        ))}
      </ul>

      <input
        type="text"
        value={newNote}
        onChange={e => setNewNote(e.target.value)}
        placeholder="Write a note..."
      />
      <button onClick={createNote}>Add Note</button>

      {tenant?.plan === 'free' && notes.length >= 3 && user?.role === 'admin' && (
        <div style={{ marginTop: '1rem' }}>
          <p>You’ve reached the Free plan limit.</p>
          <a href="/upgrade">
            <button>Upgrade to Pro</button>
          </a>
        </div>
      )}
    </div>
  );
}

export default Notes;
