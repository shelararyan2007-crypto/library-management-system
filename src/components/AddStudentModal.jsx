import "../styles/addStudentModal.css";

function AddStudentModal({
  isOpen,
  onClose,
  studentData,
  setStudentData,
  saveStudent,
  isEditing
}) {

  if (!isOpen) return null;

  return (
    <div className="student-modal-overlay">

      <div className="student-modal">

        <h2>
          {isEditing ? "Edit Student" : "Add New Student"}
        </h2>

        <input
          type="number"
          placeholder="Student ID"
          value={studentData.id}
          onChange={(e) =>
            setStudentData({
              ...studentData,
              id: e.target.value
            })
          }
        />

        <input
          type="text"
          placeholder="Student Name"
          value={studentData.name}
          onChange={(e) =>
            setStudentData({
              ...studentData,
              name: e.target.value
            })
          }
        />

        <input
          type="email"
          placeholder="Email"
          value={studentData.email}
          onChange={(e) =>
            setStudentData({
              ...studentData,
              email: e.target.value
            })
          }
        />

        <input
          type="text"
          placeholder="Course"
          value={studentData.course}
          onChange={(e) =>
            setStudentData({
              ...studentData,
              course: e.target.value
            })
          }
        />

        <div className="student-modal-buttons">

          <button
            className="student-save-btn"
            onClick={saveStudent}
          >
            {isEditing ? "Update" : "Save"}
          </button>

          <button
            className="student-cancel-btn"
            onClick={onClose}
          >
            Cancel
          </button>

        </div>

      </div>

    </div>
  );
}

export default AddStudentModal;