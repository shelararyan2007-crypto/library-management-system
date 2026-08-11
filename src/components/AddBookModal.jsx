import "../styles/addBookModal.css";

function AddBookModal({
  isOpen,
  onClose,
  bookData,
  setBookData,
  saveBook,
  updateBook,
  isEditing
}) {

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">

      <div className="modal">

        <h2>
          {isEditing ? "Edit Book" : "Add New Book"}
        </h2>

        <input
          type="number"
          placeholder="Book ID"
          value={bookData.id}
          onChange={(e) =>
            setBookData({
              ...bookData,
              id: e.target.value
            })
          }
          disabled={isEditing}
        />

        <input
          type="text"
          placeholder="Book Name"
          value={bookData.name}
          onChange={(e) =>
            setBookData({
              ...bookData,
              name: e.target.value
            })
          }
        />

        <input
          type="text"
          placeholder="Author Name"
          value={bookData.author}
          onChange={(e) =>
            setBookData({
              ...bookData,
              author: e.target.value
            })
          }
        />

        <input
          type="text"
          placeholder="Category"
          value={bookData.category}
          onChange={(e) =>
            setBookData({
              ...bookData,
              category: e.target.value
            })
          }
        />

        <select
          value={bookData.status}
          onChange={(e) =>
            setBookData({
              ...bookData,
              status: e.target.value
            })
          }
        >
          <option>Available</option>
          <option>Issued</option>
        </select>

        <div className="modal-buttons">

          <button
            className="save-btn"
            onClick={
              isEditing
                ? updateBook
                : saveBook
            }
          >
            {isEditing ? "Update" : "Save"}
          </button>

          <button
            className="cancel-btn"
            onClick={onClose}
          >
            Cancel
          </button>

        </div>

      </div>

    </div>
  );
}

export default AddBookModal;