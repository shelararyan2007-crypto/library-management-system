import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import "../styles/reports.css";

function Reports() {

  const [books, setBooks] = useState([]);
  const [issuedBooks, setIssuedBooks] = useState([]);

  const [search, setSearch] = useState("");
  const [reportFilter, setReportFilter] = useState("all");


  // =========================
  // LOAD DATA
  // =========================

  useEffect(() => {

    try {

      const savedBooks =
        JSON.parse(
          localStorage.getItem("books")
        ) || [];

      const savedIssuedBooks =
        JSON.parse(
          localStorage.getItem("issuedBooks")
        ) || [];


      setBooks(savedBooks);
      setIssuedBooks(savedIssuedBooks);

    } catch (error) {

      console.error(
        "Error loading report data:",
        error
      );

    }

  }, []);


  // =========================
  // SEARCH
  // =========================

  const searchText =
    search.toLowerCase().trim();


  const matchesSearch = (issue) => {

    if (!searchText) {
      return true;
    }

    return (

      String(issue.studentId || "")
        .toLowerCase()
        .includes(searchText)

      ||

      String(issue.studentName || "")
        .toLowerCase()
        .includes(searchText)

      ||

      String(issue.bookId || "")
        .toLowerCase()
        .includes(searchText)

      ||

      String(issue.bookName || "")
        .toLowerCase()
        .includes(searchText)

    );

  };


  // =========================
  // BOOK STATUS
  // =========================

  const currentlyIssued =
    issuedBooks.filter(
      (issue) =>
        String(issue.status || "").toLowerCase() ===
        "issued"
    );


  const returnedBooks =
    issuedBooks.filter(
      (issue) =>
        String(issue.status || "").toLowerCase() ===
        "returned"
    );


  // =========================
  // TODAY
  // =========================

  const today = new Date();

  today.setHours(0, 0, 0, 0);


  // =========================
  // OVERDUE BOOKS
  // =========================

  const overdueBooks =
    currentlyIssued.filter((issue) => {

      if (!issue.returnDate) {
        return false;
      }

      const dueDate =
        new Date(issue.returnDate);

      dueDate.setHours(0, 0, 0, 0);

      return dueDate < today;

    });


  // =========================
  // SEARCH FILTER
  // =========================

  const filteredIssuedBooks =
    currentlyIssued.filter(matchesSearch);


  const filteredOverdueBooks =
    overdueBooks.filter(matchesSearch);


  const filteredReturnedBooks =
    returnedBooks.filter(matchesSearch);


  // =========================
  // DAYS LATE
  // =========================

  const getDaysLate = (date) => {

    const dueDate =
      new Date(date);

    dueDate.setHours(0, 0, 0, 0);

    const difference =
      today.getTime() -
      dueDate.getTime();

    return Math.max(
      0,
      Math.floor(
        difference /
        (1000 * 60 * 60 * 24)
      )
    );

  };


  // =========================
  // FILTER BUTTON HANDLER
  // =========================

  const handleFilterChange = (filter) => {

    setReportFilter(filter);

  };


  return (

    <div className="dashboard-container">

      <Sidebar />


      <div className="main-content">

        <Topbar title="Reports" />


        <div className="reports-container">


          {/* =========================
              HEADER
          ========================= */}

          <div className="reports-header">

            <h2>
              Library Reports
            </h2>

            <p>
              View and analyze your library activity
            </p>


            {/* SEARCH */}

            <input

              type="text"

              className="report-search"

              placeholder="Search by student name, student ID, book name or book ID..."

              value={search}

              onChange={(e) =>
                setSearch(e.target.value)
              }

            />


            {/* FILTER BUTTONS */}

            <div className="report-filters">

              <button
                className={
                  reportFilter === "all"
                    ? "active"
                    : ""
                }
                onClick={() =>
                  handleFilterChange("all")
                }
              >
                All
              </button>


              <button
                className={
                  reportFilter === "issued"
                    ? "active"
                    : ""
                }
                onClick={() =>
                  handleFilterChange("issued")
                }
              >
                Issued
              </button>


              <button
                className={
                  reportFilter === "overdue"
                    ? "active"
                    : ""
                }
                onClick={() =>
                  handleFilterChange("overdue")
                }
              >
                Overdue
              </button>


              <button
                className={
                  reportFilter === "returned"
                    ? "active"
                    : ""
                }
                onClick={() =>
                  handleFilterChange("returned")
                }
              >
                Returned
              </button>

            </div>

          </div>


          {/* ==================================================
              ISSUED BOOKS REPORT
          ================================================== */}

          {(reportFilter === "all" ||
            reportFilter === "issued") && (

            <div className="report-section">

              <h2>
                Issued Books Report
              </h2>


              <div className="report-table-container">

                <table className="report-table">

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

                    </tr>

                  </thead>


                  <tbody>

                    {filteredIssuedBooks.length === 0 ? (

                      <tr>

                        <td colSpan="7">

                          {search
                            ? "No matching issued books found"
                            : "No issued books found"}

                        </td>

                      </tr>

                    ) : (

                      filteredIssuedBooks.map(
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
                              <span className="status-issued">
                                Issued
                              </span>
                            </td>

                          </tr>

                        )
                      )

                    )}

                  </tbody>

                </table>

              </div>

            </div>

          )}


          {/* ==================================================
              OVERDUE BOOKS
          ================================================== */}

          {(reportFilter === "all" ||
            reportFilter === "overdue") && (

            <div className="report-section">

              <h2>
                Overdue Books
              </h2>


              <div className="report-table-container">

                <table className="report-table">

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
                        Due Date
                      </th>

                      <th>
                        Days Late
                      </th>

                    </tr>

                  </thead>


                  <tbody>

                    {filteredOverdueBooks.length === 0 ? (

                      <tr>

                        <td colSpan="6">

                          {search
                            ? "No matching overdue books found"
                            : "No overdue books"}

                        </td>

                      </tr>

                    ) : (

                      filteredOverdueBooks.map(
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
                              {issue.returnDate}
                            </td>

                            <td>
                              <span className="status-overdue">
                                {getDaysLate(
                                  issue.returnDate
                                )}
                              </span>
                            </td>

                          </tr>

                        )
                      )

                    )}

                  </tbody>

                </table>

              </div>

            </div>

          )}


          {/* ==================================================
              RETURN HISTORY
          ================================================== */}

          {(reportFilter === "all" ||
            reportFilter === "returned") && (

            <div className="report-section">

              <h2>
                Return History
              </h2>


              <div className="report-table-container">

                <table className="report-table">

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

                    {filteredReturnedBooks.length === 0 ? (

                      <tr>

                        <td colSpan="7">

                          {search
                            ? "No matching return records found"
                            : "No returned books found"}

                        </td>

                      </tr>

                    ) : (

                      filteredReturnedBooks.map(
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
                              <span className="status-returned">
                                Returned
                              </span>
                            </td>

                          </tr>

                        )
                      )

                    )}

                  </tbody>

                </table>

              </div>

            </div>

          )}


        </div>

      </div>

    </div>

  );

}


export default Reports;