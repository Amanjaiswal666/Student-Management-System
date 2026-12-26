
import React from 'react'

export default function Studentlist({
  students,
  onDeleteStudent,
  onEditStudent,
  search,
  setSearch,
  courseFilter,
  setCourseFilter
}) {

  return (

    <section className="list-card">

      <div className="list-heading">
        <div>
          <h2>Student Records</h2>
          <p>View and manage registered students.</p>
        </div>

        <span className="student-count">
          {students.length} Students
        </span>
      </div>

      <div className="filter-section">

        <input
          type="text"
          placeholder="Search student by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={courseFilter}
          onChange={(e) => setCourseFilter(e.target.value)}
        >
          <option value="All">All Courses</option>
          <option value="React">React</option>
          <option value="Python">Python</option>
          <option value="Java">Java</option>
          <option value="Flutter">Flutter</option>
          <option value="Other">Other</option>
        </select>

      </div>

      <div className="table-wrapper">

        <table>

          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Course</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>

            {students.length > 0 ? (

              students.map((student) => (

                <tr key={student.id}>

                  <td className="student-name">
                    {student.name}
                  </td>

                  <td>{student.email}</td>

                  <td>{student.phone}</td>

                  <td>
                    <span className="course-badge">
                      {student.course}
                    </span>
                  </td>

                  <td className="action-buttons">

                    <button
                      className="edit-btn"
                      onClick={() => onEditStudent(student)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => {
                        if (window.confirm("Delete this student?")) {
                          onDeleteStudent(student.id)
                        }
                      }}
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              ))

            ) : (

              <tr>
                <td colSpan="5" className="empty-message">
                  No students found.
                </td>
              </tr>

            )}

          </tbody>

        </table>

      </div>

    </section>
  )
}
