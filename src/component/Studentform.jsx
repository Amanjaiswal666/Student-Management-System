
import React, { useState, useEffect } from 'react'

export default function Studentform({
  onAddStudent,
  students,
  editingStudent,
  onUpdateStudent,
  onCancelEdit
}) {

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [course, setCourse] = useState("")
  const [phone, setPhone] = useState("")
  const [error, setError] = useState("")

  // Fill form when editing
  useEffect(() => {

    if (editingStudent) {
      setName(editingStudent.name)
      setEmail(editingStudent.email)
      setCourse(editingStudent.course)
      setPhone(editingStudent.phone || "")
    } else {
      resetForm()
    }

  }, [editingStudent])

  const resetForm = () => {
    setName("")
    setEmail("")
    setCourse("")
    setPhone("")
    setError("")
  }

  const handleSubmit = (e) => {

    e.preventDefault()

    // Check duplicate email
    const duplicateEmail = students.some((student) =>
      student.email.toLowerCase() === email.trim().toLowerCase() &&
      student.id !== editingStudent?.id
    )

    if (duplicateEmail) {
      setError("This email is already registered.")
      return
    }

    const studentData = {
      id: editingStudent ? editingStudent.id : Date.now(),
      name: name.trim(),
      email: email.trim(),
      course,
      phone: phone.trim()
    }

    if (editingStudent) {
      onUpdateStudent(studentData)
    } else {
      onAddStudent(studentData)
    }

    resetForm()
  }

  const handleCancel = () => {
    resetForm()
    onCancelEdit()
  }

  return (

    <section className="form-card">

      <h2>
        {editingStudent ? "Update Student" : "Add New Student"}
      </h2>

      <form onSubmit={handleSubmit}>

        <div className="form-grid">

          <div className="form-group">
            <label>Student Name</label>

            <input
              type="text"
              placeholder="Enter student name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              minLength={2}
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>

            <input
              type="email"
              placeholder="Enter email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Phone Number</label>

            <input
              type="tel"
              placeholder="Enter phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              pattern="[0-9]{10}"
              title="Enter a valid 10 digit phone number"
              required
            />
          </div>

          <div className="form-group">
            <label>Select Course</label>

            <select
              value={course}
              onChange={(e) => setCourse(e.target.value)}
              required
            >
              <option value="">Choose Course</option>
              <option value="React">React</option>
              <option value="Python">Python</option>
              <option value="Java">Java</option>
              <option value="Flutter">Flutter</option>
              <option value="Other">Other</option>
            </select>
          </div>

        </div>

        {error && <p className="error-message">{error}</p>}

        <div className="form-actions">

          <button type="submit" className="primary-btn">
            {editingStudent ? "Update Student" : "Add Student"}
          </button>

          {editingStudent && (
            <button
              type="button"
              className="cancel-btn"
              onClick={handleCancel}
            >
              Cancel
            </button>
          )}

        </div>

      </form>

    </section>
  )
}
