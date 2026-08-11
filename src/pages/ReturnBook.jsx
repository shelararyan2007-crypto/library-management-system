import { useState, useCallback } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import Toast from "../components/Toast";
import "../styles/returnBook.css";

function ReturnBook() {

  const [search, setSearch] = useState("");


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
  // LOAD ISSUED BOOKS
  // =========================

  const [issuedBooks, setIssuedBooks] = useState(() => {

    const savedIssues =
      localStorage.getItem("issuedBooks");

    try {

      return savedIssues
        ? JSON.parse(savedIssues)
        : [];

    } catch (error) {

      console.error(
        "Error loading issued books:",
        error
      );

      return [];

    }

  });


  // =========================
  // SELECTED BOOK FOR POPUP
  // =========================

  const [selectedIssue, setSelectedIssue] =
    useState(null);


  // =========================
  // SEARCH ISSUED BOOKS
  // =========================

  const filteredBooks =
    issuedBooks.filter((issue) => {

      if (!issue) {
        return false;
      }


      // Show only currently issued books

      if (
        String(issue.status).toLowerCase() !==
        "issued"
      ) {

        return false;

      }


      const searchText =
        search.toLowerCase().trim();


      return (

        String(issue.studentName || "")
          .toLowerCase()
          .includes(searchText)

        ||

        String(issue.studentId || "")
          .toLowerCase()
          .includes(searchText)

        ||

        String(issue.bookName || "")
          .toLowerCase()
          .includes(searchText)

        ||

        String(issue.bookId || "")
          .toLowerCase()
          .includes(searchText)

      );

    });


  // =========================
  // OPEN RETURN POPUP
  // =========================

  const openReturnPopup = (issue) => {

    setSelectedIssue(issue);

  };


  // =========================
  // CLOSE RETURN POPUP
  // =========================

  const closeReturnPopup = () => {

    setSelectedIssue(null);

  };


  // =========================
  // CHECK DUE STATUS
  // =========================

  const getDueStatus = (dueDate) => {

    if (!dueDate) {
      return "No Due Date";
    }


    const today = new Date();

    today.setHours(0, 0, 0, 0);


    const due = new Date(dueDate);

    due.setHours(0, 0, 0, 0);


    if (due < today) {

      return "Overdue";

    }


    if (
      due.getTime() ===
      today.getTime()
    ) {

      return "Due Today";

    }


    return "On Time";

  };


  // =========================
  // CONFIRM RETURN
  // =========================

  const confirmReturnBook = () => {

    if (!selectedIssue) {
      return;
    }


    const issue = selectedIssue;


    // =========================
    // LOAD BOOKS
    // =========================

    let books = [];


    try {

      books =
        JSON.parse(
          localStorage.getItem("books")
        ) || [];

    } catch (error) {

      console.error(
        "Error loading books:",
        error
      );

      books = [];

    }


    // =========================
    // CHANGE BOOK STATUS
    // ISSUED → AVAILABLE
    // =========================

    const updatedBooks =
      books.map((book) => {

        if (
          String(book.id) ===
          String(issue.bookId)
        ) {

          return {

            ...book,

            status: "Available"

          };

        }


        return book;

      });


    localStorage.setItem(
      "books",
      JSON.stringify(updatedBooks)
    );


    // =========================
    // UPDATE ISSUE RECORD
    // ISSUED → RETURNED
    // =========================

    const updatedIssues =
      issuedBooks.map((item) => {

        if (
          item &&
          item.id === issue.id
        ) {

          return {

            ...item,

            status: "Returned"

          };

        }


        return item;

      });


    setIssuedBooks(updatedIssues);


    localStorage.setItem(
      "issuedBooks",
      JSON.stringify(updatedIssues)
    );


    // =========================
    // CLOSE POPUP
    // =========================

    setSelectedIssue(null);


    // =========================
    // SUCCESS TOAST
    // =========================

    showToast(
      "Book returned successfully!"
    );

  };


  return (

    <div className="dashboard-container">

      <Sidebar />


      <div className="main-content">

        <Topbar title="Return Book" />


        <div className="return-book-container">


          {/* =========================
              PAGE HEADER
          ========================= */}

          <div className="return-book-header">

            <h2>
              Return Book
            </h2>

          </div>


          {/* =========================
              SEARCH BOX
          ========================= */}

          <div className="return-search-container">

            <input

              type="text"

              placeholder="Search by Student ID, Student Name, Book ID or Book Name..."

              value={search}

              onChange={(e) =>
                setSearch(e.target.value)
              }

            />

          </div>


          {/* =========================
              CURRENTLY ISSUED BOOKS
          ========================= */}

          <div className="return-books-section">

            <h2>
              Currently Issued Books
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
                    Due Date
                  </th>

                  <th>
                    Status
                  </th>

                  <th>
                    Action
                  </th>

                </tr>

              </thead>


              <tbody>

                {filteredBooks.length === 0 ? (

                  <tr>

                    <td
                      colSpan="8"
                      className="no-data"
                    >

                      No issued books found

                    </td>

                  </tr>

                ) : (

                  filteredBooks.map(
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


                        {/* DUE STATUS */}

                        <td>

                          <span

                            className={

                              getDueStatus(
                                issue.returnDate
                              ) === "Overdue"

                                ? "overdue-status"

                                : getDueStatus(
                                    issue.returnDate
                                  ) === "Due Today"

                                ? "due-today-status"

                                : "on-time-status"

                            }

                          >

                            {getDueStatus(
                              issue.returnDate
                            )}

                          </span>

                        </td>


                        {/* RETURN BUTTON */}

                        <td>

                          <button

                            className="return-btn"

                            onClick={() =>
                              openReturnPopup(issue)
                            }

                          >

                            Return Book

                          </button>

                        </td>

                      </tr>

                    )

                  )

                )}

              </tbody>

            </table>

          </div>


        </div>


        {/* ==================================================
            RETURN CONFIRMATION POPUP
        ================================================== */}

        {selectedIssue && (

          <div className="modal-overlay">

            <div className="delete-modal">


              <h2>
                Are you sure?
              </h2>


              <p>
                Are you sure you want to
                return this book?
              </p>


              <div className="delete-buttons">


                {/* CANCEL */}

                <button

                  className="student-delete-cancel"

                  onClick={closeReturnPopup}

                >

                  Cancel

                </button>


                {/* RETURN BOOK */}

                <button

                  className="student-delete-confirm"

                  onClick={confirmReturnBook}

                >

                  Return Book

                </button>


              </div>


            </div>

          </div>

        )}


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

export default ReturnBook;