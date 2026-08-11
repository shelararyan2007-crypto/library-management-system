import { useState, useCallback } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import Toast from "../components/Toast";
import "../styles/issueBook.css";

function IssueBook() {

  const [studentId, setStudentId] = useState("");
  const [bookId, setBookId] = useState("");

  const [studentSearch, setStudentSearch] = useState("");
  const [bookSearch, setBookSearch] = useState("");

  const [issueDate, setIssueDate] = useState("");
  const [returnDate, setReturnDate] = useState("");


  // =========================
  // TOAST
  // =========================

  const [toast, setToast] = useState(null);

  const showToast = useCallback(
    (message, type = "success") => {

      setToast({
        message,
        type,
      });

    },
    []
  );


  const closeToast = useCallback(() => {

    setToast(null);

  }, []);


  // =========================
  // LOAD STUDENTS
  // =========================

  const [students] = useState(() => {

    const savedStudents =
      localStorage.getItem("students");

    return savedStudents
      ? JSON.parse(savedStudents)
      : [];

  });


  // =========================
  // LOAD BOOKS
  // =========================

  const [books, setBooks] = useState(() => {

    const savedBooks =
      localStorage.getItem("books");

    return savedBooks
      ? JSON.parse(savedBooks)
      : [];

  });


  // =========================
  // LOAD ISSUED BOOKS
  // =========================

  const [issuedBooks, setIssuedBooks] = useState(() => {

    const savedIssues =
      localStorage.getItem("issuedBooks");

    return savedIssues
      ? JSON.parse(savedIssues)
      : [];

  });


  // =========================
  // SEARCH STUDENTS
  // =========================

  const filteredStudents =
    students.filter((student) => {

      const search =
        studentSearch
          .toLowerCase()
          .trim();

      return (

        String(student.name || "")
          .toLowerCase()
          .includes(search)

        ||

        String(student.id || "")
          .toLowerCase()
          .includes(search)

        ||

        String(student.email || "")
          .toLowerCase()
          .includes(search)

      );

    });


  // =========================
  // SEARCH AVAILABLE BOOKS
  // =========================

  const filteredBooks =
    books.filter((book) => {

      const search =
        bookSearch
          .toLowerCase()
          .trim();

      const status =
        String(book.status || "")
          .toLowerCase()
          .trim();


      // Hide only books that are already issued

      if (status === "issued") {
        return false;
      }


      return (

        String(book.name || "")
          .toLowerCase()
          .includes(search)

        ||

        String(book.id || "")
          .toLowerCase()
          .includes(search)

        ||

        String(book.author || "")
          .toLowerCase()
          .includes(search)

        ||

        String(book.category || "")
          .toLowerCase()
          .includes(search)

      );

    });


  // =========================
  // ISSUE BOOK
  // =========================

  const handleIssueBook = () => {


    // Check empty fields

    if (
      studentId === "" ||
      bookId === "" ||
      issueDate === "" ||
      returnDate === ""
    ) {

      showToast(
        "Please fill all fields",
        "error"
      );

      return;

    }


    // =========================
    // FIND STUDENT
    // =========================

    const student =
      students.find(
        (student) =>
          String(student.id) ===
          String(studentId)
      );


    if (!student) {

      showToast(
        "Student not found!",
        "error"
      );

      return;

    }


    // =========================
    // FIND BOOK
    // =========================

    const bookIndex =
      books.findIndex(
        (book) =>
          String(book.id) ===
          String(bookId)
      );


    if (bookIndex === -1) {

      showToast(
        "Book not found!",
        "error"
      );

      return;

    }


    // =========================
    // CHECK BOOK STATUS
    // =========================

    const currentStatus =
      String(
        books[bookIndex].status || ""
      )
        .toLowerCase()
        .trim();


    if (currentStatus === "issued") {

      showToast(
        "This book is already issued!",
        "error"
      );

      return;

    }


    // =========================
    // CHECK DATES
    // =========================

    if (returnDate < issueDate) {

      showToast(
        "Return date cannot be before issue date!",
        "error"
      );

      return;

    }


    // =========================
    // UPDATE BOOK STATUS
    // =========================

    const updatedBooks = [...books];


    updatedBooks[bookIndex] = {

      ...updatedBooks[bookIndex],

      status: "Issued",

    };


    setBooks(updatedBooks);


    localStorage.setItem(
      "books",
      JSON.stringify(updatedBooks)
    );


    // =========================
    // CREATE ISSUE RECORD
    // =========================

    const issueRecord = {

      id: Date.now(),

      studentId: Number(studentId),

      studentName:
        student.name,

      bookId: Number(bookId),

      bookName:
        updatedBooks[bookIndex].name,

      issueDate: issueDate,

      returnDate: returnDate,

      status: "Issued",

    };


    // =========================
    // ADD NEW ISSUE
    // =========================

    const updatedIssues = [

      ...issuedBooks,

      issueRecord,

    ];


    setIssuedBooks(updatedIssues);


    localStorage.setItem(
      "issuedBooks",
      JSON.stringify(updatedIssues)
    );


    // =========================
    // SUCCESS TOAST
    // =========================

    showToast(
      "Book issued successfully!"
    );


    // =========================
    // CLEAR FORM
    // =========================

    setStudentId("");

    setBookId("");

    setStudentSearch("");

    setBookSearch("");

    setIssueDate("");

    setReturnDate("");

  };


  return (

    <div className="dashboard-container">

      <Sidebar />


      <div className="main-content">

        <Topbar title="Issue Book" />


        <div className="issue-book-container">


          {/* =========================
              PAGE HEADER
          ========================= */}

          <div className="issue-book-header">

            <h2>
              Issue Book
            </h2>

          </div>


          {/* =========================
              ISSUE BOOK FORM
          ========================= */}

          <div className="issue-book-card">

            <h3>
              Issue a Book
            </h3>


            <div className="issue-book-form">


              {/* STUDENT SEARCH */}

              <div className="form-group">

                <label>
                  Student
                </label>


                <input

                  type="text"

                  placeholder="Search student by ID or name..."

                  value={studentSearch}

                  onChange={(e) => {

                    setStudentSearch(
                      e.target.value
                    );

                    setStudentId("");

                  }}

                />


                {studentSearch !== "" &&
                  studentId === "" && (

                    <div className="search-results">

                      {filteredStudents.length > 0 ? (

                        filteredStudents.map(
                          (student) => (

                            <div

                              key={student.id}

                              className="search-result-item"

                              onClick={() => {

                                setStudentId(
                                  student.id
                                );

                                setStudentSearch(
                                  `${student.name} (ID: ${student.id})`
                                );

                              }}

                            >

                              <strong>
                                {student.name}
                              </strong>


                              <span>
                                ID: {student.id}
                              </span>

                            </div>

                          )
                        )

                      ) : (

                        <div className="no-results">

                          No student found

                        </div>

                      )}

                    </div>

                  )}

              </div>


              {/* BOOK SEARCH */}

              <div className="form-group">

                <label>
                  Book
                </label>


                <input

                  type="text"

                  placeholder="Search book by ID, name or author..."

                  value={bookSearch}

                  onChange={(e) => {

                    setBookSearch(
                      e.target.value
                    );

                    setBookId("");

                  }}

                />


                {bookSearch !== "" &&
                  bookId === "" && (

                    <div className="search-results">

                      {filteredBooks.length > 0 ? (

                        filteredBooks.map(
                          (book) => (

                            <div

                              key={book.id}

                              className="search-result-item"

                              onClick={() => {

                                setBookId(
                                  book.id
                                );

                                setBookSearch(
                                  `${book.name} (ID: ${book.id})`
                                );

                              }}

                            >

                              <strong>
                                {book.name}
                              </strong>


                              <span>
                                ID: {book.id}
                              </span>

                            </div>

                          )
                        )

                      ) : (

                        <div className="no-results">

                          No available book found

                        </div>

                      )}

                    </div>

                  )}

              </div>


              {/* ISSUE DATE */}

              <div className="form-group">

                <label>
                  Issue Date
                </label>


                <input

                  type="date"

                  value={issueDate}

                  onChange={(e) =>
                    setIssueDate(
                      e.target.value
                    )
                  }

                />

              </div>


              {/* RETURN DATE */}

              <div className="form-group">

                <label>
                  Return Date
                </label>


                <input

                  type="date"

                  value={returnDate}

                  onChange={(e) =>
                    setReturnDate(
                      e.target.value
                    )
                  }

                />

              </div>


            </div>


            {/* ISSUE BUTTON */}

            <div className="issue-book-button-container">

              <button

                className="issue-book-btn"

                onClick={handleIssueBook}

              >
                Issue Book

              </button>

            </div>


          </div>


          {/* =========================
              ISSUED BOOKS TABLE
          ========================= */}

          <div className="issued-books-section">

            <h2>
              Issued Books
            </h2>


            <table className="book-table">

              <thead>

                <tr>

                  <th>
                    Student ID
                  </th>

                  <th>
                    Student Name
                  </th>

                  <th>
                    Book ID
                  </th>

                  <th>
                    Book Name
                  </th>

                  <th>
                    Issue Date
                  </th>

                  <th>
                    Return Date
                  </th>

                  <th>
                    Status
                  </th>

                </tr>

              </thead>


              <tbody>

                {issuedBooks.length === 0 ? (

                  <tr>

                    <td
                      colSpan="7"
                      className="no-data"
                    >
                      No books issued yet
                    </td>

                  </tr>

                ) : (

                  issuedBooks.map(
                    (issue) => (

                      <tr key={issue.id}>

                        <td>
                          {issue.studentId}
                        </td>

                        <td>
                          {issue.studentName}
                        </td>

                        <td>
                          {issue.bookId}
                        </td>

                        <td>
                          {issue.bookName}
                        </td>

                        <td>
                          {issue.issueDate}
                        </td>

                        <td>
                          {issue.returnDate}
                        </td>

                        <td>

                          <span className="issued">

                            {issue.status}

                          </span>

                        </td>

                      </tr>

                    )
                  )

                )}

              </tbody>

            </table>

          </div>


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

    </div>

  );

}

export default IssueBook;