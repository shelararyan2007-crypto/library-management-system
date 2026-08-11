import { useState, useEffect, useCallback } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import AddStudentModal from "../components/AddStudentModal";
import DeleteStudentModal from "../components/DeleteStudentModal";
import Toast from "../components/Toast";
import "../styles/students.css";

function Students() {

  const [showModal, setShowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const [selectedStudentId, setSelectedStudentId] = useState(null);

  const [search, setSearch] = useState("");


  // =========================
  // TOAST
  // =========================

  const [toast, setToast] = useState(null);


  const showToast = useCallback((message, type = "success") => {

    setToast({
      message,
      type,
    });

  }, []);


  const closeToast = useCallback(() => {

    setToast(null);

  }, []);


  // =========================
  // DEFAULT STUDENTS
  // =========================

  const defaultStudents = [
    {
      id: 1,
      name: "Aaryan Shelar",
      email: "aaryan@example.com",
      course: "Computer Science",
    },
    {
      id: 2,
      name: "Ronit Patil",
      email: "ronit@example.com",
      course: "Information Technology",
    },
    {
      id: 3,
      name: "Sarthak Khode",
      email: "sarthak@example.com",
      course: "Computer Science",
    },
    {
      id: 4,
      name: "Amartya Patil",
      email: "amartya@example.com",
      course: "AIML",
    },
  ];


  // =========================
  // STUDENTS FROM LOCAL STORAGE
  // =========================

  const [students, setStudents] = useState(() => {

    const savedStudents =
      localStorage.getItem("students");

    return savedStudents
      ? JSON.parse(savedStudents)
      : defaultStudents;

  });


  // =========================
  // SAVE STUDENTS
  // =========================

  useEffect(() => {

    localStorage.setItem(
      "students",
      JSON.stringify(students)
    );

  }, [students]);


  // =========================
  // STUDENT FORM DATA
  // =========================

  const [studentData, setStudentData] = useState({

    id: "",
    name: "",
    email: "",
    course: "",

  });


  // =========================
  // EMAIL VALIDATION
  // =========================

  const validateEmail = (email) => {

    const emailPattern =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailPattern.test(email);

  };


  // =========================
  // ADD STUDENT
  // =========================

  const saveStudent = () => {

    if (
      studentData.id === "" ||
      studentData.name === "" ||
      studentData.email === "" ||
      studentData.course === ""
    ) {

      showToast(
        "Please fill all fields",
        "error"
      );

      return;

    }


    // Check email

    if (!validateEmail(studentData.email)) {

      showToast(
        "Please enter a valid email address",
        "error"
      );

      return;

    }


    setStudents([

      ...students,

      {
        ...studentData,
        id: Number(studentData.id),
      },

    ]);


    setStudentData({

      id: "",
      name: "",
      email: "",
      course: "",

    });


    setShowModal(false);


    showToast(
      "Student added successfully!"
    );

  };


  // =========================
  // EDIT STUDENT
  // =========================

  const editStudent = (student) => {

    setStudentData(student);

    setIsEditing(true);

    setShowModal(true);

  };


  // =========================
  // UPDATE STUDENT
  // =========================

  const updateStudent = () => {

    if (
      studentData.id === "" ||
      studentData.name === "" ||
      studentData.email === "" ||
      studentData.course === ""
    ) {

      showToast(
        "Please fill all fields",
        "error"
      );

      return;

    }


    // Check email during update

    if (!validateEmail(studentData.email)) {

      showToast(
        "Please enter a valid email address",
        "error"
      );

      return;

    }


    const updatedStudents =
      students.map((student) =>

        student.id == studentData.id

          ? {
              ...studentData,
              id: Number(studentData.id),
            }

          : student

      );


    setStudents(updatedStudents);


    setStudentData({

      id: "",
      name: "",
      email: "",
      course: "",

    });


    setShowModal(false);

    setIsEditing(false);


    showToast(
      "Student updated successfully!"
    );

  };


  // =========================
  // DELETE STUDENT
  // =========================

  const deleteStudent = (id) => {

    setSelectedStudentId(id);

    setShowDeleteModal(true);

  };


  // =========================
  // CONFIRM DELETE
  // =========================

  const confirmDelete = () => {

    setStudents(

      students.filter(
        (student) =>
          student.id !== selectedStudentId
      )

    );


    setShowDeleteModal(false);

    setSelectedStudentId(null);


    showToast(
      "Student deleted successfully!"
    );

  };


  // =========================
  // SEARCH
  // =========================

  const filteredStudents =
    students.filter((student) =>

      student.name
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )

      ||

      student.email
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )

      ||

      student.id
        .toString()
        .includes(search)

    );


  return (

    <div className="dashboard-container">

      <Sidebar />


      <div className="main-content">

        <Topbar title="Students" />


        <div className="students-container">


          {/* =========================
              HEADER
          ========================= */}

          <div className="students-header">

            <h2>
              Manage Students
            </h2>


            <button

              className={
                showModal && !isEditing
                  ? "add-student-btn active"
                  : "add-student-btn"
              }

              onClick={() => {

                setStudentData({

                  id: "",
                  name: "",
                  email: "",
                  course: "",

                });

                setIsEditing(false);

                setShowModal(true);

              }}

            >
              + Add Student
            </button>

          </div>


          {/* =========================
              SEARCH
          ========================= */}

          <input

            className="search-box"

            type="text"

            placeholder="Search by Student Name, Email or ID..."

            value={search}

            onChange={(e) =>
              setSearch(e.target.value)
            }

          />


          {/* =========================
              STUDENT TABLE
          ========================= */}

          <table className="student-table">

            <thead>

              <tr>

                <th>ID</th>

                <th>
                  Student Name
                </th>

                <th>
                  Email
                </th>

                <th>
                  Course
                </th>

                <th>
                  Action
                </th>

              </tr>

            </thead>


            <tbody>

              {filteredStudents.map(
                (student) => (

                  <tr key={student.id}>

                    <td>
                      {student.id}
                    </td>


                    <td>
                      {student.name}
                    </td>


                    <td>
                      {student.email}
                    </td>


                    <td>
                      {student.course}
                    </td>


                    <td>

                      <div className="action-buttons">


                        {/* EDIT */}

                        <button

                          className="edit-btn"

                          onClick={() =>
                            editStudent(student)
                          }

                        >
                          Edit
                        </button>


                        {/* DELETE */}

                        <button

                          className="delete-btn"

                          onClick={() =>
                            deleteStudent(
                              student.id
                            )
                          }

                        >
                          Delete
                        </button>


                      </div>

                    </td>

                  </tr>

                )
              )}

            </tbody>

          </table>

        </div>


        {/* =========================
            ADD / EDIT STUDENT POPUP
        ========================= */}

        <AddStudentModal

          isOpen={showModal}

          onClose={() => {

            setShowModal(false);

            setIsEditing(false);

          }}

          studentData={studentData}

          setStudentData={setStudentData}

          saveStudent={
            isEditing
              ? updateStudent
              : saveStudent
          }

          isEditing={isEditing}

        />


        {/* =========================
            DELETE POPUP
        ========================= */}

        <DeleteStudentModal

          isOpen={showDeleteModal}

          onClose={() => {

            setShowDeleteModal(false);

            setSelectedStudentId(null);

          }}

          onDelete={confirmDelete}

        />


        {/* =========================
            TOAST
        ========================= */}

        {toast && (

          <Toast

            message={toast.message}

            type={toast.type}

            onClose={closeToast}

          />

        )}

      </div>

    </div>

  );

}

export default Students;