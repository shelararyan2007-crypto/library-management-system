import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import "../styles/dashboard.css";

function Dashboard() {

  const [totalBooks, setTotalBooks] = useState(0);
  const [availableBooks, setAvailableBooks] = useState(0);
  const [issuedBooks, setIssuedBooks] = useState(0);
  const [returnedBooks, setReturnedBooks] = useState(0);
  const [studentCount, setStudentCount] = useState(0);
  const [overdueBooks, setOverdueBooks] = useState(0);


  // =========================
  // LOAD DASHBOARD DATA
  // =========================

  const loadDashboardData = () => {

    // =========================
    // BOOKS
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

    }


    setTotalBooks(books.length);


    // Available books

    const availableCount =
      books.filter(
        (book) =>
          String(book.status).toLowerCase() ===
          "available"
      ).length;


    setAvailableBooks(availableCount);


    // =========================
    // STUDENTS
    // =========================

    let students = [];

    try {

      students =
        JSON.parse(
          localStorage.getItem("students")
        ) || [];

    } catch (error) {

      console.error(
        "Error loading students:",
        error
      );

    }


    setStudentCount(students.length);


    // =========================
    // ISSUE RECORDS
    // =========================

    let issueRecords = [];

    try {

      issueRecords =
        JSON.parse(
          localStorage.getItem("issuedBooks")
        ) || [];

    } catch (error) {

      console.error(
        "Error loading issued books:",
        error
      );

    }


    // Currently issued

    const currentlyIssued =
      issueRecords.filter(
        (issue) =>
          String(issue.status).toLowerCase() ===
          "issued"
      ).length;


    setIssuedBooks(currentlyIssued);


    // Returned books

    const totalReturned =
      issueRecords.filter(
        (issue) =>
          String(issue.status).toLowerCase() ===
          "returned"
      ).length;


    setReturnedBooks(totalReturned);


    // =========================
    // OVERDUE BOOKS
    // =========================

    const today = new Date();

    today.setHours(0, 0, 0, 0);


    const overdueCount =
      issueRecords.filter((issue) => {

        if (
          String(issue.status).toLowerCase() !==
          "issued"
        ) {

          return false;

        }


        if (!issue.returnDate) {

          return false;

        }


        const dueDate =
          new Date(issue.returnDate);

        dueDate.setHours(0, 0, 0, 0);


        return dueDate < today;

      }).length;


    setOverdueBooks(overdueCount);

  };


  // =========================
  // INITIAL LOAD
  // =========================

  useEffect(() => {

    loadDashboardData();

  }, []);


  // =========================
  // REFRESH WHEN RETURNING
  // TO DASHBOARD
  // =========================

  useEffect(() => {

    const handleStorageChange = () => {

      loadDashboardData();

    };


    window.addEventListener(
      "storage",
      handleStorageChange
    );


    window.addEventListener(
      "focus",
      loadDashboardData
    );


    return () => {

      window.removeEventListener(
        "storage",
        handleStorageChange
      );


      window.removeEventListener(
        "focus",
        loadDashboardData
      );

    };

  }, []);


  return (

    <div className="dashboard-container">

      <Sidebar />


      <div className="main-content">

        <Topbar title="Dashboard" />


        <div className="cards">


          {/* =========================
              TOTAL BOOKS
          ========================= */}

          <div className="card">

            <div className="card-icon">
              📚
            </div>

            <h3>
              Total Books
            </h3>

            <h1>
              {totalBooks}
            </h1>

          </div>


          {/* =========================
              AVAILABLE BOOKS
          ========================= */}

          <div className="card">

            <div className="card-icon">
              📗
            </div>

            <h3>
              Available Books
            </h3>

            <h1>
              {availableBooks}
            </h1>

          </div>


          {/* =========================
              ISSUED BOOKS
          ========================= */}

          <div className="card">

            <div className="card-icon">
              📖
            </div>

            <h3>
              Issued Books
            </h3>

            <h1>
              {issuedBooks}
            </h1>

          </div>


          {/* =========================
              RETURNED BOOKS
          ========================= */}

          <div className="card">

            <div className="card-icon">
              ✅
            </div>

            <h3>
              Returned Books
            </h3>

            <h1>
              {returnedBooks}
            </h1>

          </div>


          {/* =========================
              STUDENTS
          ========================= */}

          <div className="card">

            <div className="card-icon">
              🎓
            </div>

            <h3>
              Students
            </h3>

            <h1>
              {studentCount}
            </h1>

          </div>


          {/* =========================
              OVERDUE BOOKS
          ========================= */}

          <div className="card">

            <div className="card-icon">
              ⚠️
            </div>

            <h3>
              Overdue Books
            </h3>

            <h1>
              {overdueBooks}
            </h1>

          </div>


        </div>

      </div>

    </div>

  );

}

export default Dashboard;