import { useEffect, useMemo, useState } from 'react';
import { GraduationCap, Search, Pencil, Trash2, Users, X, UserPlus } from 'lucide-react';

const emptyForm = { name: '', email: '', phone: '', department: '' };
const starterStudents = [
  { id: 1, name: 'Ayesha Rahman', email: 'ayesha@example.com', phone: '01712345678', department: 'Computer Science' },
  { id: 2, name: 'Tanvir Hasan', email: 'tanvir@example.com', phone: '01812345678', department: 'Electrical Engineering' },
  { id: 3, name: 'Nusrat Jahan', email: 'nusrat@example.com', phone: '01912345678', department: 'Business Administration' }
];

export default function App() {
  const [students, setStudents] = useState(() => {
    try {
      const saved = localStorage.getItem('student-management-data');
      return saved ? JSON.parse(saved) : starterStudents;
    } catch {
      return starterStudents;
    }
  });
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    localStorage.setItem('student-management-data', JSON.stringify(students));
  }, [students]);

  const filteredStudents = useMemo(() => students.filter(student =>
    student.name.toLowerCase().includes(search.trim().toLowerCase())
  ), [students, search]);

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function handleSubmit(event) {
    event.preventDefault();
    const student = { ...form, id: editingId ?? Date.now() };
    if (editingId !== null) {
      setStudents(current => current.map(item => item.id === editingId ? student : item));
    } else {
      setStudents(current => [student, ...current]);
    }
    setForm(emptyForm);
    setEditingId(null);
  }

  function handleEdit(student) {
    setForm({ name: student.name, email: student.email, phone: student.phone, department: student.department });
    setEditingId(student.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleDelete(id) {
    if (window.confirm('Are you sure you want to delete this student?')) {
      setStudents(current => current.filter(student => student.id !== id));
      if (editingId === id) {
        setEditingId(null);
        setForm(emptyForm);
      }
    }
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(emptyForm);
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand-mark"><GraduationCap size={25} /></div>
        <div><strong>StudentHub</strong><span>Student Management</span></div>
        <div className="topbar-tag">ADMIN DASHBOARD</div>
      </header>

      <section className="welcome">
        <div>
          <p className="eyebrow">OVERVIEW</p>
          <h1>Student Management</h1>
          <p className="subtitle">Add, organize, and manage your student records in one place.</p>
        </div>
        <div className="total-card">
          <div className="total-icon"><Users size={21} /></div>
          <div><span>Total Students</span><strong>{students.length}</strong></div>
        </div>
      </section>

      <section className="content-grid">
        <aside className="panel form-panel">
          <div className="panel-heading">
            <div className="heading-icon"><UserPlus size={19} /></div>
            <div><h2>{editingId !== null ? 'Edit Student' : 'Add New Student'}</h2><p>Enter the student details below</p></div>
          </div>
          <form onSubmit={handleSubmit}>
            <label htmlFor="name">Student Name</label>
            <input id="name" name="name" value={form.name} onChange={handleChange} placeholder="e.g. Rahim Ahmed" required />

            <label htmlFor="email">Email Address</label>
            <input id="email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="student@example.com" required />

            <label htmlFor="phone">Phone Number</label>
            <input id="phone" name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="01XXXXXXXXX" pattern="[0-9+() -]{7,20}" required />

            <label htmlFor="department">Department</label>
            <select id="department" name="department" value={form.department} onChange={handleChange} required>
              <option value="" disabled>Select department</option>
              <option>Computer Science</option>
              <option>Electrical Engineering</option>
              <option>Business Administration</option>
              <option>English</option>
              <option>Economics</option>
              <option>Civil Engineering</option>
              <option>Other</option>
            </select>

            <button className="primary-btn" type="submit">{editingId !== null ? <><Pencil size={17} /> Update Student</> : <><UserPlus size={17} /> Add Student</>}</button>
            {editingId !== null && <button className="cancel-btn" type="button" onClick={cancelEdit}><X size={16} /> Cancel Editing</button>}
          </form>
          <p className="privacy-note">Your student records are saved in this browser.</p>
        </aside>

        <section className="panel list-panel">
          <div className="list-header">
            <div><h2>Student Directory</h2><p>Manage your registered students</p></div>
            <span className="count-pill">{students.length} {students.length === 1 ? 'Student' : 'Students'}</span>
          </div>
          <div className="search-box">
            <Search size={18} />
            <input value={search} onChange={event => setSearch(event.target.value)} placeholder="Search student by name..." aria-label="Search student by name" />
            {search && <button type="button" className="clear-search" onClick={() => setSearch('')} aria-label="Clear search"><X size={16} /></button>}
          </div>

          {filteredStudents.length === 0 ? (
            <div className="empty-state"><div className="empty-icon"><Users size={25} /></div><h3>{students.length === 0 ? 'No students yet' : 'No matching students'}</h3><p>{students.length === 0 ? 'Add your first student using the form.' : 'Try another student name.'}</p></div>
          ) : (
            <div className="table-wrap">
              <table>
                <thead><tr><th>STUDENT</th><th>EMAIL</th><th>PHONE</th><th>DEPARTMENT</th><th>ACTIONS</th></tr></thead>
                <tbody>
                  {filteredStudents.map(student => (
                    <tr key={student.id}>
                      <td><div className="student-cell"><div className="avatar">{student.name.trim().charAt(0).toUpperCase()}</div><strong>{student.name}</strong></div></td>
                      <td>{student.email}</td><td>{student.phone}</td><td><span className="department-tag">{student.department}</span></td>
                      <td><div className="actions"><button className="icon-btn edit-btn" onClick={() => handleEdit(student)} title="Edit student" aria-label={`Edit ${student.name}`}><Pencil size={16} /></button><button className="icon-btn delete-btn" onClick={() => handleDelete(student.id)} title="Delete student" aria-label={`Delete ${student.name}`}><Trash2 size={16} /></button></div></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <div className="list-footer">Showing <strong>{filteredStudents.length}</strong> of <strong>{students.length}</strong> students</div>
        </section>
      </section>
      <footer>© 2026 StudentHub <span>•</span> Student Management App</footer>
    </main>
  );
}
