import { useState } from "react";
import "./App.css";

export default function App() {
  const [lessons, setLessons] = useState([]);
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("Math");
  const [due, setDue] = useState("");       // yyyy-mm-dd
  const [notes, setNotes] = useState("");

  function addLesson() {
    if (!title.trim()) return;
    const newLesson = {
      id: crypto.randomUUID(),
      title,
      subject,
      due,
      notes,
      status: "todo",
    };
    setLessons([newLesson, ...lessons]);
    setTitle(""); setSubject("Math"); setDue(""); setNotes("");
  }

  function toggleDone(id) {
    setLessons(lessons.map(l =>
      l.id === id ? { ...l, status: l.status === "done" ? "todo" : "done" } : l
    ));
  }

  function removeLesson(id) {
    setLessons(lessons.filter(l => l.id !== id));
  }

  return (
    <div className="container">
      <h1>Homeschool Planner</h1>

      {/* --- Form --- */}
      <div className="card form-box">
        <h2>Add Lesson</h2>

        <label htmlFor="title">Title</label>
        <input
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Reading Lesson 5"
        />

        <div className="grid-2">
          <div>
            <label htmlFor="subject">Subject</label>
            <select
              id="subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            >
              <option>Math</option>
              <option>Reading</option>
              <option>Science</option>
              <option>Writing</option>
              <option>History</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label htmlFor="due">Due date</label>
            <input
              id="due"
              type="date"
              value={due}
              onChange={(e) => setDue(e.target.value)}
            />
          </div>
        </div>

        <label htmlFor="notes">Notes</label>
        <textarea
          id="notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Any instructions or resources"
        />

        <button onClick={addLesson}>Add lesson</button>
      </div>

      {/* --- List --- */}
      <div className="card">
        <h2>Lessons</h2>
        {lessons.length === 0 && <p className="muted">No lessons yet. Add your first one!</p>}

        <ul className="lesson-list">
          {lessons.map(lesson => (
            <li key={lesson.id} className={`lesson ${lesson.status === "done" ? "done" : ""}`}>
              <div className="lesson-top">
                <input
                  type="checkbox"
                  checked={lesson.status === "done"}
                  onChange={() => toggleDone(lesson.id)}
                  aria-label={lesson.status === "done" ? "Mark as todo" : "Mark as done"}
                />
                <strong>{lesson.title}</strong>
                <span className="pill">{lesson.subject}</span>
                {lesson.due && <span className="muted">{new Date(lesson.due + "T00:00:00").toLocaleDateString()}</span>}
              </div>
              {lesson.notes && <p className="muted notes">{lesson.notes}</p>}
              <div className="actions">
                <button className="danger" onClick={() => removeLesson(lesson.id)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
