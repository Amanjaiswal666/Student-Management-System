
import React, { useState, useEffect } from 'react'
import Navbar from './component/Navbar'
import Studentform from './component/Studentform'
import Studentlist from './component/Studentlist'
import './App.css'

export default function App() {

  const [students, setStudents] = useState(() => {
    const savedStudents = localStorage.getItem('students')
    return savedStudents ? JSON.parse(savedStudents) : []
  })

  const [search, setSearch] = useState("")
  const [courseFilter, setCourseFilter] = useState("All")
  const [editingStudent, setEditingStudent] = useState(null)

  // Save students in Local Storage
  useEffect(() => {
    localStorage.setItem('students', JSON.stringify(students))
  }, [students])

  // Add student
  const addStudent = (student) => {
    setStudents([...students, student])
  }

  // Delete student
  const deleteStudent = (id) => {
    setStudents(
      students.filter((student) => student.id !== id)
    )
  }

  // Select student for editing
  const editStudent = (student) => {
    setEditingStudent(student)
  }

  // Update student
  const updateStudent = (updatedStudent) => {
    setStudents(
      students.map((student) =>
        student.id === updatedStudent.id
          ? updatedStudent
          : student
      )
    )

    setEditingStudent(null)
  }

  // Search and course filtering
  const filteredStudents = students.filter((student) => {

    const matchesSearch = student.name
      .toLowerCase()
      .includes(search.toLowerCase())

    const matchesCourse =
      courseFilter === "All" ||
      student.course === courseFilter

    return matchesSearch && matchesCourse
  })

  return (
    <div className="app">

      <Navbar studentCount={students.length} />

      <main className="main-content">

        <div className="page-heading">
          <div>
            <h1>Student Management</h1>
            <p>Manage your students easily.</p>
          </div>
        </div>

        <div className="dashboard-stats">

          <div className="stat-card">
            <span>Total Students</span>
            <h2>{students.length}</h2>
          </div>

          <div className="stat-card">
            <span>React Students</span>
            <h2>
              {students.filter(s => s.course === "React").length}
            </h2>
          </div>

          <div className="stat-card">
            <span>Python Students</span>
            <h2>
              {students.filter(s => s.course === "Python").length}
            </h2>
          </div>

        </div>

        <Studentform
          onAddStudent={addStudent}
          students={students}
          editingStudent={editingStudent}
          onUpdateStudent={updateStudent}
          onCancelEdit={() => setEditingStudent(null)}
        />

        <Studentlist
          students={filteredStudents}
          onDeleteStudent={deleteStudent}
          onEditStudent={editStudent}
          search={search}
          setSearch={setSearch}
          courseFilter={courseFilter}
          setCourseFilter={setCourseFilter}
        />

      </main>

    </div>
  )
}
