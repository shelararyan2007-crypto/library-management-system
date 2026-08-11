import { useState, useEffect, useCallback } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import AddBookModal from "../components/AddBookModal";
import DeleteModal from "../components/DeleteModal";
import Toast from "../components/Toast";
import "../styles/books.css";

function Books() {

  // =========================
  // DEFAULT BOOKS
  // =========================

  const defaultBooks = [
    {
      id: 101,
      name: "Java Programming",
      author: "James Gosling",
      category: "Programming",
      status: "Available",
    },
    {
      id: 102,
      name: "React Basics",
      author: "Jordan Walke",
      category: "Web Development",
      status: "Issued",
    },
    {
      id: 103,
      name: "Python Essentials",
      author: "Guido van Rossum",
      category: "Programming",
      status: "Available",
    },
  ];


  // =========================
  // POPUP STATES
  // =========================

  const [showModal, setShowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);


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
  // SEARCH
  // =========================

  const [search, setSearch] = useState("");


  // =========================
  // EDIT MODE
  // =========================

  const [isEditing, setIsEditing] = useState(false);


  // =========================
  // SELECTED BOOK
  // =========================

  const [selectedBookId, setSelectedBookId] = useState(null);


  // =========================
  // BOOKS
  // =========================

  const [books, setBooks] = useState(() => {

    const savedBooks =
      localStorage.getItem("books");

    return savedBooks
      ? JSON.parse(savedBooks)
      : defaultBooks;

  });


  // =========================
  // SAVE BOOKS
  // =========================

  useEffect(() => {

    localStorage.setItem(
      "books",
      JSON.stringify(books)
    );

  }, [books]);


  // =========================
  // BOOK FORM
  // =========================

  const [bookData, setBookData] = useState({

    id: "",
    name: "",
    author: "",
    category: "",
    status: "Available",

  });


  // =========================
  // SAVE BOOK
  // =========================

  const saveBook = () => {

    if (
      bookData.id === "" ||
      bookData.name === "" ||
      bookData.author === "" ||
      bookData.category === ""
    ) {

      showToast(
        "Please fill all fields",
        "error"
      );

      return;

    }


    setBooks([
      ...books,
      bookData
    ]);


    setBookData({

      id: "",
      name: "",
      author: "",
      category: "",
      status: "Available",

    });


    setShowModal(false);


    showToast(
      "Book added successfully!"
    );

  };


  // =========================
  // OPEN EDIT
  // =========================

  const editBook = (book) => {

    setBookData(book);

    setIsEditing(true);

    setShowModal(true);

  };


  // =========================
  // UPDATE BOOK
  // =========================

  const updateBook = () => {

    const updatedBooks =
      books.map((book) =>
        book.id == bookData.id
          ? bookData
          : book
      );


    setBooks(updatedBooks);


    setBookData({

      id: "",
      name: "",
      author: "",
      category: "",
      status: "Available",

    });


    setShowModal(false);

    setIsEditing(false);


    showToast(
      "Book updated successfully!"
    );

  };


  // =========================
  // OPEN DELETE POPUP
  // =========================

  const deleteBook = (id) => {

    setSelectedBookId(id);

    setShowDeleteModal(true);

  };


  // =========================
  // CONFIRM DELETE
  // =========================

  const confirmDelete = () => {

    setBooks(
      books.filter(
        (book) =>
          book.id !== selectedBookId
      )
    );


    setShowDeleteModal(false);

    setSelectedBookId(null);


    showToast(
      "Book deleted successfully!"
    );

  };


  return (

    <div className="dashboard-container">

      <Sidebar />


      <div className="main-content">

        <Topbar title="Books" />


        <div className="books-container">


          {/* =========================
              HEADER
          ========================= */}

          <div className="books-header">

            <h2>
              Manage Books
            </h2>


            <button
              className="add-book-btn"
              onClick={() => {

                setBookData({

                  id: "",
                  name: "",
                  author: "",
                  category: "",
                  status: "Available",

                });

                setIsEditing(false);

                setShowModal(true);

              }}
            >
              + Add Book
            </button>

          </div>


          {/* =========================
              SEARCH
          ========================= */}

          <input
            className="search-box"
            type="text"
            placeholder="Search by Book Name, Author or ID..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />


          {/* =========================
              BOOK TABLE
          ========================= */}

          <table className="book-table">

            <thead>

              <tr>

                <th>ID</th>

                <th>
                  Book Name
                </th>

                <th>
                  Author
                </th>

                <th>
                  Category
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

              {books

                .filter((book) =>

                  book.name
                    .toLowerCase()
                    .includes(
                      search.toLowerCase()
                    )

                  ||

                  book.author
                    .toLowerCase()
                    .includes(
                      search.toLowerCase()
                    )

                  ||

                  book.id
                    .toString()
                    .includes(search)

                )

                .map((book) => (

                  <tr key={book.id}>

                    <td>
                      {book.id}
                    </td>


                    <td>
                      {book.name}
                    </td>


                    <td>
                      {book.author}
                    </td>


                    <td>
                      {book.category}
                    </td>


                    <td>

                      <span
                        className={
                          book.status ===
                          "Available"
                            ? "available"
                            : "issued"
                        }
                      >
                        {book.status}
                      </span>

                    </td>


                    <td>

                      <div className="action-buttons">


                        {/* EDIT */}

                        <button
                          className="edit-btn"
                          onClick={() =>
                            editBook(book)
                          }
                        >
                          Edit
                        </button>


                        {/* DELETE */}

                        <button
                          className="delete-btn"
                          onClick={() =>
                            deleteBook(book.id)
                          }
                        >
                          Delete
                        </button>


                      </div>

                    </td>

                  </tr>

                ))}

            </tbody>

          </table>

        </div>


        {/* =========================
            ADD BOOK MODAL
        ========================= */}

        <AddBookModal

          isOpen={showModal}

          onClose={() => {

            setShowModal(false);

            setIsEditing(false);

          }}

          bookData={bookData}

          setBookData={setBookData}

          saveBook={saveBook}

          updateBook={updateBook}

          isEditing={isEditing}

        />


        {/* =========================
            DELETE MODAL
        ========================= */}

        <DeleteModal

          isOpen={showDeleteModal}

          onClose={() =>
            setShowDeleteModal(false)
          }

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

export default Books;